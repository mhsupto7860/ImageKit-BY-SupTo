<div align="center">

<img src="assets/imagekit-banner.svg" alt="ImageKit Pro — Free browser-based image studio" width="100%">

# ImageKit Pro

### A privacy-conscious image editor that works in your browser.

Crop, resize, rotate, convert, and batch-process images without creating an account.

<p>
  <a href="https://mhsupto7860.github.io/ImageKit-BY-SupTo/"><strong>🚀 Open the live app</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new/choose">Report an issue</a>
  &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

<p>
  <a href="https://github.com/mhsupto7860/ImageKit-BY-SupTo/actions/workflows/quality-check.yml"><img alt="Repository quality checks" src="https://github.com/mhsupto7860/ImageKit-BY-SupTo/actions/workflows/quality-check.yml/badge.svg"></a>
  <img alt="GitHub stars" src="https://img.shields.io/github/stars/mhsupto7860/ImageKit-BY-SupTo?style=flat-square">
  <img alt="GitHub forks" src="https://img.shields.io/github/forks/mhsupto7860/ImageKit-BY-SupTo?style=flat-square">
  <img alt="License status" src="https://img.shields.io/badge/license-not%20specified-lightgrey?style=flat-square">
  <img alt="Hosted on GitHub Pages" src="https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?style=flat-square&logo=githubpages">
</p>

<p><strong>Free browser-based tool</strong> · <strong>No account required</strong> · <strong>Local-first image processing</strong></p>

</div>

---

## Overview

**ImageKit Pro** is a lightweight, browser-based image utility project created and maintained by [SupTo](https://github.com/mhsupto7860). It brings common image preparation tasks into one responsive interface.

The project is built around three principles:

- **Privacy-conscious:** image editing takes place locally in the browser; the application does not upload selected images to an ImageKit application server.
- **Lightweight:** plain HTML, CSS, and JavaScript, with no build step or account system.
- **Practical:** single-image editing and shared-settings batch processing in one place.

ImageKit Pro is not a cloud storage service and does not sync images between devices.

## Features

### Single Image Editor

- Select an image from your device.
- Move and resize an interactive crop frame.
- Choose preset aspect ratios or use free crop.
- Rotate and flip the image.
- Set custom output width and height.
- Enter dimensions in pixels, millimeters, centimeters, or inches.
- Convert physical dimensions using 72, 150, 300, or 600 DPI settings.
- Export as JPG, PNG, or WEBP.
- Adjust quality where supported by the browser format encoder.
- Preview and download the result.

### Batch Image Studio

- Select up to 20 supported images per batch.
- Apply a shared crop ratio, maximum dimensions, output format, and quality.
- Preview processed files and download them individually.
- Export all successful outputs as a ZIP archive.
- Automatically make duplicate output filenames unique.
- Display a notice when unsupported or excess files are skipped.

### Usability

- Responsive layout for narrow and wide screens.
- Light and dark themes with the selected preference saved in browser storage.
- Keyboard movement for the crop frame.
- Form labels associated with their controls and live processing status messages.

## Use the app

Open the [ImageKit Pro website](https://mhsupto7860.github.io/ImageKit-BY-SupTo/).

1. Choose one image in **Single Photo Editor**, or select multiple images in **Batch Image Studio**.
2. Adjust the available crop, size, format, and quality settings.
3. Preview the output.
4. Download the edited image or ZIP archive.

No installation or account is required.

## Run locally

Clone the repository:

```bash
git clone https://github.com/mhsupto7860/ImageKit-BY-SupTo.git
cd ImageKit-BY-SupTo
```

Open `index.html` in a modern browser. There is no application build step or package installation.

## Automated checks

The repository includes a dependency-free smoke-check script. With Node.js 24 installed, run:

```bash
node scripts/repository-smoke-check.mjs
```

GitHub Actions runs the same checks on pushes and pull requests targeting `main`. These checks validate selected repository conventions and JavaScript syntax; they are not a substitute for testing the app in real browsers.

See the [Quality Assurance guide](docs/QUALITY_ASSURANCE.md) for the current checks and manual test checklist.

## Technology

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Responsive layout and themes |
| Vanilla JavaScript | Editor interactions and processing |
| Canvas API | Cropping, transformation, and image export |
| File, Blob, and Object URL APIs | Local file handling and downloads |
| JSZip from cdnjs | Optional, on-demand ZIP archive export |

## Privacy and data handling

Selected image content is processed in the browser and is not uploaded to an ImageKit application server. The application has no account system, image-upload backend, cloud storage, or image sync.

ZIP export loads JSZip from cdnjs on demand. This requests the library from that third-party CDN when it is not already available; the application does not send the image files to the CDN. The selected theme preference is stored locally in the browser.

Read the full [Privacy and Data Handling guide](docs/PRIVACY.md).

## Documentation

| Guide | Description |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Application structure, processing flow, and design constraints |
| [Privacy](docs/PRIVACY.md) | Local processing, optional CDN use, and browser storage |
| [Quality Assurance](docs/QUALITY_ASSURANCE.md) | Automated coverage and manual test checklist |
| [Accessibility](ACCESSIBILITY.md) | Current accessibility measures, known gaps, and feedback |
| [Support](SUPPORT.md) | Where to ask questions and report problems |
| [Contributing](CONTRIBUTING.md) | Development setup and contribution expectations |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community behavior expectations |
| [Security Policy](SECURITY.md) | Private vulnerability reporting guidance |
| [Changelog](CHANGELOG.md) | Notable project changes |

## Repository structure

```text
ImageKit-BY-SupTo/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── config.yml
│   │   ├── feature_request.yml
│   │   └── question.yml
│   ├── workflows/
│   │   └── quality-check.yml
│   ├── dependabot.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── imagekit-banner.svg
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PRIVACY.md
│   └── QUALITY_ASSURANCE.md
├── scripts/
│   └── repository-smoke-check.mjs
├── ACCESSIBILITY.md
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── SECURITY.md
├── SUPPORT.md
├── index.html
├── README.md
├── .editorconfig
├── .gitattributes
├── .gitignore
└── .nojekyll
```

## Current limitations

We document limitations rather than promise behavior the project does not yet provide.

- Output canvases are limited to 24 megapixels per image to reduce browser memory pressure. Very large source images may still require substantial memory to decode.
- Batch processing supports up to 20 supported images at a time and uses shared settings; independent manual crop editing for each batch image is not available.
- Rotation is applied during export; the crop preview is not a fully rotation-aware live canvas.
- DPI settings convert physical dimensions to pixel dimensions. Exported files do not currently receive DPI metadata.
- PNG is lossless; the browser does not apply the lossy quality setting to PNG output.
- ZIP export needs network access when JSZip has not already been loaded.
- Actual performance depends on the browser, device memory, and source image size.

## Roadmap

- [x] Output canvas safety limit and clearer export errors.
- [x] Duplicate-safe filenames in batch ZIP exports.
- [x] Batch selection warnings for skipped files.
- [x] Complete light and dark theme styling with saved preference.
- [x] Keyboard crop movement and improved form-label associations.
- [x] Automated repository smoke checks and project documentation.
- [ ] Fully rotation-aware crop preview.
- [ ] DPI metadata support in exported files.
- [ ] Independent manual crop controls for each batch image.
- [ ] Broader browser and assistive-technology testing.

Roadmap items are intentions, not release commitments.

## Contributing

Practical contributions and respectful feedback are welcome.

- Read the [Contributing Guide](CONTRIBUTING.md).
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Use the [Bug Report](https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new?template=bug_report.yml) form for reproducible defects.
- Use the [Feature Request](https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new?template=feature_request.yml) form for improvement ideas.
- Use the [Question / Support](https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new?template=question.yml) form for usage questions.

Please never attach private or sensitive images to public issues or pull requests.

## Security

Please read [SECURITY.md](SECURITY.md) before reporting a potential vulnerability. Do not publish sensitive vulnerability details in public issues.

## License

No software license has been specified for this repository. The web application may be used as a free hosted tool, but that does not grant permission to reuse, redistribute, or modify the source code. No open-source license should be assumed until the maintainer adds one.

## Maintainer

Created and maintained by **[SupTo](https://github.com/mhsupto7860)**.

- **Live application:** https://mhsupto7860.github.io/ImageKit-BY-SupTo/
- **Source repository:** https://github.com/mhsupto7860/ImageKit-BY-SupTo

---

<div align="center">

**If ImageKit Pro is useful, consider giving the repository a ⭐**

Made with care by SupTo.

</div>
