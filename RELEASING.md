# Release process

Use the related GitHub Issue as the release log. Record the branch, dependencies,
acceptance criteria, validation results, and rollback instructions before changing
the version.

1. Compare `package.json` with `npm view @kubohiroya/turbowarp-extended-notification version`.
2. Choose the next semantic version and update `package.json`, the lockfile,
   `CHANGELOG.md`, and every version-pinned installation URL.
3. Run `pnpm install`, `pnpm run check`, and `npm publish --dry-run --access public`.
4. Merge the release PR only after review and CI succeed. **Merging publishes**: when
   npm does not have the `package.json` version yet, the release workflow checks the
   merge commit, tags it `vX.Y.Z`, creates the GitHub Release with the JavaScript
   bundle and ZIP archive, and publishes to npm. Other merges publish nothing.
5. Confirm that the release workflow succeeded.
6. Verify the GitHub Release, npm dist-tag and tarball, version-pinned CDN bundle,
   and the public user-guide URL. Add the results to the Issue and close it.

To roll back documentation, revert the release PR and let Pages redeploy. Published
npm versions and tags are immutable: deprecate a defective version if needed and
publish a corrective patch instead of deleting or reusing it. A release artifact can
be replaced only when its bytes do not match the files at the immutable tag.
