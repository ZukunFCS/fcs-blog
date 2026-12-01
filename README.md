# FCS Blog

[Live site](https://blog.zukun-lab.dev) · [Pages CMS editor](https://app.pagescms.org/github/ZukunFCS/fcs-blog/main/collection/posts) · [Deployments](https://github.com/ZukunFCS/fcs-blog/actions/workflows/deploy.yml)

FCS Blog is an Astro site hosted on GitHub Pages. Articles are Markdown files in this repository. Pages CMS provides a browser editor and saves changes to `main`. GitHub Actions rebuilds and deploys the site after each push.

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
| Cloudflare | Ensure the maintainer can reach the administrator responsible for DNS in the `zukun-lab.dev` zone. DNS changes are independent of publishing articles. |

The repository’s Pages source is **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` deploys `main` to the `github-pages` environment. Keep `main` allowed in that environment’s deployment branch rules. [Pages settings](https://github.com/ZukunFCS/fcs-blog/settings/pages) · [Deployment environment](https://github.com/ZukunFCS/fcs-blog/settings/environments)

Cloudflare has a **DNS-only** CNAME from `blog.zukun-lab.dev` to `zukunfcs.github.io`. Keep GitHub’s ownership verification TXT record in Cloudflare. The site’s custom domain and **Enforce HTTPS** setting are managed in GitHub Pages. GitHub issues the certificate. [GitHub custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

### Troubleshoot a missing update

1. Check that the CMS save reached `main` and that the post’s `draft` field is `false`.
2. Open the [deployment workflow](https://github.com/ZukunFCS/fcs-blog/actions/workflows/deploy.yml) and inspect the failed build or deploy job. After fixing the issue, push the fix or use **Run workflow** on `main`.
3. If the deploy succeeded but the domain fails, check the custom domain and certificate status in [Pages settings](https://github.com/ZukunFCS/fcs-blog/settings/pages). Compare the Cloudflare DNS record with this command.

```sh
dig +short blog.zukun-lab.dev CNAME
```

The expected answer is `zukunfcs.github.io.`.
