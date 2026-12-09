"""CLI for coursekit. Run from the repo root.

  python scripts/custom-courses/build.py lessons <module> <exportName> <outFile.ts> "<Course title>"
  python scripts/custom-courses/build.py count   <module> [<module> ...]
  python scripts/custom-courses/build.py pools   <module> [<module> ...]

<module> is a dotted name or a .py path under scripts/custom-courses (e.g. messaging/lessons).
"""
import importlib, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import coursekit  # noqa: E402


def load(name):
    name = name.replace("\\", "/").removesuffix(".py").replace("/", ".")
    importlib.import_module(name)


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "lessons":
        mod, export, out, title = args
        load(mod)
        coursekit.write_lessons(export, out, title)
    elif cmd in ("count", "pools"):
        for m in args:
            load(m)
        coursekit.count() if cmd == "count" else coursekit.write_pools()
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
