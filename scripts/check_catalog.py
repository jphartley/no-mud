"""Validate kb/catalog/resources.json against kb/catalog/SCHEMA.md. Usage: python3 scripts/check_catalog.py kb/catalog/resources.json"""
import json, re, sys, collections
p = sys.argv[1]
data = json.load(open(p, encoding='utf-8'))
assert isinstance(data, list)
FIELDS = ["id","name","url","category","subcategory","description","level","format","cost","license","open_source","status","verified","checked","kb_file","tags","notes"]
EN = {"category":{"script","courses","books","apps","community","texts","tools","science"},
      "cost":{"free","freemium","paid"},"status":{"active","maintained","stale","defunct","unknown"}}
LV = {"beginner","intermediate","advanced","reference"}
FM = {"text","pdf","video","audio","app-ios","app-android","web","software","dataset","live-class","book-print"}
LIC = {"MIT","GPL-3.0","AGPL-3.0","Apache-2.0","CC-BY-4.0","CC-BY-SA-4.0","CC-BY-NC-SA-4.0","CC0-1.0","OFL-1.1","Unlicense","GPL-2.0","LGPL-3.0","public-domain","proprietary","none","unknown"}
KBF = {"script/devanagari.md","learning/courses.md","learning/books.md","learning/apps-and-practice.md","learning/community.md","texts/libraries-and-corpora.md","tools/software-and-nlp.md","science/learning-science.md","science/app-criticism.md","getting-started/learning-path.md"}
errs = []
ids = collections.Counter(d.get("id") for d in data)
for k, v in ids.items():
    if v > 1: errs.append(f"duplicate id {k}")
urls = collections.defaultdict(list)
for d in data:
    i = d.get("id")
    if list(d.keys()) != FIELDS: errs.append(f"{i}: fields/order {set(FIELDS)^set(d.keys()) or 'order'}")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", i or ""): errs.append(f"{i}: id not kebab-case")
    for k, allowed in EN.items():
        if d.get(k) not in allowed: errs.append(f"{i}: bad {k} {d.get(k)}")
    if d["license"] not in LIC: errs.append(f"{i}: bad license {d['license']}")
    if not set(d["level"]) <= LV or not isinstance(d["level"], list): errs.append(f"{i}: bad level")
    if not d["format"] or not set(d["format"]) <= FM: errs.append(f"{i}: bad format {d['format']}")
    for b in ("open_source","verified"):
        if not isinstance(d[b], bool): errs.append(f"{i}: {b} not bool")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(d["checked"])): errs.append(f"{i}: checked not YYYY-MM-DD")
    if d["kb_file"] not in KBF: errs.append(f"{i}: kb_file")
    if not isinstance(d["tags"], list) or not d["tags"]: errs.append(f"{i}: tags")
    for s in ("name","description","subcategory"):
        if not isinstance(d[s], str) or not d[s].strip(): errs.append(f"{i}: empty {s}")
    if not isinstance(d["notes"], str): errs.append(f"{i}: notes")
    u = d["url"]
    if u == "":
        if "book-print" not in d["format"] or d["category"] != "books": errs.append(f"{i}: empty url but not print book")
    elif not u.startswith("http"): errs.append(f"{i}: url {u}")
    else: urls[u].append(i)
    if "ai-generated" in d["tags"] and "AI-generated" not in d["notes"]: errs.append(f"{i}: ai tag w/o note")
    if d["license"] in ("proprietary","none") and d["open_source"]: errs.append(f"{i}: proprietary but open_source")
for u, l in urls.items():
    if len(l) > 1: print("WARN duplicate url", u, l)
print(len(data), "entries;", len(errs), "errors")
for e in errs: print("ERR", e)
sys.exit(1 if errs else 0)
