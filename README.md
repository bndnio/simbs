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

- [`src/app`](src/app): routes. The About, Advocacy, Events, Membership and Trails pages share [`src/components/StandardPage.tsx`](src/components/StandardPage.tsx).
- [`src/slices`](src/slices): one component per Prismic slice, registered in [`src/slices/index.ts`](src/slices/index.ts).
- [`src/lib/content.ts`](src/lib/content.ts): Prismic queries.
- [`src/stylesheets`](src/stylesheets): Sass, built on [Spectre.css](https://picturepan2.github.io/spectre/).
- Redirects (including the `/join` and `/donate` shortcuts) are in [`next.config.ts`](next.config.ts).

## Prismic

### Content models and types

The content models live in [`customtypes`](customtypes), and [`prismic.config.json`](prismic.config.json) maps each type to its URL. TypeScript types for the models are generated into [`prismicio-types.d.ts`](prismicio-types.d.ts) with the [Prismic CLI](https://prismic.io/docs/cli):

```bash
npx prismic gen types
```

Regenerate them whenever a model changes.

### Previews

Prismic's preview settings point to the site's domain with `/preview` as the route. That route turns on Next.js [Draft Mode](https://nextjs.org/docs/app/guides/draft-mode) and redirects to the previewed page, which then renders draft content. The Prismic toolbar's "exit preview" calls `/api/exit-preview`. Unpublished posts can be previewed too.

## Dependency install scripts

The `allowScripts` field in `package.json` records which dependencies' install scripts have been reviewed and approved (`true`) or denied (`false`). If `npm install` warns about unreviewed install scripts after adding or upgrading a package, list them with `npm approve-scripts --allow-scripts-pending`, then use `npm approve-scripts <pkg>` or `npm deny-scripts <pkg>`.

## (Inherited) License

This software is licensed under the Apache 2 license, quoted below.

Copyright 2019 Prismic (http://prismic.io).

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this project except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0.

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
