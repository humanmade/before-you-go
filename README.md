# Before You Go

Editorial tool to show offers or recirculation prompts as a reader exits the site.

You create a Before You Go page and choose which Altis Analytics audience sees it. When a reader in that audience presses the browser's back button, they land on that page instead of the previous site.

## Requirements

- WordPress 6.6 or later.
- [Altis Analytics](https://github.com/humanmade/aws-analytics) with at least one audience.

## Install

The plugin isn't on Packagist. To install a built copy, add the repository to your site's Composer config and require the `release` branch, which holds the compiled scripts:

```sh
composer config repositories.before-you-go vcs https://github.com/humanmade/before-you-go
composer require humanmade/before-you-go:dev-release
```

Then activate **Before You Go** in **Plugins**.

## Create a Before You Go page

1. In the dashboard, go to **Before You Go > Add New Before You Go page**.
2. Write the page content.
3. In the **Target Audience** panel of the document settings, choose the audience that sees the page.
4. Publish the page.

When a reader matches more than one audience, they get the first matching page. A reader gets a Before You Go page at most once per browser session.

## Change when the page shows

By default, the page shows to readers whose audience matches. To use your own rule, set `window.BYG.trigger` to a function before the page finishes loading. The function receives the `window.BYG` object, including `urls`, the list of Before You Go pages and their audiences. A custom trigger replaces the default behaviour completely, so it must also show the page itself.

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
