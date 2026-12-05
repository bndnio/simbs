# SIMBS website

[![Netlify Status](https://api.netlify.com/api/v1/badges/c52d7f93-80d5-44c5-ad4f-3bbb2ea02def/deploy-status)](https://app.netlify.com/sites/simbs/deploys)

This application is built using [Gatsby](https://www.gatsbyjs.com/) 5 and [React](https://react.dev/) 18, backed by a [Prismic](https://prismic.io) CMS, and hosted on [Netlify](https://www.netlify.com/).

## Requirements

- [Node.js](https://nodejs.org/) 24 (LTS). The major version is set in [`.nvmrc`](.nvmrc), so `nvm use` or `fnm use` picks it up, and Netlify uses it too.
- npm, which ships with Node.js. The lockfile is `package-lock.json`.

## Launch this project in your local environment

Run the following commands:

```bash
npm install
npm start
```

Then you can access it at [http://localhost:8000](http://localhost:8000). The GraphQL explorer is at [http://localhost:8000/\_\_\_graphql](http://localhost:8000/___graphql).

Content is fetched from the `simbs` Prismic repository at build time. The repository's API is public, so no token is needed. If it is ever made private, set an `API_KEY` environment variable with a Prismic access token.

## Building for production

Run the following command to compile the project:

```bash
npm run build
```

Then deploy the `public` folder to a static hosting service. To test the production build locally, use `npm run serve`. Run `npm run clean` if you see stale data or caching issues.

## Linting and formatting

```bash
npm run lint    # ESLint + Prettier check (also runs in CI)
npm run format  # Fix formatting and auto-fixable lint issues
```

## Prismic

### Content models

The site uses the [`gatsby-source-prismic`](https://github.com/prismicio/prismic-gatsby/tree/main/docs) plugin, which needs a JSON model for each Custom Type. The models live in [`src/schemas`](src/schemas) and are registered in [`src/schemas/index.js`](src/schemas/index.js).

When you change a Custom Type in Prismic, copy its JSON from the Custom Type editor (the "JSON editor" tab) into the matching file in `src/schemas`. For a new Custom Type, also add it to `src/schemas/index.js`. Documents of types without a model are skipped, and the build prints a warning listing them.

### Previews

Previews use [`gatsby-plugin-prismic-previews`](https://github.com/prismicio/prismic-gatsby/blob/main/docs/06-preview-drafts.md). In Prismic, under **Settings → Previews**, the preview should point to the site's domain with `/preview` as the route. Pages opt into previews with `withPrismicPreview` and a `_previewable` field in their query. Unpublished posts are rendered with the template listed in [`src/utils/prismicPreviews.js`](src/utils/prismicPreviews.js).

### A note on Gatsby support

Prismic no longer officially supports Gatsby, and the Gatsby plugins (`gatsby-source-prismic` and `gatsby-plugin-prismic-previews` v6) are no longer maintained. Their documentation lives in the archived [prismicio/prismic-gatsby](https://github.com/prismicio/prismic-gatsby/tree/main/docs) repository. They work with Gatsby 5, but a future move to a framework Prismic supports, such as Next.js, is the long-term path.

## Dependency install scripts

The `allowScripts` field in `package.json` records which dependencies' install scripts have been reviewed and approved (`true`) or denied (`false`). If `npm install` warns about unreviewed install scripts after adding or upgrading a package, list them with `npm approve-scripts --allow-scripts-pending`, then use `npm approve-scripts <pkg>` or `npm deny-scripts <pkg>`. Native modules such as `sharp` and `lmdb` need their scripts to work.

## (Inherited) License

This software is licensed under the Apache 2 license, quoted below.

Copyright 2019 Prismic (http://prismic.io).

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this project except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0.

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
