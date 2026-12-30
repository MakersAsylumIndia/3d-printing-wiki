# 3D Printing Wiki

A searchable 3D printing and digital fabrication wiki from Maker's Asylum, live at
[makersasylumindia.github.io/3d-printing-wiki](https://makersasylumindia.github.io/3d-printing-wiki/).

For students and members working on Bambu Lab printers with Bambu Studio: first-print checklist,
troubleshooting, slicer settings, calibration, design rules, materials, manufacturing processes,
SLS/SLA/FDM, laser cutting, class exercises, useful prints and tips collected from outside sources.

## Add a tip from a source (video, article, forum post)

1. Open `sources.js` and copy one object in `window.SOURCES`, newest first.
2. Fill in the creator, a `credit` line, the platform, link and date, a short `gist` and the `settings` it covers.
   Write it in our own words and link to the original. Don't paste the creator's text or upload their video.
3. Commit and push to `main`. The page updates in a minute or two and the new tips are searchable.

## Files

- `index.html`: the wiki page and its built-in content
- `sources.js`: tips collected from outside sources
- `assets/`: Maker's Asylum logos (fonts load from the main site's `/assets/fonts/`)

## Team suggestions

Teammates suggest tips through a Google Form. Answers land in the
"3D Printing Wiki: tip submissions" Google Sheet, are drafted and reviewed
there, and approved tips are added to `sources.js`.

To show the **Suggest a tip** buttons on the wiki, put the form's link in
`window.WIKI_CONFIG.formUrl` at the top of `sources.js`. Leave it empty to hide them.
