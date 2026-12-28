# Accessibility

ImageKit Pro aims to be usable across modern desktop and mobile browsers. Accessibility is an ongoing improvement area; this document describes current measures and known gaps rather than claiming formal conformance.

## Current measures

- Form labels are associated with their controls.
- The crop frame can receive keyboard focus and can be moved with the arrow keys. Hold **Shift** for a larger movement.
- Processing status regions announce updates using polite live regions.
- The interface includes responsive layouts for narrower screens.
- The application uses native HTML controls where practical.

## Known limitations

- The project has not undergone a formal WCAG conformance audit.
- Screen-reader behavior, high-contrast modes, browser zoom, and all keyboard workflows have not been fully tested across assistive technologies.
- The crop frame's corner-resize handles are primarily pointer-operated.
- Color and layout may vary with browser and operating-system settings.

## Reporting an accessibility barrier

Please open a [Question / Support issue](https://github.com/mhsupto7860/ImageKit-BY-SupTo/issues/new?template=question.yml) and choose an informative title. Include the browser, operating system, assistive technology (if applicable), the steps that caused the barrier, and what you expected to happen.

Please do not include personal medical information or other sensitive details.
