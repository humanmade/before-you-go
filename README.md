# Before You Go

Before You Go shows readers an offer or a recirculation page when they leave your site with the browser's back button. You create a Before You Go page and choose which Altis Analytics audience sees it. When a reader in that audience presses back, they land on that page instead of the previous site.

## Requirements

- WordPress 6.6 or later.
- [Altis Analytics](https://github.com/humanmade/aws-analytics) with at least one audience.
- [Asset Loader](https://github.com/humanmade/asset-loader), active on the site. Composer installs it with the plugin.
- Composer, to install the plugin's PHP dependencies.

## Install

The plugin isn't on Packagist. To install a built copy, add the repository to your site's Composer config and require the `release` branch, which holds the compiled scripts:

```sh
composer config repositories.before-you-go vcs https://github.com/humanmade/before-you-go
composer require humanmade/before-you-go:dev-release
```

Then activate **Before You Go** in **Plugins**.

## Build from source

To work on the plugin, clone it and build the scripts:

```sh
nvm use
npm ci
npm run build
composer install
```

`npm run build` writes the scripts to `build/`. The plugin needs these files to work.

To rebuild the scripts while you edit, run `npm start`.

## Create a Before You Go page

1. In the dashboard, go to **Before You Go > Add New Before You Go page**.
2. Write the page content.
3. In the **Target Audience** panel of the document settings, choose the audience that sees the page.
4. Publish the page.

When a reader matches more than one audience, they get the first matching page. A reader gets a Before You Go page at most once per browser session.

## Change when the page shows

By default, the page shows to readers whose audience matches. To use your own rule, set `window.BYG.trigger` to a function before the page finishes loading. The function receives the `window.BYG` object, including `urls`, the list of Before You Go pages and their audiences. A custom trigger replaces the default behaviour completely, so it must also show the page itself.

## Develop

| Task | Command |
| --- | --- |
| Lint JavaScript | `npm run eslint` |
| Lint PHP | `npm run phpcs` |
| Run tests | `npm test` |

Pushes to `main` and `develop` build the plugin into the `release` and `release-develop` branches.

To prepare a release, run `npm run bump:patch`, `npm run bump:minor` or `npm run bump:major`. The script updates the version number in `package.json` and `plugin.php` and commits it.
