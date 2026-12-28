# Security Policy

## Supported version

Security fixes are applied to the latest code on the default `main` branch. There are no numbered releases or separate supported release branches at this time.

## Reporting a vulnerability

Please do **not** publish vulnerability details, exploit instructions, private images, or sensitive personal information in a public issue.

1. Check the repository's [Security tab](https://github.com/mhsupto7860/ImageKit-BY-SupTo/security) for GitHub's **Report a vulnerability** option. Use private vulnerability reporting when it is enabled.
2. If private reporting is unavailable, contact the maintainer through the contact options on the [maintainer's GitHub profile](https://github.com/mhsupto7860). Share only the information needed to explain the issue.

When safe to do so, include the affected file or feature, impact, reproduction steps, browser and device details, and a suggested mitigation.

The project is maintained on a best-effort basis. The maintainer will acknowledge and investigate reports as reasonably possible; no fixed response or remediation SLA is offered. Please allow time for investigation and coordinated disclosure before making technical details public.

## Security scope and notes

- The editor is designed to process selected images locally in the browser.
- The project does not operate an image upload backend, account system, or cloud storage service.
- ZIP export loads JSZip from cdnjs on demand.
- The theme preference is stored locally in the browser.
- Browser extensions, the browser itself, the hosting platform, and third-party CDN infrastructure are outside the application's direct control.

Please do not use public issues for security reports.
