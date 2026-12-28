# Contributing to ImageKit Pro

Thank you for considering a contribution. Bug reports, accessibility feedback, documentation improvements, and focused code changes are welcome.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating.

## Project principles

Contributions should preserve the project's core approach:

- Keep the application lightweight and compatible with static hosting on GitHub Pages.
- Prefer browser-native APIs and avoid unnecessary dependencies.
- Preserve local-first image processing and clear privacy expectations.
- Do not introduce paid services, mandatory accounts, analytics, or a backend without prior maintainer discussion.
- Document user-visible behavior and known limitations accurately.

## Before opening an issue

- Search existing issues to avoid duplicates.
- Use the Bug Report form for reproducible defects.
- Use the Feature Request form for proposed capabilities.
- Use the Question / Support form for usage questions and accessibility barriers.
- Never attach private, confidential, or sensitive images.

## Development setup

ImageKit Pro is a static HTML/CSS/JavaScript project. There is no package installation or build step.

1. Fork the repository.
2. Clone your fork.
3. Open `index.html` in a current browser.
4. Make a focused change.
5. Run the repository checks with Node.js 24 or a compatible recent Node.js release:

```bash
node scripts/repository-smoke-check.mjs
```

For broader manual verification, follow [Quality Assurance](docs/QUALITY_ASSURANCE.md).

## Pull request expectations

- Create a descriptive branch and keep the pull request focused.
- Explain the problem, solution, and user-visible impact.
- Preserve existing working features and avoid unrelated refactoring.
- Test single-image and batch workflows when affected.
- Check mobile and desktop layouts when relevant.
- Check the browser console for errors.
- Update README or documentation when behavior, limitations, or setup changes.
- Complete the pull request checklist and link related issues.

The automated workflow checks basic HTML structure, inline JavaScript syntax, key repository conventions, and selected accessibility and safety safeguards. It is not a replacement for real browser testing.

## Commit messages

Use short, descriptive commit messages in the imperative where practical, for example:

- `Fix duplicate names in batch ZIP exports`
- `Document local image processing behavior`
- `Improve keyboard access to crop controls`

## Review and merge

All contributions are subject to maintainer review. Please be respectful during review discussions and update your branch when changes are requested.

Thanks for helping improve ImageKit Pro.
