#!/usr/bin/env python3
"""ตรวจข้อมูลของเว็บ MySQL HeatWave Explorer (HEATWAVE-EXPLORER):
- quiz-data.js / flashcard-data.js / glossary-data.js parse และ schema ถูกต้อง
- id ไม่ซ้ำ, answer อยู่ในช่วง options, single = คำตอบเดียว, multi = >= 2
- ทุกข้อมี question/options/explanation/wrongWhy (ความยาวเท่ากับ options)/refLink (https://)
- ตรวจจำนวนข้อ 120 ข้อ และสัดส่วนโดเมนตามเป้า 24/24/24/24/24 (D1..D5)
- ตรวจว่ามีข้อสอบครบทั้ง 14 objectives (1.1..1.2, 2.1..2.3, 3.1..3.3, 4.1..4.3, 5.1..5.3)
- flashcards: id ไม่ซ้ำ, front/back ไม่ว่าง, domain 1..5 ถูกต้อง, จำนวน >= 150
- glossary: >= 100 คำ, term/def ไม่ว่าง, domain 1..5 ถูกต้อง
"""
import json
import os
import re
import sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

EXPECTED_OBJECTIVES = {
    "1.1", "1.2",
    "2.1", "2.2", "2.3",
    "3.1", "3.2", "3.3",
    "4.1", "4.2", "4.3",
    "5.1", "5.2", "5.3",
}


def _strip_js_comments_and_quote_keys(body: str) -> str:
    """แปลง JS array/object literal เป็น JSON อย่างปลอดภัย โดยไม่แตะต้องข้อความภายใน string literals"""
    out = []
    i = 0
    n = len(body)
    instr = False
    escape = False
    while i < n:
        ch = body[i]
        if instr:
            out.append(ch)
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                instr = False
            i += 1
            continue
        if ch == '"':
            instr = True
            out.append(ch)
            i += 1
            continue
        if ch == "/" and i + 1 < n and body[i + 1] == "*":
            end = body.find("*/", i + 2)
            i = n if end == -1 else end + 2
            continue
        if ch == "/" and i + 1 < n and body[i + 1] == "/":
            end = body.find("\n", i + 2)
            i = n if end == -1 else end + 1
            continue
        out.append(ch)
        i += 1

    cleaned = "".join(out)
    res = []
    i = 0
    n = len(cleaned)
    instr = False
    escape = False
    while i < n:
        ch = cleaned[i]
        if instr:
            res.append(ch)
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                instr = False
            i += 1
            continue
        if ch == '"':
            instr = True
            res.append(ch)
            i += 1
            continue
        if ch in "{,":
            res.append(ch)
            j = i + 1
            while j < n and cleaned[j] in " \t\r\n":
                res.append(cleaned[j])
                j += 1
            m = re.match(r"([A-Za-z_][A-Za-z0-9_]*)\s*:", cleaned[j:])
            if m:
                res.append('"' + m.group(1) + '":')
                i = j + m.end()
                continue
            i = j
            continue
        res.append(ch)
        i += 1

    final_str = "".join(res)
    no_trailing = []
    i = 0
    n = len(final_str)
    instr = False
    escape = False
    while i < n:
        ch = final_str[i]
        if instr:
            no_trailing.append(ch)
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                instr = False
            i += 1
            continue
        if ch == '"':
            instr = True
            no_trailing.append(ch)
            i += 1
            continue
        if ch == ",":
            k = i + 1
            while k < n and final_str[k] in " \t\r\n":
                k += 1
            if k < n and final_str[k] in "}]":
                i += 1
                continue
        no_trailing.append(ch)
        i += 1
    return "".join(no_trailing)


def load_js_array(path, var_name):
    with open(path, encoding="utf-8") as f:
        s = f.read()
    m = re.search(re.escape(var_name) + r"\s*=\s*\[", s)
    if not m:
        raise ValueError(f"{var_name} = [...] not found in {path}")
    body = s[m.start() + len(var_name):]
    start = body.index("[")
    depth = 0
    instr = False
    escape = False
    for i, ch in enumerate(body[start:], start):
        if escape:
            escape = False
            continue
        if ch == "\\" and instr:
            escape = True
            continue
        if ch == '"':
            instr = not instr
            continue
        if instr:
            continue
        if ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                body = body[start:i + 1]
                break
    return json.loads(_strip_js_comments_and_quote_keys(body))


def fail(msgs):
    for m in msgs:
        print("FAIL:", m)
    print(f"\n{len(msgs)} problem(s) found.")
    sys.exit(1)


def main():
    problems = []

    # ---------- quiz ----------
    quiz_path = os.path.join(BASE, "assets", "js", "quiz-data.js")
    quiz = load_js_array(quiz_path, "window.QUIZ_DATA")
    print(f"quiz questions: {len(quiz)}")
    if len(quiz) != 120:
        problems.append(f"quiz has {len(quiz)} questions (expected 120)")

    ids = [q.get("id") for q in quiz]
    if len(set(ids)) != len(ids):
        dup = {i for i in ids if ids.count(i) > 1}
        problems.append(f"duplicate quiz ids: {sorted(dup)}")

    domain_count = {"1": 0, "2": 0, "3": 0, "4": 0, "5": 0}
    difficulty_count = {"recall": 0, "understand": 0, "scenario": 0}
    type_count = {"single": 0, "multi": 0}
    seen_objectives = set()

    for q in quiz:
        qid = q.get("id", "?")
        for field in ("question", "explanation", "refLink", "objective"):
            if not str(q.get(field, "")).strip():
                problems.append(f"{qid}: missing {field}")
        ref = str(q.get("refLink", ""))
        if not ref.startswith(("https://docs.oracle.com/", "https://dev.mysql.com/")):
            problems.append(f"{qid}: refLink must be https://docs.oracle.com/... or https://dev.mysql.com/...")
        obj = str(q.get("objective", "")).strip()
        if obj not in EXPECTED_OBJECTIVES:
            problems.append(f"{qid}: unexpected objective '{obj}'")
        else:
            seen_objectives.add(obj)
            if not obj.startswith(str(q.get("domain", "")) + "."):
                problems.append(f"{qid}: objective {obj} mismatches domain {q.get('domain')}")

        opts = q.get("options")
        ans = q.get("answer")
        if not isinstance(opts, list) or len(opts) < 4:
            problems.append(f"{qid}: needs >= 4 options")
            continue
        ww = q.get("wrongWhy")
        if isinstance(ww, list):
            if len(ww) != len(opts):
                problems.append(f"{qid}: wrongWhy length {len(ww)} != options length {len(opts)}")
            elif any(not str(x).strip() for x in ww):
                problems.append(f"{qid}: wrongWhy contains empty item")
        elif not str(ww or "").strip():
            problems.append(f"{qid}: missing wrongWhy")

        if not isinstance(ans, list) or not ans:
            problems.append(f"{qid}: answer must be a non-empty list")
            continue
        if len(set(ans)) != len(ans):
            problems.append(f"{qid}: duplicate indices in answer")
        for a in ans:
            if not isinstance(a, int) or a < 0 or a >= len(opts):
                problems.append(f"{qid}: answer index {a} out of range")
        qtype = q.get("type")
        if qtype == "single":
            type_count["single"] += 1
            if len(ans) != 1:
                problems.append(f"{qid}: type=single but {len(ans)} answers")
        elif qtype == "multi":
            type_count["multi"] += 1
            if len(ans) < 2:
                problems.append(f"{qid}: type=multi but {len(ans)} answer(s)")
        else:
            problems.append(f"{qid}: unknown type {qtype}")

        d = q.get("domain")
        if d not in domain_count:
            problems.append(f"{qid}: unknown domain {d}")
        else:
            domain_count[d] += 1
        diff = q.get("difficulty")
        if diff not in difficulty_count:
            problems.append(f"{qid}: unknown difficulty {diff}")
        else:
            difficulty_count[diff] += 1

    missing_obj = sorted(EXPECTED_OBJECTIVES - seen_objectives)
    if missing_obj:
        problems.append(f"missing objectives in quiz: {missing_obj}")

    targets = {"1": 24, "2": 24, "3": 24, "4": 24, "5": 24}
    for d, target in targets.items():
        actual = domain_count[d]
        if actual != target:
            problems.append(f"domain {d}: {actual} questions vs target {target}")
    print("domain distribution:", domain_count)
    print("type distribution:", type_count)
    print("difficulty distribution:", difficulty_count)
    print(f"objectives covered: {len(seen_objectives)}/{len(EXPECTED_OBJECTIVES)}")

    # ---------- flashcards ----------
    fc_path = os.path.join(BASE, "assets", "js", "flashcard-data.js")
    try:
        fc = load_js_array(fc_path, "window.FLASHCARD_DATA")
    except Exception as e:
        problems.append(f"cannot parse flashcard-data.js: {e}")
        fc = []
    if fc:
        print(f"flashcards: {len(fc)}")
        if len(fc) < 150:
            problems.append(f"flashcards has {len(fc)} cards (< 150)")
        fids = [c.get("id") for c in fc]
        if len(set(fids)) != len(fids):
            problems.append("duplicate flashcard ids")
        fc_domains = {"1": 0, "2": 0, "3": 0, "4": 0, "5": 0}
        for c in fc:
            if not str(c.get("front", "")).strip() or not str(c.get("back", "")).strip():
                problems.append(f"{c.get('id', '?')}: empty front/back")
            cd = c.get("domain")
            if cd not in fc_domains:
                problems.append(f"{c.get('id', '?')}: bad domain {cd}")
            else:
                fc_domains[cd] += 1
        print("flashcard distribution:", fc_domains)

    # ---------- glossary ----------
    gloss_path = os.path.join(BASE, "assets", "js", "glossary-data.js")
    try:
        gloss = load_js_array(gloss_path, "window.GLOSSARY_DATA")
    except Exception as e:
        problems.append(f"cannot parse glossary-data.js: {e}")
        gloss = []
    if gloss:
        print(f"glossary terms: {len(gloss)}")
        if len(gloss) < 100:
            problems.append(f"glossary has {len(gloss)} terms (< 100)")
        seen_terms = set()
        for g in gloss:
            term = str(g.get("term", "")).strip()
            if not term or not str(g.get("def", "")).strip():
                problems.append(f"glossary entry missing term/def: {g}")
            if g.get("domain") not in ("1", "2", "3", "4", "5"):
                problems.append(f"glossary '{term}' bad domain {g.get('domain')}")
            low_term = term.lower()
            if low_term in seen_terms:
                problems.append(f"duplicate glossary term: {term}")
            seen_terms.add(low_term)

    if problems:
        fail(problems)
    print("\nAll data checks passed.")


if __name__ == "__main__":
    main()
