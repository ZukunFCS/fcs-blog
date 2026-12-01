# FCS Blog

[Read the blog](https://blog.zukun-lab.dev) · [Open Pages CMS](https://app.pagescms.org)

## Publish an article

1. Sign in to Pages CMS. Ask a project manager for an email invitation if you need access.
2. Open `zukunfcs/fcs-blog` on `main`, select **Posts**, and create an entry.
3. Enter the title, publication date, summary, and article. Use the rich-text editor to review formatting and insert images from the media library.
4. Save with **Draft** on while the article is in progress. Turn **Draft** off and save to publish. Check the repository’s **Actions** tab for deployment status, then open the blog.

Drafts are hidden from the site. Markdown files are visible in the public repository, and uploads can also be served directly from the site. Keep private material in a separate document until it is ready to share.

## Run locally

Use Node 24. Run `npm ci` and `npm run dev`. For a production preview, run `npm run build` followed by `npm run preview`. Posts live in `src/content/posts`. To preview a draft locally, temporarily set `draft: false` in the local copy and restore it before committing.
