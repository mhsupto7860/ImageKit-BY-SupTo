<div align="center">

<img src="assets/imagekit-banner.svg" alt="ImageKit Pro — Free Online Image Studio" width="100%">

# ImageKit Pro

### A simple, privacy-focused image studio that works in your browser.

Crop, resize, rotate, convert and process multiple images — without creating an account.

<p>
  <a href="https://mhsupto7860.github.io/ImageKit-BY-SupTo/"><strong>🚀 Launch ImageKit Pro</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new/choose">Report an issue</a>
  &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

<p>
  <img alt="GitHub stars" src="https://img.shields.io/github/stars/mhsupto7860/ImageKit-BY-SupTo?style=for-the-badge&logo=github&color=8b5cf6">
  <img alt="GitHub forks" src="https://img.shields.io/github/forks/mhsupto7860/ImageKit-BY-SupTo?style=for-the-badge&logo=github&color=0d9488">
  <img alt="License" src="https://img.shields.io/badge/license-not%20specified-lightgrey?style=for-the-badge">
  <img alt="Hosted with GitHub Pages" src="https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?style=for-the-badge&logo=githubpages">
  <img alt="Repository quality checks" src="https://github.com/mhsupto7860/ImageKit-BY-SupTo/actions/workflows/quality-check.yml/badge.svg">
</p>

<p>
  <b>Free to use</b> &nbsp;•&nbsp; <b>No account required</b> &nbsp;•&nbsp; <b>Local image processing</b>
</p>

</div>

---

## ✨ Overview

**ImageKit Pro** is a lightweight, browser-based image editing project built by **SupTo**. It brings everyday image preparation tools together in one responsive interface.

The project is designed around three principles:

- **Privacy first:** image editing happens locally in the browser; images are not sent to an ImageKit application server.
- **Simple by design:** no account, installation, or build process is required.
- **Accessible workflow:** use the tools from a modern desktop or mobile browser.

> ImageKit Pro is a client-side utility project. It is not a cloud storage service and does not sync images between devices.

## 🧰 Features

<table>
  <tr>
    <td width="50%">
      <h3>🖼️ Single Image Editor</h3>
      <ul>
        <li>Upload an image from your device</li>
        <li>Interactive crop frame: move and resize</li>
        <li>Preset aspect ratios and free crop</li>
        <li>Rotate and flip controls</li>
        <li>Custom output width and height</li>
        <li>Pixel, mm, cm and inch units</li>
        <li>72, 150, 300 and 600 DPI size conversion</li>
        <li>JPG, PNG and WEBP export</li>
        <li>Quality control where supported</li>
        <li>Preview and download the result</li>
      </ul>
    </td>
    <td width="50%">
      <h3>📦 Batch Image Studio</h3>
      <ul>
        <li>Select up to 20 images per batch</li>
        <li>Apply a shared crop ratio</li>
        <li>Set maximum output dimensions</li>
        <li>Choose output format and quality</li>
        <li>Preview processed images</li>
        <li>Download files individually</li>
        <li>Export processed files as a ZIP archive</li>
      </ul>
    </td>
  </tr>
</table>

## 🔒 Privacy & data handling

Your selected images are processed in your browser using web platform APIs such as Canvas. The project does not operate an image-upload backend.

- Images are not uploaded to an ImageKit server by the editor.
- There is no ImageKit account or cloud-sync system.
- ZIP export loads JSZip from cdnjs on demand; this feature therefore needs an internet connection when the library is not already loaded.
- As with any browser-based editor, avoid selecting files on a device you do not trust.

## 🚀 Use ImageKit Pro

**No installation required.**

1. Open the [ImageKit Pro website](https://mhsupto7860.github.io/ImageKit-BY-SupTo/).
2. Choose a photo in the Single Image Editor, or select multiple photos in Batch Image Studio.
3. Adjust the available crop, size and export settings.
4. Preview your output.
5. Download your processed image or ZIP archive.

### Run locally

Clone the repository:

```bash
git clone https://github.com/mhsupto7860/ImageKit-BY-SupTo.git
cd ImageKit-BY-SupTo
```

Open `index.html` in a modern browser. There is no build step or package installation.

## 🛠️ Built with

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Responsive interface and visual design |
| Vanilla JavaScript | Editor interactions and processing logic |
| Canvas API | Image cropping, transformation and export |
| File, Blob and Object URL APIs | Local file handling and downloads |
| JSZip (CDN) | Optional ZIP archive export |

## 📁 Repository structure

```text
ImageKit-BY-SupTo/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── feature_request.yml
│   │   └── config.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── imagekit-banner.svg
├── index.html
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
└── .gitignore
```

## ⚠️ Current limitations

We prefer to document limitations clearly rather than promise behavior the project does not yet provide.

- Batch processing currently supports up to 20 selected images at a time; the interface reports when unsupported or excess files are skipped. Duplicate output names are automatically made unique for ZIP exports.
- Batch editing uses shared settings; it does not provide an independent manual crop editor for every image.
- DPI is used to convert physical dimensions into pixel dimensions. The current export flow does **not** embed DPI metadata in the exported file.
- Export canvases are capped at 24 megapixels per image to reduce memory pressure. Very large source images may still require substantial memory to decode, especially on mobile devices.
- PNG is lossless; the browser does not apply the lossy quality setting to PNG output.
- ZIP creation depends on loading JSZip from cdnjs when needed.
- Rotation is applied during export; the crop preview does not provide a fully rotated live canvas.

## 🗺️ Project roadmap

Planned improvements may include:

- [x] Output canvas safety limit and clearer export errors (24 MP per image)
- [ ] Improved rotation-aware crop preview
- [ ] DPI metadata support in exported files
- [x] Complete light and dark theme styling with saved preference
- [x] Automated repository smoke checks (HTML structure, JavaScript syntax, IDs, labels, and key safety features)
- [x] Keyboard-accessible crop frame movement and associated form labels
- [ ] Additional editing tools, guided by user feedback

Roadmap items are intentions, not promises or completed features.

## 🤝 Contributing

Community feedback and practical contributions are welcome.

- Read the [Contributing Guide](CONTRIBUTING.md).
- Use the [Bug Report](https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new?template=bug_report.yml) form for reproducible problems.
- Use the [Feature Request](https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new?template=feature_request.yml) form for ideas.
- Please keep reports respectful and never attach private or sensitive images.

## 🛡️ Security

Please read [SECURITY.md](SECURITY.md) before reporting a potential vulnerability. Do not publish sensitive vulnerability details in public issues.

## 📄 License

No license has been specified for this repository yet. Until a license is added by the maintainer, do not assume that the code is available for reuse, redistribution, or modification under an open-source license.

## 👨‍💻 Maintainer

Created and maintained by **[SupTo](https://github.com/mhsupto7860)**.

- **Live application:** https://mhsupto7860.github.io/ImageKit-BY-SupTo/
- **Source repository:** https://github.com/mhsupto7860/ImageKit-BY-SupTo

---

<div align="center">

**If ImageKit Pro is useful, consider giving the repository a ⭐**

Made with care by SupTo.

</div>
