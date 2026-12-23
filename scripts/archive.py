"""Create deterministic offline archives with a single top-level directory."""
from pathlib import Path
from sys import argv
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

kind, output = argv[1:]
if kind == "skill":
    root = Path(".")
    prefix = "ui-layout-design"
    items = [Path(p) for p in (
        "SKILL.md", "agents/openai.yaml", "assets/layout-lab.html",
        "assets/layout.css", "assets/ruler.svg", "references/recipes.md",
        "references/systems.md",
    )]
elif kind == "site":
    root = Path("site-dist")
    prefix = "ui-layout-design-site"
    items = sorted(p.relative_to(root) for p in root.rglob("*") if p.is_file())
else:
    raise ValueError("Expected skill or site")

with ZipFile(output, "w") as archive:
    for path in items:
        if (root / path).is_symlink() or not (root / path).is_file():
            raise ValueError(f"Unexpected entry {path}")
        entry = ZipInfo(f"{prefix}/{path.as_posix()}", (2026, 1, 1, 0, 0, 0))
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, (root / path).read_bytes(), ZIP_DEFLATED, compresslevel=9)
