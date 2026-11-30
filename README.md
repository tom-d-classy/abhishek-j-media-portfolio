# Abhishek J Media Portfolio

This static site is ready for GitHub Pages. Publish from the root of the main branch.

Run `python3 import_work.py "Project name.pdf" "Design name.png"` with the complete set of work to show. The importer requires Poppler's `pdftoppm` for PDFs. Each PDF becomes a group of ordered page images. Each PNG becomes an individual entry. Titles come from filenames and can be edited in `projects.js` after importing.

The importer writes each batch to a new folder under `media`. Keep the batch referenced by `projects.js` when publishing. Older batches can be removed from the working tree after confirming which paths the manifest uses.
