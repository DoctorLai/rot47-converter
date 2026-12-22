# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Google Analytics via the shared `https://doctorlai.github.io/ga.js` Google
  tag.
- Google AdSense on production builds, configurable with the
  `VITE_ADSENSE_ENABLED` and `VITE_ADSENSE_CLIENT` environment variables.
- The text in the text box is remembered across visits.
- A **Privacy Policy** link in the footer, translated into all 25 languages.
- A canonical URL and `sitemap.xml`.
- Every translated title and description in the built HTML source, for crawlers
  and visitors without JavaScript.
- A [tutorial](https://doctorlai.github.io/rot47-converter/docs/), linked from
  the app in all 25 languages.

### Changed

- `localStorage` keys are now namespaced with a `rot47:` prefix.
- The privacy policy now covers Google Analytics, AdSense, and the saved text.
- The page description and keywords now describe the tool instead of its
  framework.

### Fixed

- The app no longer turns into a blank page when browser storage is full or
  blocked.
- Text keeps its punctuation in the right place when the interface is in Arabic,
  Persian, or Hebrew.
- Browsers set to Chinese for Hong Kong or Macau, or to `zh-Hant`, now get
  Traditional Chinese instead of Simplified Chinese.
- Dark mode no longer has a white border around the page.
- `Shift` + `Tab` now moves focus out of the text box instead of inserting
  spaces, which had trapped keyboard users.
- The documented Node.js requirement (`engines`, README, CONTRIBUTING) now
  matches the toolchain: `^22.22.2 || ^24.15.0 || >=26` instead of `>= 18`.

## [1.1.0] - 2026-07-13

### Added

- Internationalization (i18n) supporting 25 languages, including Simplified
  Chinese (`zh-CN`) and Traditional Chinese (`zh-TW`), with a language selector
  that persists the choice and auto-detects the browser language.
- Right-to-left (RTL) layout support for Arabic, Persian, and Hebrew.
- Copy-to-clipboard button with visual feedback.
- Live character count under the text area.
- Version (build date + commit) shown in the footer on the deployed site.
- `Ctrl`/`Cmd` + `Enter` keyboard shortcut to apply ROT47.
- ESLint (flat config) plus `npm run lint` and an all-in-one `npm run check`.
- GitHub Actions workflows: GitHub Pages deployment and a dynamic
  JavaScript-percentage badge.
- Community health files: `SECURITY.md`, `CONTRIBUTING.md`, `SUPPORT.md`,
  `PRIVACY.md`, `CODE_OF_CONDUCT.md`, a pull request template, Dependabot
  configuration, `.gitattributes`, and `.nvmrc`.
- Additional status badges in the README.

### Changed

- Links are now rendered in yellow in dark mode for better contrast.
- Raised test-coverage thresholds to 80% across the board.
- CI now runs on Node 20 and includes a lint step.

### Fixed

- Corrected the package name to `rot47-converter` and fixed the `homepage`.
- Removed a broken Vitest `setupFiles` path from `vite.config.js`.

### Removed

- Unused dependencies: `js-yaml`, `crypto`, `crypto-browserify`, `jest`,
  `babel-jest`, `@babel/core`, `@babel/preset-env`, `@babel/preset-react`, and
  the associated `babel.config.js`.

## [1.0.0]

### Added

- Initial ROT47 encoder/decoder with a single text area and convert button.
- Dark/light mode toggle with persistence.
- Tab-key support that inserts spaces in the text area.

[Unreleased]: https://github.com/DoctorLai/rot47-converter/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/DoctorLai/rot47-converter/releases/tag/v1.1.0
[1.0.0]: https://github.com/DoctorLai/rot47-converter/releases/tag/v1.0.0
