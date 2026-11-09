# Gori legal pages

Privacy Policy, Terms of Use and Support pages for the Gori iOS app, served with GitHub Pages (Jekyll) at https://getgori.com (custom domain on GitHub Pages; the old `ahmetozgul.github.io/gori-legal/` addresses redirect there).

Languages: en, tr, de, es, pt-br. Each page sets `lang`, `doc` and `updated` in its front matter; bump `updated` on every content change and keep all five languages in step.

## Landing page

The site root (`index.html`) and `tr/`, `de/`, `es/`, `pt-br/` hold the app's landing page. They are generated: edit `_landing/template.html` (markup, shared by every language) or `_landing/strings/<code>.json` (the words, same keys in every file), then run

```bash
python3 _landing/build.py
```

and commit the generated pages with the change. Page CSS and the 3D hero (three.js from jsDelivr) are in `assets/app/`, with the app's screenshots per language (`<screen>-<code>.jpg`, from `store-screenshots/raw/<lang>/dark` in the app repo). The rest of `assets/` (except `style.css`, the legal pages' stylesheet) is the layout kit the page was built on; keep only the files the pages load. The old legal index lives at `/legal/`.
