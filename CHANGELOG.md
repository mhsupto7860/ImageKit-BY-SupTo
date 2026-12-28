# Changelog

Notable user-facing changes are recorded here. There are no numbered releases yet.

## Unreleased

### Improved

- Added a 24-megapixel output-canvas limit per exported image and clearer export error messages.
- Made batch output filenames unique when selected files share a name.
- Added a notice when unsupported files or files beyond the 20-image batch limit are skipped.
- Completed the light and dark theme styling and saved the theme preference locally.
- Added keyboard movement for the crop frame, improved form-label associations, and live status announcements.
- Added search and social-sharing metadata and visible keyboard-focus styling to the web app.
- Expanded repository checks and project documentation.

### Known limitations

- Rotation is applied during export; the crop preview is not a fully rotation-aware live canvas.
- DPI values convert physical dimensions to pixel dimensions; exported files do not currently receive DPI metadata.
- Batch editing uses shared settings rather than an independent manual crop editor for each file.
