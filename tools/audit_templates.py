#!/usr/bin/env python3
"""Static health check for every template in this library.

Usage:  python3 tools/audit_templates.py
Exits non-zero if any template has a defect, so it can gate a commit or a CI job.
Checks: one <h1>, page description + social tags + favicon, working in-page links,
labelled form controls, alt text on images, 11px type minimum, no known layout
shortcuts, lazy loading below the hero, and that prompt.md matches the prompt
embedded in the page.
"""
import os, re, sys, html, glob

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
KNOWN_FONTS = ['Archivo Black', 'Archivo', 'Anton', 'Inter Tight', 'Inter', 'JetBrains Mono', 'Yellowtail',
               'Cormorant Garamond', 'Space Grotesk', 'Space Mono', 'Fraunces', 'Italiana', 'Unbounded',
               'Newsreader', 'Instrument Serif', 'Marcellus', 'Bricolage Grotesque', 'Spectral',
               'Zen Old Mincho', 'Caveat']


def font_regex(name):
    if name == 'Inter':
        return r'Inter(?! Tight)'
    if name == 'Archivo':
        return r'Archivo(?! Black)'
    return re.escape(name)


def audit(path):
    slug = os.path.basename(os.path.dirname(path))
    src = open(path, encoding='utf-8').read()
    css = '\n'.join(re.findall(r'<style[^>]*>(.*?)</style>', src, re.S))
    problems = []

    if len(re.findall(r'<h1[\s>]', src)) < 1:
        problems.append('no <h1>')
    for needle, label in (('name="description"', 'page description'), ('property="og:title"', 'social preview tag'),
                          ('rel="icon"', 'favicon'), ('prefers-reduced-motion', 'reduced-motion rule')):
        if needle not in src:
            problems.append(f'missing {label}')

    ids = set(re.findall(r'\bid="([^"]+)"', src))
    dead = [a for a in dict.fromkeys(re.findall(r'href="#([\w-]+)"', src)) if a not in ids]
    if dead:
        problems.append('links to missing ids: ' + ', '.join(dead))

    for m in re.finditer(r'<input\b[^>]*>', src):
        tag = m.group(0)
        if re.search(r'type="(radio|checkbox|hidden|submit|button)"', tag):
            continue
        idm = re.search(r'id="([^"]+)"', tag)
        wrapped = '<label' in src[max(0, m.start() - 200):m.start()] and '</label>' in src[m.end():m.end() + 600]
        labelled = 'aria-label' in tag or 'aria-labelledby' in tag or (idm and f'for="{idm.group(1)}"' in src) or wrapped
        if not labelled:
            problems.append(f'unlabelled <input {re.search(r"type=([^ >]+)", tag).group(1) if "type=" in tag else "text"}>')
    for m in re.finditer(r'<(select|textarea)\b[^>]*>', src):
        tag = m.group(0)
        idm = re.search(r'id="([^"]+)"', tag)
        if 'aria-label' not in tag and not (idm and f'for="{idm.group(1)}"' in src):
            problems.append(f'unlabelled <{m.group(1)}>')

    no_alt = len(re.findall(r'<img\b(?![^>]*\balt=)[^>]*>', src))
    if no_alt:
        problems.append(f'{no_alt} image(s) without alt')
    eager = [m.group(0) for m in re.finditer(r'<img\b[^>]*>', src) if 'loading=' not in m.group(0) and 'hero' not in m.group(0) and 'logo' not in m.group(0)]
    if eager:
        problems.append(f'{len(eager)} image(s) below the hero not lazy-loaded')

    tiny = sorted(set(re.findall(r'font-size:((?:\d|\.)+)px', css)), key=float)
    small = [t for t in tiny if float(t) < 11]
    if small:
        problems.append('type below 11px: ' + ', '.join(small) + 'px')
    if 'grid-template-columns:inherit' in src:
        problems.append('nested grid shortcut (starves the hero of width)')
    if 'class="lib-bar"' in src:
        problems.append('old corner bar still present')

    font_links = ' '.join(re.findall(r'href="([^"]*fonts\.googleapis\.com[^"]*)"', src))
    fonts = [f.replace('+', ' ') for f in re.findall(r'family=([^&:]+)', font_links)]
    prompt_path = os.path.join(os.path.dirname(path), 'prompt.md')
    if not os.path.exists(prompt_path):
        problems.append('prompt.md missing')
    else:
        prompt = open(prompt_path, encoding='utf-8').read()
        body = prompt.split('\n\n', 1)[1].strip() if '\n\n' in prompt else prompt.strip()
        embedded = re.search(r'<script type="text/plain" id="design-prompt">(.*?)</script>', src, re.S)
        if embedded and html.unescape(embedded.group(1)).strip() != body:
            problems.append('prompt.md differs from the prompt embedded in the page')
        for f in fonts:
            if not re.search(font_regex(f), prompt):
                problems.append(f'prompt does not mention loaded font {f}')
        for f in KNOWN_FONTS:
            if f not in fonts and re.search(font_regex(f), prompt):
                problems.append(f'prompt names font {f}, which the page does not load')
        for hx in dict.fromkeys(h.lower() for h in re.findall(r'#[0-9a-fA-F]{6}\b', prompt)):
            if hx not in src.lower():
                problems.append(f'prompt colour {hx} not used on the page')
    return slug, problems


def main():
    files = sorted(glob.glob(os.path.join(ROOT, 'templates', '*', 'index.html')))
    total = 0
    for path in files:
        slug, problems = audit(path)
        total += len(problems)
        print(f'{slug:24s} ' + ('ok' if not problems else '; '.join(problems)))
    print(f'\n{len(files)} templates, {total} problem(s)')
    sys.exit(1 if total else 0)


if __name__ == '__main__':
    main()
