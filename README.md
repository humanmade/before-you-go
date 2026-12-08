# Before You Go

Editorial tool to show offers or recirculation prompts as a reader exits the site.

Requires [Altis Analytics](https://github.com/humanmade/aws-analytics).

## Development

Use the Node version in `.nvmrc`.

- `npm ci` installs dependencies.
- `npm start` runs a watching development build.
- `npm run build` creates the production build in `build/`.
- `npm run lint` runs ESLint and PHPCS.

## Release process

Built files are not committed to `main` or `develop`. GitHub Actions builds each push and commits the result to a matching release branch:

Source branch | Built branch
------------- | -----------------
`main`        | `release`
`develop`     | `release-develop`

Projects install the plugin from `release`, or from `release-develop` to test upcoming changes.

To publish a version:

1. Run `npm run bump:patch`, `bump:minor`, or `bump:major` to update the version in `package.json` and `plugin.php`.
2. Merge to `main` and wait for the `Build to "release" branch` workflow to update `release`.
3. Tag the resulting commit on `release`. Tags on `main` or `develop` do not contain built files and cannot be installed.
