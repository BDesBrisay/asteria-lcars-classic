# Release Asteria

Update the version in package.json and package-lock.json for each release. Keep the [npm install command](README.md#install) unpinned in the README, Storybook and showcase. Run the checks with the development versions pinned in both lockfiles.

```sh
npm ci
npm ci --prefix qa
(cd qa && npx playwright install chromium)
npm test
```

The showcase build writes the npm archive to `public/downloads/`. Inspect the contents, then publish that exact file from an authenticated npm session.

```sh
archive="public/downloads/asteria-lcars-classic-$(node -p "require('./package.json').version").tgz"
npm publish "$archive" --access public --dry-run
npm publish "$archive" --access public
```

Attach the same tarball to the matching GitHub release. Verify that `npm install asteria-lcars-classic` in a fresh project resolves to the published version on [npm](https://www.npmjs.com/package/asteria-lcars-classic). Compare its SHA-512 integrity to `npm view asteria-lcars-classic@VERSION dist.integrity`. GitHub Pages serves the demo and generated shadcn registry after the main-branch workflow passes.
