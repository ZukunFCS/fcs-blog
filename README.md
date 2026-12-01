# FCS Blog

[Live site](https://blog.zukun-lab.dev) · [Pages CMS editor](https://app.pagescms.org/github/ZukunFCS/fcs-blog/main/collection/posts) · [Deployments](https://github.com/ZukunFCS/fcs-blog/actions/workflows/deploy.yml)

FCS Blog is an Astro site built and hosted on GitHub Pages. Cloudflare serves the public hostname over HTTPS. Pages CMS provides a browser editor for the Markdown articles and saves changes to `main`. GitHub Actions rebuilds and deploys the site after each push.

## Run locally

Install Node.js 24 LTS and Git, then run these commands.

```sh
git clone https://github.com/ZukunFCS/fcs-blog.git
cd fcs-blog
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321). Astro reloads the page as you edit. The local build needs no environment variables or service credentials.

To check the production build, stop the dev server with **Ctrl+C**, then run these commands.

```sh
npm run build
npm run preview
```

Open [localhost:4321](http://localhost:4321) again. The production build is written to `dist/`. Commit source changes and the npm lockfile when dependencies change. GitHub Actions builds its own copy of `dist/`.

## Publish with Pages CMS

1. Open [Posts in Pages CMS](https://app.pagescms.org/github/ZukunFCS/fcs-blog/main/collection/posts). If you need access, ask a project manager for an email invitation. Sign in with the invited address.
2. Create a post and fill in its title, publication date, summary, and article. Use the rich-text editor to format the article and insert images from the media library.
3. Leave **Draft** on while the article is in progress. Turn **Draft** off and save when it’s ready to publish. Saving an existing published article updates it through the same process.
4. Check the [deployment run](https://github.com/ZukunFCS/fcs-blog/actions/workflows/deploy.yml), then open the blog to confirm the content appears.

Draft posts stay off the site. Their Markdown files are visible in the public repository, and uploaded images can be accessed on the site. Keep confidential material in a private document until it’s ready to share.

## Edit articles in Git

Posts live in `src/content/posts/`. Use the Markdown filename as the URL slug. For example, `welcome.md` is served at `/posts/welcome/`. Keep published filenames stable so existing links keep working.

```md
---
title: Article title
date: 2026-12-01
summary: A short description for the homepage.
draft: true
---

Write the article here.
```

Store images in `public/uploads/` and reference them in Markdown as `/uploads/example.png`. To preview a draft locally, temporarily set `draft: false` in your working copy and restore it before committing.

## Maintain the site

| Service | What to hand over |
| --- | --- |
| GitHub | Give the incoming maintainer admin access to `ZukunFCS/fcs-blog`. [Repository settings](https://github.com/ZukunFCS/fcs-blog/settings) |
| Pages CMS | The GitHub App installation is scoped to this repository. GitHub users with repository write access can manage the project and invite editors by email. The editor configuration lives in `.pages.yml`. [Manage collaborators](https://pagescms.org/docs/guides/collaborators/) |
| Cloudflare | Hand over access to the `fcs-blog` Worker and to DNS for `blog.zukun-lab.dev`. Publishing articles only requires Pages CMS or GitHub access. |

The repository’s Pages source is **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` deploys `main` to the `github-pages` environment. Keep `main` allowed in that environment’s deployment branch rules. [Pages settings](https://github.com/ZukunFCS/fcs-blog/settings/pages) · [Deployment environment](https://github.com/ZukunFCS/fcs-blog/settings/environments)

Cloudflare has a **proxied** CNAME from `blog.zukun-lab.dev` to `zukunfcs.github.io`. Its edge certificate serves the public hostname. The `fcs-blog` Worker on `blog.zukun-lab.dev/*` redirects HTTP requests to HTTPS and fetches the GitHub Pages deployment from `https://zukunfcs.github.io/fcs-blog/` over HTTPS. Leave the GitHub Pages custom-domain field blank so the origin serves content directly. Keep GitHub’s ownership verification TXT record in Cloudflare.

The Worker source and configuration live in `cloudflare/`. A Cloudflare administrator can deploy Worker changes with the following command from the repository root. Article changes deploy through GitHub Actions.

```sh
npx wrangler deploy --config cloudflare/wrangler.jsonc
```

### Troubleshoot a missing update

1. Check that the CMS save reached `main` and that the post’s `draft` field is `false`.
2. Open the [deployment workflow](https://github.com/ZukunFCS/fcs-blog/actions/workflows/deploy.yml) and inspect the failed build or deploy job. After fixing the issue, push the fix or use **Run workflow** on `main`.
3. If the deploy succeeded but the domain fails, check the proxied DNS record, edge certificate, and Worker route in Cloudflare. Use these commands to check the redirect and public site.

```sh
curl -I http://blog.zukun-lab.dev/
curl -fsSI https://blog.zukun-lab.dev/
```

The first request should redirect to HTTPS. The second should return `200`.
