"""Tools for building custom courses (our own courses, not GQ) as Python data.

Write one data module per course part in a work folder (e.g. scripts/custom-courses/<course>/),
then generate TypeScript with:

    python scripts/custom-courses/build.py lessons <module> <exportName> <outFile.ts> "<Course title>"
    python scripts/custom-courses/build.py count   <module> [<module> ...]
    python scripts/custom-courses/build.py pools   <module> [<module> ...]

See claude-memory/custom-course-howto.md for the full workflow.
"""
import hashlib, json, os

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
POOLS = os.path.join(REPO, "pools")
LESSONS = os.path.join(REPO, "lib", "lessons", "paths")

# ---------------------------------------------------------------- lessons
L = []


def lesson(slug, title, *sections):
    """sections: (heading, content) or (heading, content, code). slug must match the topic slug."""
    L.append({"slug": slug, "title": title,
              "sections": [dict(zip(("heading", "content", "code"), s)) for s in sections]})


def write_lessons(export, out_file, title):
    for l in L:
        for s in l["sections"]:
            if s.get("code") is None:
                s.pop("code", None)
    body = json.dumps(L, indent=2, ensure_ascii=False)
    ts = (f'import type {{ Lesson }} from "../types";\n\n'
          f"// Custom course (not GQ): {title}. Written from the course document provided by the team.\n"
          f"// Generated from structured data (scripts/custom-courses) — edit the lesson text here directly.\n"
          f"export const {export}: Lesson[] = {body};\n")
    with open(os.path.join(LESSONS, out_file), "w", encoding="utf8") as f:
        f.write(ts)
    print(out_file, len(L), "lessons")


# ---------------------------------------------------------------- pools
TOPICS, MASTERS = [], []


def q(section, question, correct, wrong, explanation, code=None):
    """Correct answer first, then exactly 3 wrong ones. section = a lesson section heading."""
    assert len(wrong) == 3, question
    return {"section": section, "question": question, "correct_text": correct, "wrong": wrong,
            "explanation": explanation, "code": code}


def topic(path_id, slug, prefix, items):
    """50-question topic pool. prefix e.g. 'mq.kafka' — must be unique across the site."""
    TOPICS.append((path_id, slug, prefix, items))


def master(path_id, domain, prefix, groups):
    """120-question master pool. groups: [(topic_slug, [q, ...]), ...] with counts = quota × 3."""
    MASTERS.append((path_id, domain, prefix, groups))


def _place(item):
    # Deterministic answer position (sha1 of the question) so ids/positions stay stable across runs.
    pos = int(hashlib.sha1(item["question"].encode("utf8")).hexdigest(), 16) % 4
    opts = list(item["wrong"])
    opts.insert(pos, item["correct_text"])
    out = {"section": item["section"], "question": item["question"], "options": opts,
           "correct": pos, "explanation": item["explanation"]}
    if item.get("code"):
        out["code"] = item["code"]
    return out


def _write(path_id, name, pool, kind):
    os.makedirs(os.path.join(POOLS, path_id), exist_ok=True)
    body = json.dumps(pool, indent=2, ensure_ascii=False)
    ts = (f'import type {{ {kind} }} from "../types";\n\n'
          f"// Custom course question pool. Generated from structured data (scripts/custom-courses).\n"
          f"export const pool: {kind} = {body};\n")
    with open(os.path.join(POOLS, path_id, f"{name}.ts"), "w", encoding="utf8") as f:
        f.write(ts)


def write_pools():
    for path_id, slug, prefix, items in TOPICS:
        _write(path_id, slug, {"kind": "topic", "subject": path_id, "topicSlug": slug,
                               "idPrefix": prefix, "questions": [_place(i) for i in items]}, "TopicPool")
    for path_id, domain, prefix, groups in MASTERS:
        qs = [{"topic": slug, **_place(i)} for slug, items in groups for i in items]
        _write(path_id, f"master-{domain}", {"kind": "master", "pathId": path_id, "domain": domain,
                                             "idPrefix": prefix, "questions": qs}, "MasterPool")
    print(f"wrote {len(TOPICS)} topic pool(s), {len(MASTERS)} master pool(s)")


def count():
    ok = True
    for _, slug, _, items in TOPICS:
        texts = [i["question"].strip().lower() for i in items]
        d = len(texts) - len(set(texts))
        flag = "" if len(items) == 50 and not d else "  <-- needs 50, no duplicates"
        ok &= not flag
        print(f"{slug:55} {len(items):3} {'dupes:' + str(d) if d else ''}{flag}")
    for _, dom, _, groups in MASTERS:
        texts = [i["question"].strip().lower() for _, its in groups for i in its]
        d = len(texts) - len(set(texts))
        total = len(texts)
        ok &= total == 120 and not d
        print("MASTER", dom, total, "dupes:" + str(d) if d else "", [(g[0][:24], len(g[1])) for g in groups])
    print("OK" if ok else "FIX COUNTS ABOVE")
