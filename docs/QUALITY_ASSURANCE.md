# Quality Assurance

## Automated checks

GitHub Actions runs the repository smoke-check script on pushes and pull requests targeting `main`.

The dependency-free checks currently verify:

- Basic HTML document structure and page title.
- Unique HTML element IDs.
- Explicit associations between labels and form controls.
- Presence of the output-canvas safety limit.
- Batch selection warning and unique batch output naming.
- Light-theme styling and theme preference persistence.
- Keyboard focus support for the crop frame.
- Live status announcements.
- JavaScript syntax for inline scripts.
- Key README links, the banner reference, and relative Markdown links across the documentation.

These are static checks. They do not run the application in a browser or prove that image decoding, cropping, encoding, downloads, or ZIP generation work on every device.

## Manual test checklist

Before a release or a significant editor change, test the following in current desktop and mobile browsers:

- [ ] Open the website and load a small JPG, PNG, and WEBP image.
- [ ] Move and resize the crop frame; test keyboard movement.
- [ ] Apply each crop ratio and verify the output.
- [ ] Test rotation and horizontal/vertical flip.
- [ ] Export JPG, PNG, and WEBP and open the downloaded files.
- [ ] Test physical units and the 24-megapixel output limit.
- [ ] Process a batch with fewer than 20 images.
- [ ] Select more than 20 files and verify the skipped-file notice.
- [ ] Include two files with the same name and verify ZIP filenames remain unique.
- [ ] Test ZIP export with and without a working network connection.
- [ ] Switch themes, reload the page, and verify the preference is retained.
- [ ] Check browser zoom, keyboard use, and the browser console.

## Reporting results

When reporting a test, include the browser and version, operating system, device, steps, and the observed result. Never include private images or sensitive personal information in a public issue.
