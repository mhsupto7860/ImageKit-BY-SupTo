# ImageKit Pro

**Free, browser-based image editing tools — built by SupTo.**

ImageKit Pro is a lightweight image studio hosted with GitHub Pages. It helps you crop, resize, rotate, convert, and batch-process images directly in your browser.

<p align="center">
  <a href="https://mhsupto7860.github.io/ImageKit-BY-SupTo/">Open ImageKit Pro</a>
  ·
  <a href="https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues">Report a bug</a>
</p>

## Features

### Single image editor
- Select an image from your device.
- Move and resize the crop frame, or choose a preset aspect ratio.
- Rotate by 0°, 90°, 180°, or 270°.
- Flip horizontally or vertically.
- Set output width and height.
- Choose pixels, millimeters, centimeters, or inches.
- Select a DPI value for physical-size-to-pixel conversion.
- Export as JPG, PNG, or WEBP and adjust quality where supported.
- Preview and download the edited image.

### Batch image studio
- Select up to 20 images at a time.
- Apply a shared crop ratio, resize limits, output format, and quality.
- Preview and download processed images individually.
- Download processed results together as a ZIP archive.

## Privacy

Image editing and export are performed locally in your browser. Images are not uploaded to an ImageKit server.

The ZIP download feature loads JSZip from cdnjs when needed, so an internet connection is required for that feature if the library is not already available in the page.

## Getting started

No installation or build step is required.

1. Open the [live website](https://mhsupto7860.github.io/ImageKit-BY-SupTo/).
2. Choose an image or select multiple images in the batch studio.
3. Adjust the available settings.
4. Preview the result and download it.

To run the project locally, download or clone this repository and open `index.html` in a modern browser.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API for in-browser image processing
- Browser File API and Blob/Object URL APIs
- JSZip (loaded from cdnjs on demand for ZIP export)

## Project structure

```text
ImageKit-BY-SupTo/
├── index.html
├── README.md
├── CONTRIBUTING.md
└── SECURITY.md
```

## Current scope and notes

- This is a static, client-side project; it does not require an account or backend.
- Batch selection is limited to 20 images per batch.
- Physical units are converted to pixel dimensions using the selected DPI. The current export flow does not embed DPI metadata in the output file.
- Very large images or output dimensions may exceed browser memory or canvas limits, especially on mobile devices.
- Browser support and output behavior can vary by device and browser. PNG export does not use the lossy quality setting.

## Contributing

Suggestions, bug reports, and improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## Security

Please read [SECURITY.md](SECURITY.md) for responsible vulnerability reporting.

## Maintainer

Created and maintained by **SupTo**.

- Repository: [mhsupto7860/ImageKit-BY-SupTo](https://github.com/mhsupto7860/ImageKit-BY-SupTo)
- Live site: [ImageKit Pro](https://mhsupto7860.github.io/ImageKit-BY-SupTo/)

---

If ImageKit Pro is useful to you, consider giving the repository a ⭐ on GitHub.
