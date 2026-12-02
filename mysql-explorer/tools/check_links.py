#!/usr/bin/env python3
"""ตรวจลิงก์ภายในทั้งหมดในไฟล์ HTML ของ MySQL Explorer:
- href/src ที่อ้างไฟล์ในโปรเจกต์ (รวม ../index.html, ../oci-foundations-study/..., ../oci-multicloud-foundations/..., ../oci-architect-associate/..., ../oracle-sql-explorer/..., ../oracle-database-explorer/..., ../mysql-heatwave-explorer/..., mock_exam/...) ต้องมีอยู่จริง
- ลิงก์ #anchor ภายในหน้าต้องมี id ตรงกัน
- ลิงก์ไปหน้าอื่นพร้อม #anchor (เช่น d1-mysql-overview-architecture.html#obj-1-1) ตรวจว่า id ปลายทางมีอยู่จริงด้วย
- ตรวจไม่มี request ออกอินเทอร์เน็ตโดยสแกน src= ที่เป็น http/https///
"""
import os
import re
import sys
import urllib.parse

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATTR = re.compile(r'(?:href|src)\s*=\s*"([^"]+)"', re.I)


def main():
    problems = []
    external_src = []
    html_cache = {}

    for name in sorted(os.listdir(BASE)):
        if not name.endswith(".html"):
            continue
        path = os.path.join(BASE, name)
        with open(path, encoding="utf-8") as f:
            html_cache[os.path.normpath(path)] = f.read()

    for name in sorted(os.listdir(BASE)):
        if not name.endswith(".html"):
            continue
        path = os.path.join(BASE, name)
        content = html_cache[os.path.normpath(path)]
        for m in ATTR.finditer(content):
            link = m.group(1).strip()
            low = link.lower()
            if low.startswith(("http://", "https://", "mailto:", "tel:", "javascript:", "data:")):
                continue
            if link.startswith("#"):
                anchor = urllib.parse.unquote(link[1:])
                if anchor and f'id="{anchor}"' not in content and f"id='{anchor}'" not in content:
                    problems.append(f"{name}: anchor #{anchor} not found in page")
                continue
            parts = link.split("#", 1)
            target = parts[0]
            anchor = urllib.parse.unquote(parts[1]) if len(parts) > 1 else ""
            target_path = os.path.normpath(os.path.join(BASE, urllib.parse.unquote(target)))
            if not os.path.exists(target_path):
                problems.append(f"{name}: missing local file -> {link}")
            elif anchor and target_path in html_cache:
                target_html = html_cache[target_path]
                if f'id="{anchor}"' not in target_html and f"id='{anchor}'" not in target_html:
                    problems.append(f"{name}: target anchor not found -> {link}")

        for m in re.finditer(r'src\s*=\s*"([^"]+)"', content, re.I):
            src = m.group(1).strip().lower()
            if src.startswith(("http://", "https://", "//")):
                external_src.append(f"{name}: external src -> {src}")

    if external_src:
        for e in external_src:
            problems.append("EXTERNAL SRC (violates file:// rule): " + e)

    if problems:
        for p in problems:
            print("FAIL:", p)
        print(f"\n{len(problems)} problem(s).")
        sys.exit(1)
    print("All internal links OK; no external <script/img> sources.")


if __name__ == "__main__":
    main()
