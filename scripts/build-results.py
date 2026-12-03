#!/usr/bin/env python3
"""Rebuilds public/results from ai-results, in one build inside the React starter at ../ai-runs/goal.

All the forms are built together so that React comes out as one shared file (public/results/assets), which the
browser fetches once, and each form's own page and script stay small.

Browsers show login and password popups for any real password or email field, and those would sit on top of the
demo. So the running forms use plain text fields, with a font that draws every character as a dot. ai-results,
which the code view shows, keeps the AI's original code.
"""
import pathlib
import re
import shutil
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent

REPLACEMENTS = [
    (r"type=\{(\w+) \? 'text' : 'password'\}", r'type="text" data-mask={\1 ? undefined : ""}'),
    (r'type="password"', 'type="text" data-mask="" spellCheck={false}'),
    (r'type="email"', 'type="text" inputMode="email"'),
    (r'autoComplete="[^"]+"', 'autoComplete="off"'),
    (r'name="name"', 'name="f0"'),
    (r'name="email"', 'name="f1"'),
    (r'name="password"', 'name="f2"'),
    (r"-email", "-f1"),
    (r"-password", "-f2"),
]

LEVELS = ["goal", "feature", "detailed", "spec", "react", "thorough", "exhaustive", "outcome-only"]
STARTER = ROOT.parent / "ai-runs" / "goal"  # every level's starter is the same; this one's packages do the build
BUILD = STARTER / ".results-build"

shutil.rmtree(BUILD, ignore_errors=True)
for level in LEVELS:
    source = (ROOT / "ai-results" / level / "SignupForm.tsx").read_text()
    for pattern, replacement in REPLACEMENTS:
        source = re.sub(pattern, replacement, source)
    (BUILD / level).mkdir(parents=True)
    (BUILD / level / "SignupForm.tsx").write_text(source)
    for name in ["main.tsx", "App.tsx"]:
        shutil.copy(STARTER / "src" / name, BUILD / level / name)
    (BUILD / level / "index.html").write_text((STARTER / "index.html").read_text().replace("/src/main.tsx", "./main.tsx"))

inputs = ", ".join(f"'{level}': '{level}/index.html'" for level in LEVELS)
(BUILD / "vite.config.ts").write_text(f"""import react from '@vitejs/plugin-react'
import {{ defineConfig }} from 'vite'

export default defineConfig({{
  base: './',
  plugins: [react()],
  build: {{ rollupOptions: {{ input: {{ {inputs} }}, output: {{ entryFileNames: 'assets/[name].js', chunkFileNames: 'assets/[name].js' }} }} }},
}})
""")
subprocess.run(["npx", "vite", "build"], cwd=BUILD, check=True, capture_output=True)

for script in (BUILD / "dist" / "assets").glob("*.js"):
    javascript = script.read_text()
    assert not re.search(r"""type:\s*["'`](password|email)""", javascript), script.name
    assert "new-password" not in javascript, script.name

shutil.rmtree(ROOT / "public" / "results" / "assets", ignore_errors=True)
shutil.copytree(BUILD / "dist" / "assets", ROOT / "public" / "results" / "assets")
for level in LEVELS:
    html = (BUILD / "dist" / level / "index.html").read_text()
    assert f'src="../assets/{level}.js"' in html, level
    html = html.replace("<head>", '<head>\n    <script src="../embed-setup.js"></script>')
    output = ROOT / "public" / "results" / level
    shutil.rmtree(output, ignore_errors=True)
    output.mkdir()
    (output / "index.html").write_text(html)
    print(level, "built")
shutil.rmtree(BUILD)
