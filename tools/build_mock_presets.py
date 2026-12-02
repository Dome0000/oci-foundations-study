#!/usr/bin/env python3
"""
Validate OCI mock exam JSON sets and build offline/online presets.js & course index.json files.

Usage:
    python tools/build_mock_presets.py
    python tools/build_mock_presets.py --check
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

COURSES = [
    {
        "name": "foundations",
        "bank_dir": ROOT_DIR / "oci-foundations-study" / "mock_exam" / "question-bank",
        "update_index": False,
    },
    {
        "name": "architect",
        "bank_dir": ROOT_DIR / "oci-architect-associate" / "mock_exam" / "question-bank",
        "update_index": True,
    },
    {
        "name": "multicloud",
        "bank_dir": ROOT_DIR / "oci-multicloud-foundations" / "mock_exam" / "question-bank",
        "update_index": True,
    },
    {
        "name": "sql-explorer",
        "bank_dir": ROOT_DIR / "oracle-sql-explorer" / "mock_exam" / "question-bank",
        "update_index": True,
    },
    {
        "name": "db-explorer",
        "bank_dir": ROOT_DIR / "oracle-database-explorer" / "mock_exam" / "question-bank",
        "update_index": True,
    },
    {
        "name": "mysql-explorer",
        "bank_dir": ROOT_DIR / "mysql-explorer" / "mock_exam" / "question-bank",
        "update_index": True,
    },
    {
        "name": "mysql-heatwave",
        "bank_dir": ROOT_DIR / "mysql-heatwave-explorer" / "mock_exam" / "question-bank",
        "update_index": True,
    },
]


def validate_set_file(path: Path, seen_ids_across_bank: set[str]) -> tuple[list[str], dict[str, Any] | None]:
    """Validate a single question-bank set JSON file and return (errors, parsed_json)."""
    errors: list[str] = []
    try:
        raw = path.read_text(encoding="utf-8-sig")
        data = json.loads(raw)
    except Exception as exc:
        return [f"{path}: failed to read/parse JSON: {exc}"], None

    if not isinstance(data, dict):
        return [f"{path}: root JSON value must be an object"], None

    if not data.get("schema_version"):
        errors.append(f"{path}: missing 'schema_version'")

    exam = data.get("exam")
    if not isinstance(exam, dict) or not exam.get("code") or not exam.get("title"):
        errors.append(f"{path}: 'exam' must be an object with 'code' and 'title'")

    set_meta = data.get("set")
    if not isinstance(set_meta, dict):
        errors.append(f"{path}: missing 'set' object")
        return errors, None

    set_id = set_meta.get("id")
    set_title = set_meta.get("title")
    if not set_id or not set_title:
        errors.append(f"{path}: 'set.id' and 'set.title' are required")

    q_count = set_meta.get("question_count")
    time_limit = set_meta.get("time_limit_minutes")
    passing = set_meta.get("passing_score_percent")

    if not isinstance(q_count, int) or q_count <= 0:
        errors.append(f"{path}: 'set.question_count' must be a positive integer")
    if not isinstance(time_limit, (int, float)) or time_limit <= 0:
        errors.append(f"{path}: 'set.time_limit_minutes' must be > 0")
    if not isinstance(passing, (int, float)) or not (1 <= passing <= 100):
        errors.append(f"{path}: 'set.passing_score_percent' must be between 1 and 100")

    blueprint = set_meta.get("blueprint")
    if not isinstance(blueprint, list) or not blueprint:
        errors.append(f"{path}: 'set.blueprint' must be a non-empty list")

    questions = data.get("questions")
    if not isinstance(questions, list) or not questions:
        errors.append(f"{path}: 'questions' must be a non-empty list")
        return errors, None

    if isinstance(q_count, int) and len(questions) != q_count:
        errors.append(
            f"{path}: set.question_count ({q_count}) does not match len(questions) ({len(questions)})"
        )

    seen_ids_in_file: set[str] = set()
    domain_counts: Counter[str] = Counter()

    for idx, q in enumerate(questions, start=1):
        prefix = f"{path} question #{idx}"
        if not isinstance(q, dict):
            errors.append(f"{prefix}: question entry must be an object")
            continue

        qid = str(q.get("id", "")).strip()
        if not qid:
            errors.append(f"{prefix}: missing 'id'")
        else:
            prefix = f"{path} [{qid}]"
            if qid in seen_ids_in_file:
                errors.append(f"{prefix}: duplicate question id within file")
            seen_ids_in_file.add(qid)
            if qid in seen_ids_across_bank:
                errors.append(f"{prefix}: duplicate question id across question bank")
            seen_ids_across_bank.add(qid)

        domain = str(q.get("domain", "")).strip()
        if not domain:
            errors.append(f"{prefix}: missing 'domain'")
        else:
            domain_counts[domain] += 1

        qtype = q.get("type")
        if qtype not in ("single", "multiple"):
            errors.append(f"{prefix}: invalid 'type' ({qtype!r}); expected 'single' or 'multiple'")

        qtext = q.get("question")
        if not isinstance(qtext, str) or not qtext.strip():
            errors.append(f"{prefix}: missing non-empty 'question' text")

        options = q.get("options")
        if not isinstance(options, list) or len(options) < 4:
            errors.append(f"{prefix}: 'options' must be a list with at least 4 items")
            opt_ids: set[str] = set()
        else:
            opt_ids = set()
            for o_idx, opt in enumerate(options, start=1):
                if not isinstance(opt, dict):
                    errors.append(f"{prefix}: option #{o_idx} must be an object")
                    continue
                oid = str(opt.get("id", "")).strip()
                otext = str(opt.get("text", "")).strip()
                if not oid:
                    errors.append(f"{prefix}: option #{o_idx} missing 'id'")
                elif oid in opt_ids:
                    errors.append(f"{prefix}: duplicate option id '{oid}'")
                else:
                    opt_ids.add(oid)
                if not otext:
                    errors.append(f"{prefix}: option '{oid or o_idx}' has empty text")

        correct = q.get("correct_answer")
        if not isinstance(correct, list) or not correct:
            errors.append(f"{prefix}: 'correct_answer' must be a non-empty list")
        else:
            for ans in correct:
                ans_str = str(ans).strip()
                if ans_str not in opt_ids:
                    errors.append(f"{prefix}: correct_answer '{ans_str}' not in option IDs {sorted(opt_ids)}")
            if qtype == "single" and len(correct) != 1:
                errors.append(f"{prefix}: 'single' question must have exactly 1 correct_answer")
            elif qtype == "multiple" and len(correct) < 2:
                errors.append(f"{prefix}: 'multiple' question must have at least 2 correct_answer items")

        expl = q.get("explanation")
        if not isinstance(expl, str) or not expl.strip():
            errors.append(f"{prefix}: missing non-empty 'explanation'")

    if isinstance(blueprint, list):
        bp_map: dict[str, int] = {}
        for entry in blueprint:
            if not isinstance(entry, dict) or "domain" not in entry or "question_count" not in entry:
                errors.append(f"{path}: invalid blueprint entry {entry!r}")
                continue
            bp_map[str(entry["domain"])] = int(entry["question_count"])
        if dict(domain_counts) != bp_map:
            errors.append(
                f"{path}: actual domain counts {dict(domain_counts)} != blueprint {bp_map}"
            )

    return errors, data


def build_index_payload(sets_data: list[tuple[Path, dict[str, Any]]]) -> dict[str, Any]:
    """Build index.json payload matching the Foundations question-bank index schema."""
    entries = []
    total_questions = 0
    latest_ts = "2026-11-26T00:00:00Z"

    for path, data in sets_data:
        set_meta = data["set"]
        questions = data["questions"]
        total_questions += len(questions)

        domain_breakdown: dict[str, int] = {}
        for bp in set_meta.get("blueprint", []):
            domain_breakdown[bp["domain"]] = bp["question_count"]

        type_counts = Counter(q.get("type", "single") for q in questions)
        diff_counts = Counter(q.get("difficulty", "medium") for q in questions)
        scenario_count = sum(1 for q in questions if q.get("scenario") is True)

        created_at = set_meta.get("created_at") or latest_ts
        if created_at > latest_ts:
            latest_ts = created_at

        entries.append(
            {
                "id": set_meta["id"],
                "filename": path.name,
                "title": set_meta["title"],
                "created_at": created_at,
                "question_count": len(questions),
                "time_limit_minutes": set_meta["time_limit_minutes"],
                "passing_score_percent": set_meta["passing_score_percent"],
                "domain_breakdown": domain_breakdown,
                "types": {
                    "single": type_counts.get("single", 0),
                    "multiple": type_counts.get("multiple", 0),
                },
                "difficulties": {
                    "easy": diff_counts.get("easy", 0),
                    "medium": diff_counts.get("medium", 0),
                    "hard": diff_counts.get("hard", 0),
                },
                "scenario_count": scenario_count,
            }
        )

    return {
        "updated_at": latest_ts,
        "total_sets": len(entries),
        "total_questions": total_questions,
        "sets": entries,
    }


def build_presets_js(sets_data: list[tuple[Path, dict[str, Any]]]) -> str:
    """Build deterministic presets.js assigning window.MOCK_EXAM_PRESETS."""
    presets = []
    for path, data in sets_data:
        set_meta = data["set"]
        exam_meta = data["exam"]
        questions = data["questions"]

        domain_breakdown: dict[str, int] = {}
        for bp in set_meta.get("blueprint", []):
            domain_breakdown[bp["domain"]] = bp["question_count"]

        presets.append(
            {
                "id": set_meta["id"],
                "filename": path.name,
                "title": set_meta["title"],
                "exam_code": exam_meta["code"],
                "exam_title": exam_meta["title"],
                "question_count": len(questions),
                "time_limit_minutes": set_meta["time_limit_minutes"],
                "passing_score_percent": set_meta["passing_score_percent"],
                "domain_breakdown": domain_breakdown,
                "data": data,
            }
        )

    serialized = json.dumps(presets, ensure_ascii=False, indent=2)
    return (
        "/* Auto-generated by tools/build_mock_presets.py — do not edit manually. */\n"
        f"window.MOCK_EXAM_PRESETS = {serialized};\n"
    )


def process_course(course: dict[str, Any], check_only: bool) -> list[str]:
    """Validate sets and write or check presets.js (and index.json when configured)."""
    errors: list[str] = []
    bank_dir: Path = course["bank_dir"]

    if not bank_dir.is_dir():
        return [f"Missing question-bank directory: {bank_dir}"]

    set_files = sorted(bank_dir.glob("*-set-*.json"))
    if not set_files:
        return [f"No set JSON files found in {bank_dir}"]

    seen_ids: set[str] = set()
    parsed_sets: list[tuple[Path, dict[str, Any]]] = []

    for sf in set_files:
        file_errors, data = validate_set_file(sf, seen_ids)
        errors.extend(file_errors)
        if data is not None:
            parsed_sets.append((sf, data))

    if errors:
        return errors

    if course["update_index"]:
        index_path = bank_dir / "index.json"
        index_payload = build_index_payload(parsed_sets)
        index_text = json.dumps(index_payload, ensure_ascii=False, indent=2) + "\n"
        if check_only:
            if not index_path.exists():
                errors.append(f"Missing {index_path}; run python tools/build_mock_presets.py")
            else:
                try:
                    existing_idx = json.loads(index_path.read_text(encoding="utf-8"))
                    if existing_idx != index_payload:
                        errors.append(f"Stale {index_path}; run python tools/build_mock_presets.py")
                except Exception as exc:
                    errors.append(f"Invalid JSON in {index_path}: {exc}")
        else:
            index_path.write_text(index_text, encoding="utf-8")

    presets_path = bank_dir / "presets.js"
    presets_text = build_presets_js(parsed_sets)
    if check_only:
        if not presets_path.exists():
            errors.append(f"Missing {presets_path}; run python tools/build_mock_presets.py")
        else:
            existing_presets = presets_path.read_text(encoding="utf-8")
            if existing_presets != presets_text:
                errors.append(f"Stale {presets_path}; run python tools/build_mock_presets.py")
    else:
        presets_path.write_text(presets_text, encoding="utf-8")

    total_q = sum(len(d["questions"]) for _, d in parsed_sets)
    mode = "CHECK" if check_only else "BUILD"
    print(f"[{mode}] {course['name']}: {len(parsed_sets)} sets, {total_q} questions OK")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate OCI mock exam banks and build presets.js")
    parser.add_argument("--check", action="store_true", help="Verify JSON banks, index.json, and presets.js without modifying files")
    args = parser.parse_args()

    all_errors: list[str] = []
    for course in COURSES:
        all_errors.extend(process_course(course, check_only=args.check))

    if all_errors:
        print("ERRORS:", file=sys.stderr)
        for err in all_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("All mock exam banks and presets verified with 0 errors.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
