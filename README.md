# Muhe Cai

Personal academic website for Muhe Cai, a Computer Science undergraduate at Peking University.

Plain HTML, CSS, and a small progressive-enhancement script. No build step, dependencies, analytics, or external font requests. The page works without JavaScript.

## Preview

From this directory:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173.

## Update

- Edit biography, publications, dates, and awards in `index.html`.
- Change typography, colors, and responsive layout in `styles.css`.
- Replace `assets/muhe-cai-cv.pdf` when the CV changes.
- Edit citation records in `assets/publications.bib`, then run `node scripts/generate-citations.mjs` to refresh the committed pages in `citations/`. Each BibTeX link opens a separate black page showing only that paper's citation; it does not download a file. These pages work without JavaScript.
- SG2Dex’s submission status is intentionally omitted from the homepage.

The footer automatically displays the latest modification time of the page and its linked local assets (CSS, JavaScript, photo, CV, citations, and favicon), formatted in Asia/Shanghai time. It checks on page load and when the tab becomes visible again, using lightweight same-origin HEAD requests and the [Last-Modified response header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Last-Modified). The local Python server returns filesystem modification times; hosting services may return deployment times instead. If no valid timestamp is available, the label stays hidden instead of showing the current visit time. The standalone CV source outside the site must still be copied into `assets` when it changes.

## Hosting

Designed for https://tsai0052.github.io/ using GitHub Pages from the root of the `main` branch. `.nojekyll` allows static files to be served directly. To publish, merge reviewed changes into the configured Pages source branch.

Before committing a release, run `node scripts/update-asset-versions.mjs`. This updates the CSS and JavaScript URLs with hashes of their contents, so a browser loading new HTML does not reuse cached assets from an earlier release. Re-running it without asset changes leaves the HTML untouched.

## Content sources

Biography, education, awards, and publication metadata come from the supplied English CV (`backbone_en/main.tex`, `main.pdf`, and `pub.bib`). The user’s subsequent corrections take precedence, including the third-year status and current research focus. The previous homepage was not used as a content or design source.

Official references for paper metadata and resource links:

- [AT-VLA on arXiv](https://arxiv.org/abs/2605.07308)
- [SG2Dex project](https://sg2dex.caicai0052.workers.dev/)
- [SG2Dex on arXiv](https://arxiv.org/abs/2612.08689)
- [SG2Dex code](https://github.com/QyroTech/SG2Dex)
- [AT-VLA code](https://github.com/clorislili/AT-VLA)
- [Imagine2Act on arXiv](https://arxiv.org/abs/2509.17125)
- [Imagine2Act project](https://sites.google.com/view/imagine2act)
- [Imagine2Act code](https://github.com/LiangHeng121/Imagine2Act)
- [Hao Dong’s academic homepage](https://zsdonghao.github.io/)
