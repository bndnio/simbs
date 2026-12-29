# SIMBS website

[![Netlify Status](https://api.netlify.com/api/v1/badges/c52d7f93-80d5-44c5-ad4f-3bbb2ea02def/deploy-status)](https://app.netlify.com/sites/simbs/deploys)

This application is built with [Next.js](https://nextjs.org/) 16 (App Router) and [React](https://react.dev/) 19 in TypeScript, backed by a [Prismic](https://prismic.io) CMS, and hosted on [Netlify](https://www.netlify.com/).

## Requirements

- [Node.js](https://nodejs.org/) 24 (LTS). The major version is set in [`.nvmrc`](.nvmrc), so `nvm use` or `fnm use` picks it up, and Netlify uses it too.
- npm, which ships with Node.js. The lockfile is `package-lock.json`.

## Launch this project in your local environment

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Content is fetched from the `simbs` Prismic repository. The repository's API is public, so no token is needed. If it is ever made private, set a `PRISMIC_ACCESS_TOKEN` environment variable with a Prismic access token.

## Building for production

```bash
npm run build
npm start  # serves the production build on http://localhost:3000
```

Pages are prerendered at build time and cached until the next deploy, so publishing in Prismic shows up once Netlify rebuilds the site. Netlify detects Next.js and deploys it with its Next.js runtime, which also runs the preview routes ([`netlify.toml`](netlify.toml)).

## Linting, formatting and types

```bash
npm run lint       # ESLint + Prettier check
npm run typecheck  # TypeScript
npm test           # both, as CI runs them
npm run format     # fix formatting and auto-fixable lint issues
```

## Project layout

- [`src/app`](src/app): routes. Pages built from the `page` type are served by [`src/app/[uid]`](src/app/[uid]/page.tsx); posts by [`src/app/news/[uid]`](src/app/news/[uid]/page.tsx).
- [`src/slices`](src/slices): one folder per Prismic slice, with its model (`model.json`) and component (`index.tsx`). The CLI generates [`src/slices/index.ts`](src/slices/index.ts).
- [`src/lib/content.ts`](src/lib/content.ts): Prismic queries.
- [`src/stylesheets`](src/stylesheets): Sass, built on [Spectre.css](https://picturepan2.github.io/spectre/).
- Redirects (including the `/join` and `/donate` shortcuts) are in [`next.config.ts`](next.config.ts).

## Prismic

### Pages and slices

Most pages are documents of the `page` type, built from shared slices, so a new page needs no code: create a `page` in Prismic and its UID becomes its URL. Some addresses are taken, such as `join` and `preview`: a page with one of those UIDs is left out, with a warning in the build log ([`src/lib/reservedUids.ts`](src/lib/reservedUids.ts)). Posts use the same slices. The Post List slice shows the latest posts or all of them, optionally with the category filter.

### Moving the old pages

The About, Advocacy, Events, Membership, Trails and News pages used to be a content type each. Once the content models are pushed, the old Gatsby site can no longer read them, so do this only when the Next.js site has been live for a while. Then, in one sitting:

1. Push the models with `npx prismic push`.
2. Run `npm run migrate:pages` and check what it would create. It stops if a page has a slice that would be lost.
3. Run it once more with `-- --write` and a `PRISMIC_WRITE_TOKEN`. Don't repeat it: it can't see pages that aren't published yet, so it would create them twice.
4. Review the migration release in Prismic and publish it.
5. Point links at the new pages, including the Trails card on the home page, then archive the old documents so nobody edits the wrong one.

### Content models

Content models live in [`customtypes`](customtypes) and [`src/slices`](src/slices), and are synced with the [Prismic CLI](https://prismic.io/docs/cli). Log in with `npx prismic login`, then:

```bash
npx prismic pull     # update local models from Prismic
npx prismic status   # see what differs before a push
npx prismic push     # send local model changes to Prismic
npx prismic gen types
```

The CLI rewrites [`prismic.config.json`](prismic.config.json) and keeps only the routes of page types there, so routes for the other types are in [`src/prismicio.ts`](src/prismicio.ts). Regenerate the TypeScript types ([`prismicio-types.d.ts`](prismicio-types.d.ts)) whenever a model changes.

### Previews

Prismic's preview settings point to the site's domain with `/preview` as the route. That route turns on Next.js [Draft Mode](https://nextjs.org/docs/app/guides/draft-mode) and redirects to the previewed page, which then renders draft content. The Prismic toolbar's "exit preview" calls `/api/exit-preview`. Unpublished posts and pages can be previewed too.

## Dependency install scripts

The `allowScripts` field in `package.json` records which dependencies' install scripts have been reviewed and approved (`true`) or denied (`false`). If `npm install` warns about unreviewed install scripts after adding or upgrading a package, list them with `npm approve-scripts --allow-scripts-pending`, then use `npm approve-scripts <pkg>` or `npm deny-scripts <pkg>`.

## (Inherited) License

This software is licensed under the Apache 2 license, quoted below.

Copyright 2019 Prismic (http://prismic.io).

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this project except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0.

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
