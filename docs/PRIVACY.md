# Privacy and Data Handling

## Image processing

ImageKit Pro is designed to process selected images locally in the user's browser.

- The editor uses browser file handling, object URLs, image decoding, and the Canvas API.
- Image content is not sent to an ImageKit application server.
- The project does not provide accounts, cloud storage, image sync, or a project-operated upload backend.
- Previews and exported image data remain in the browser unless the user chooses to download or otherwise share the result.

## Optional ZIP dependency

When the user chooses **Download all as ZIP**, the application loads JSZip from cdnjs if it is not already available. This causes the browser to request the library from that third-party CDN. The image files are passed to the ZIP library in the browser; they are not uploaded to cdnjs by the application.

Because the library is loaded from a CDN on demand, ZIP export requires network access when the library is not already loaded. Single-image processing does not use this optional library.

## Local browser storage

The application stores the selected light or dark theme preference in browser local storage. It does not use this storage for image content.

## User responsibilities

- Use a trusted device and browser when selecting personal images.
- Do not attach private or confidential images to public issues or pull requests.
- Browser extensions, device software, network monitoring, and the hosting or CDN providers are outside the application's control.

## Scope of this statement

This document describes the behavior of the repository's current application code. Re-check the implementation when adding analytics, external scripts, remote APIs, storage, or other network integrations.
