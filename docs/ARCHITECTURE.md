# Architecture

## Project model

ImageKit Pro is a static, client-side web application. The production entry point is `index.html`, containing the HTML, CSS, and vanilla JavaScript. There is no application server, framework, package installation, or build step.

GitHub Pages serves the static files. The editor does not require an account or an ImageKit application API.

## Main processing flow

1. The user selects a local image through the browser's file input or drop area.
2. The browser creates a temporary object URL and decodes the selected image.
3. The editor calculates the crop region and requested output dimensions.
4. The Canvas API draws the transformed image into an output canvas.
5. The browser encodes the canvas as a Blob in the selected output format.
6. An object URL is used for preview and download.

Temporary object URLs are revoked when they are no longer needed.

## Batch processing

Batch Studio accepts up to 20 supported image files. It applies shared crop-ratio, maximum-dimension, format, and quality settings to each file. The output files can be downloaded individually or packaged into a ZIP archive.

The ZIP feature loads JSZip from cdnjs only when the user requests ZIP export. This is the project's optional runtime dependency; it requires network access if the library is not already available in the page.

## Repository map

- `index.html`: application markup, styling, and editor logic.
- `assets/`: repository artwork.
- `scripts/repository-smoke-check.mjs`: dependency-free repository checks.
- `.github/`: issue forms, pull request guidance, automation, and dependency update configuration.
- `docs/`: architecture, privacy, and quality-assurance notes.

## Design constraints

- Keep the application compatible with static hosting.
- Prefer browser-native APIs and avoid unnecessary dependencies.
- Preserve local-first image processing.
- Do not add paid services, mandatory accounts, or a backend without an explicit project decision.
- Document user-visible behavior and limitations accurately.

## Current safeguards and limitations

- Output canvases are limited to 24 megapixels per image.
- Source-image decoding still depends on available browser memory and device capabilities.
- Batch settings are shared across files; individual manual crop editing is not available in Batch Studio.
- Rotation is applied during export and is not represented as a fully rotated live crop canvas.
- Physical units are converted to pixels using the selected DPI value; DPI metadata is not embedded in exported files.
