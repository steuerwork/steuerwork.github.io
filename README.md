# steuerwork.de

The website of [SteuerWork](https://github.com/steuerwork/steuerwork), published with GitHub Pages at https://steuerwork.de/.

It is a static site without a build step: everything in `site/` is published as it is, by `.github/workflows/pages.yml` on every push to `main`.

## Layout

| Path | Contents |
|---|---|
| `site/index.html` | The German landing page |
| `site/impressum/`, `site/datenschutz/` | Impressum and Datenschutzerklärung, kept out of search engines |
| `site/404.html` | Page for unknown addresses |
| `site/css/tokens.css`, `site/css/base.css` | Unchanged copies from the application, so both look the same |
| `site/css/site.css` | Styles of the website only, using the `--sw-*` tokens |
| `site/js/theme.js` | Theme switch (System, Hell, Dunkel); the only script, and optional |
| `site/fonts/cabin/` | Cabin, copied from the application, with its licence (SIL OFL 1.1) |
| `site/icons/` | The official logo, one file per theme, byte for byte as provided. The brand boards are drafts and are not used. |
| `site/og-image.png`, `site/apple-touch-icon.png` | Generated from `assets/` |
| `assets/` | Sources of the generated images |

## Design assets from the application

`tokens.css`, `base.css`, the Cabin font files and the logo are copies from the application repository. Change them there first, then copy them here unchanged:

```sh
APP=../steuerwork
cp $APP/static/css/tokens.css $APP/static/css/base.css site/css/
cp $APP/static/fonts/cabin/* site/fonts/cabin/
cp $APP/static/icons/logo-*.svg site/icons/
```

Raw colour values belong in `tokens.css` only. The one exception is `theme-color` in the HTML head, which browsers can only read as a literal.

## Images

The postal address in the Impressum is an image on purpose, so it isn't harvested as text. Its source is deliberately not in this repository: to change it, render the new address in Cabin 16 px at twice the size (`#17213A` for light, `#F3F5FF` for dark, transparent background) and replace `site/impressum/anschrift-*.png`.

- `site/apple-touch-icon.png` (180 × 180): a screenshot of `assets/apple-touch-icon.html` in Chromium.
- `site/og-image.png` (1200 × 630): a 1200 × 630 screenshot of `assets/og-image.html` in Chromium, after the fonts have loaded.

## Previewing

The pages use absolute paths, so serve `site/` as the web root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Languages

The site is German. To add a language later, put it in its own folder with the same file names (`/en/index.html`), set `lang` on its `<html>`, and add `hreflang` links between all versions in each page head and in `sitemap.xml`. German stays at `/` and remains `x-default`. Once there are two languages, a small static site generator with built-in translations (for example Zola, a single Rust binary) is easier than keeping the copies in step by hand.

## Rules

The rules of the application apply here too, in particular for German copy: avoid personal pronouns where the sentence stays natural, otherwise use "du", never "Sie" or "wir". Don't claim features, scope or accuracy that the application has not verified, and keep the page free of trackers, external fonts, scripts and embeds.

## Setup on GitHub

Pages is set to deploy from GitHub Actions, with the custom domain `steuerwork.de`; enable "Enforce HTTPS" once the certificate is issued. DNS for `steuerwork.de`: `A` records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `AAAA` records 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153; and `www` as a `CNAME` to `steuerwork.github.io`.

## Licence

- Texts of the website: [CC BY 4.0](LICENSES/CC-BY-4.0.txt). The SteuerWork name and logo identify the project and are not covered by this licence.
- HTML structure, CSS and JavaScript: [AGPL-3.0-only](LICENSES/AGPL-3.0-only.txt), like the application they are copied from.
- Cabin: SIL Open Font License 1.1, see `site/fonts/cabin/OFL.txt`.
