# Changelog

## 0.8.3 - 2026-12-30

### Added

- エディターが作品の拡張の版を更新するときに照合する `dist/extension-package.json` を配布物に追加。その照合に使う `dist/extension-manifest.json` も配布物に追加。API と実行時の動作は変わらない。切り戻しは `@kubohiroya/turbowarp-extended-notification@0.8.2` に固定。

## 0.4.0 - 2026-10-27

### Changed

- 共通エディター0.4.0とビルドプラグイン0.9.0へ追従し、配布物を再生成しました。
- 既存の通知・キー入力APIとタイムアウト動作を維持します。

## 0.3.0 - 2026-10-26

### Changed

- 共通エディター0.3.4とビルドプラグイン0.8.0へ追従し、配布物を再生成しました。
- 既存の通知・キー入力APIとタイムアウト動作を維持します。

## 0.1.1 - 2026-07-29

### Fixed

- Include the prebuilt `dist/extended-notification.js` bundle in the npm package.
- Update the ESLint toolchain to use a patched `brace-expansion` dependency.
- Make the generated README check independent of unrelated uncommitted changes.

### Changed

- Define npm package metadata and an explicit published-file allowlist.
- Add a lockfile and use reproducible installs in CI and release validation.

## 0.1.0 - 2026-07-11

- Initial npm release.
