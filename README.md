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

- Edit biography, publications, contributions, dates, and awards in `index.html`.
- Change typography, colors, and responsive layout in `styles.css`.
- Replace `assets/muhe-cai-cv.pdf` when the CV changes.
- Keep citation records in `assets/publications.bib` in sync with the CV.
- Publication status is recorded as supplied in the CV. SG2Dex is submitted to ICRA 2027; it is not listed as accepted.

## Hosting

Designed for https://tsai0052.github.io/ using GitHub Pages from the root of the `main` branch. `.nojekyll` allows static files to be served directly. To publish, merge reviewed changes into the configured Pages source branch.

## Content sources

Biography, education, research contributions, awards, and publication status come from the supplied English CV (`backbone_en/main.tex`, `main.pdf`, and `pub.bib`). The previous homepage was not used as a content or design source.

Official references for paper metadata and resource links:

- [AT-VLA on arXiv](https://arxiv.org/abs/2605.07308)
- [AT-VLA project](https://sites.google.com/view/at-vla)
- [AT-VLA code](https://github.com/clorislili/AT-VLA)
- [Imagine2Act on arXiv](https://arxiv.org/abs/2509.17125)
- [Imagine2Act project](https://sites.google.com/view/imagine2act)
- [Imagine2Act code](https://github.com/LiangHeng121/Imagine2Act)
- [Hao Dong’s academic homepage](https://zsdonghao.github.io/)

The decorative surface illustration is an original SVG, not a visualization of experimental results.
