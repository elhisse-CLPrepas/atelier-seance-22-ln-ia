#!/usr/bin/env python3
"""Contrôle en lecture seule de la démonstration S22. Aucun fichier n'est écrit."""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class LiensHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id"):
            self.ids.add(values["id"])
        for key in ("href", "src"):
            if values.get(key):
                self.links.append(values[key])


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--projet", type=Path, default=Path(__file__).resolve().parents[1] / "projet-exercice")
    parser.add_argument("--phase", choices=("avant", "apres"), required=True)
    args = parser.parse_args()
    root = args.projet.resolve()
    manifest_path = Path(__file__).resolve().with_name("empreintes-protegees.json")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    failures = []
    skipped = []

    def check(label, ok, detail=""):
        print(f"{'REUSSI' if ok else 'ECHEC'} | {label}" + (f" | {detail}" if detail else ""))
        if not ok:
            failures.append(label)

    check("Racine accessible", root.is_dir(), str(root))
    if not root.is_dir():
        return 1

    for name, expected in manifest["protected"].items():
        path = root / name
        check(f"Fichier protege : {name}", path.is_file() and digest(path) == expected)

    expected_files = set(manifest["protected"]) | {"README.md"}
    actual_files = {
        p.relative_to(root).as_posix()
        for p in root.rglob("*")
        if p.is_file() and p.relative_to(root).parts[0] != ".git"
    }
    extra = sorted(actual_files - expected_files)
    check("Aucun fichier supplementaire dans le projet", not extra, ", ".join(extra))

    readme_path = root / "README.md"
    if not readme_path.is_file():
        check("README present", False)
        readme = ""
    else:
        readme = readme_path.read_text(encoding="utf-8")
        same = digest(readme_path) == manifest["readme_initial_sha256"]
        check("README initial" if args.phase == "avant" else "README modifie", same if args.phase == "avant" else not same)
        check("README non vide", bool(readme.strip()))

    page = root / "index.html"
    if page.is_file():
        html = LiensHTML()
        html.feed(page.read_text(encoding="utf-8"))
        for link in html.links:
            target = urlsplit(link)
            if target.scheme or target.netloc:
                continue
            if not target.path:
                check(f"Ancre HTML : {link}", not target.fragment or target.fragment in html.ids)
            else:
                path = (root / unquote(target.path)).resolve()
                check(f"Lien HTML local : {link}", path.is_relative_to(root) and path.is_file())

    for link in re.findall(r"\[[^\]]*\]\(([^)]+)\)", readme):
        target = urlsplit(link)
        if target.scheme or target.netloc or not target.path:
            continue
        path = (root / unquote(target.path)).resolve()
        check(f"Lien README local : {link}", path.is_relative_to(root) and path.is_file())

    node = shutil.which("node")
    if node:
        result = subprocess.run([node, "--check", str(root / "js/app.js")], text=True, capture_output=True, check=False)
        check("Syntaxe JavaScript (sans execution)", result.returncode == 0, result.stderr.strip())
    else:
        skipped.append("Syntaxe JavaScript : Node indisponible")
        print("NON TESTE | Syntaxe JavaScript : Node indisponible")

    print("NON TESTE PAR CE SCRIPT | Rendu navigateur, clavier et bouton : controle humain requis")
    print(f"Bilan : {len(failures)} echec(s), {len(skipped)} controle(s) technique(s) non execute(s).")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
