#!/usr/bin/env python3
"""Chequeo del sitio antes de publicar (lo corre .github/workflows/check.yml).

Sin dependencias: solo la biblioteca estándar. Revisa cada .html de la carpeta
que se le pase (por defecto dist/, lo que arma `npm run build`):
- que las etiquetas abran y cierren bien (sin cierres sueltos ni de más);
- que los id no se repitan;
- que cada <img> tenga alt;
- que todo link o recurso local (href/src/poster/srcset) apunte a un archivo
  que existe, y que cada #ancla exista en la página de destino.

Sale con código 1 y la lista de problemas si encuentra alguno.
"""
from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

REPO = Path(__file__).resolve().parents[2]
ROOT = (REPO / (sys.argv[1] if len(sys.argv) > 1 else "dist")).resolve()
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
# Etiquetas que HTML permite dejar sin cerrar: no se exige su cierre.
OPTIONAL_END = {"p", "li", "dt", "dd", "tr", "td", "th", "thead", "tbody", "tfoot", "option", "optgroup"}
URL_ATTRS = {"href", "src", "poster"}
EXTERNAL = ("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "//")


class Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[tuple[str, int]] = []
        self.ids: dict[str, int] = {}
        self.refs: list[tuple[str, int]] = []
        self.errors: list[str] = []

    def handle_starttag(self, tag, attrs):
        line = self.getpos()[0]
        a = dict(attrs)
        if "id" in a and a["id"]:
            if a["id"] in self.ids:
                self.errors.append(f"línea {line}: id repetido \"{a['id']}\" (primero en la {self.ids[a['id']]})")
            else:
                self.ids[a["id"]] = line
        if tag == "img" and "alt" not in a:
            self.errors.append(f"línea {line}: <img> sin alt")
        for name in URL_ATTRS:
            if a.get(name):
                self.refs.append((a[name], line))
        if a.get("srcset"):
            for part in a["srcset"].split(","):
                url = part.strip().split(" ")[0]
                if url:
                    self.refs.append((url, line))
        if tag not in VOID:
            self.stack.append((tag, line))

    def handle_startendtag(self, tag, attrs):
        # <svg/>, <path/>…: se registran pero no quedan abiertas.
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_endtag(self, tag):
        line = self.getpos()[0]
        if tag in VOID:
            return
        # Cierra las de cierre opcional que quedaron abiertas adentro.
        while self.stack and self.stack[-1][0] != tag and self.stack[-1][0] in OPTIONAL_END:
            self.stack.pop()
        if self.stack and self.stack[-1][0] == tag:
            self.stack.pop()
        else:
            open_tag = self.stack[-1] if self.stack else None
            where = f"; está abierta <{open_tag[0]}> de la línea {open_tag[1]}" if open_tag else ""
            self.errors.append(f"línea {line}: </{tag}> sin abrir{where}")

    def finish(self):
        for tag, line in self.stack:
            if tag not in OPTIONAL_END and tag not in {"html", "head", "body"}:
                self.errors.append(f"línea {line}: <{tag}> sin cerrar")


def main() -> int:
    pages: dict[str, Page] = {}
    for path in sorted(ROOT.glob("*.html")):
        page = Page()
        page.feed(path.read_text(encoding="utf-8"))
        page.close()
        page.finish()
        pages[path.name] = page

    problems: list[str] = []
    for name, page in pages.items():
        problems += [f"{name} {e}" for e in page.errors]
        for url, line in page.refs:
            if url.startswith(EXTERNAL):
                continue
            parts = urlsplit(url)
            target = unquote(parts.path) or name
            if target.startswith("/"):
                target = target.lstrip("/")
            file = (ROOT / target).resolve()
            if parts.path and not file.exists():
                problems.append(f"{name} línea {line}: no existe \"{url}\"")
                continue
            if parts.fragment:
                dest = pages.get(Path(target).name) if target.endswith(".html") else None
                if dest is not None and parts.fragment not in dest.ids:
                    problems.append(f"{name} línea {line}: no existe el ancla \"#{parts.fragment}\" en {Path(target).name}")

    if problems:
        print(f"{len(problems)} problema(s):")
        for p in problems:
            print(f"  - {p}")
        return 1
    print(f"OK: {len(pages)} páginas, sin problemas.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
