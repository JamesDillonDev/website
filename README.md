# [jamesdillon.uk](https://jamesdillon.uk)

> [!IMPORTANT]
> ## [www.jamesdillon.uk](https://jamesdillon.uk/)
> > [home](https://jamesdillon.uk/) | [work](https://jamesdillon.uk/work) | [about](https://jamesdillon.uk/about) | [coursework](https://jamesdillon.uk/coursework) | [self hosted](https://jamesdillon.uk/selfhosted) | [contact](https://jamesdillon.uk/contact) | [LinkedIn](https://www.linkedin.com/in/jamesdillondev/)

---

[![Contributions Graph](./profile-3d-contrib/profile-night-rainbow.svg)](https://github.com/JamesDillonDev)

![View Counter](https://komarev.com/ghpvc/?username=JamesDillonDev&style=flat-square&base=420&label=views)
<!-- ALTERNATE: "![View Counter](https://komarev.com/ghpvc/?username=JamesDillonDev&style=for-the-badge&base=420&label=views)" -->

Source for my personal portfolio site, built with SvelteKit and self-hosted via a custom Docker image that my server automatically pulls and updates on every push to `master`.

## Search visibility and promotion

Page titles, descriptions and canonical URLs are managed in `src/lib/seo.js` and rendered on the server by `src/lib/components/Seo.svelte`. Add each new public page to `pageMetadata` so it receives metadata and appears in `/sitemap.xml`. Error pages use `noindex`. The sitemap lists canonical HTTPS URLs without tracking parameters; it deliberately omits guessed modification dates.

Project pages:

- [OpenHighways](https://jamesdillon.uk/projects/openhighways): UK traffic camera map and vehicle counting.
- [MeshCore](https://jamesdillon.uk/projects/meshcore): personal repeater, messaging node and hardware.
- [Home Assistant](https://jamesdillon.uk/projects/home-assistant): Docker-based smart home and automation.
- [Jellyfin](https://jamesdillon.uk/projects/jellyfin): self-hosted family media library.
- [This Website](https://jamesdillon.uk/projects/portfolio): SvelteKit, Docker and the portfolio design.

After deploying:

1. Confirm `/sitemap.xml` returns XML and `/robots.txt` links to it. Check the homepage and project pages return HTTP 200.
2. Configure the reverse proxy and certificate for `www.jamesdillon.uk`, then redirect HTTP and HTTPS requests on that hostname to `https://jamesdillon.uk`, preserving the path. A redirect on HTTPS still requires a valid certificate for `www`.
3. Add or open the domain in [Google Search Console](https://search.google.com/search-console). Complete Google's ownership verification if needed, submit `https://jamesdillon.uk/sitemap.xml`, and use URL Inspection to request indexing of the homepage and project pages. Ownership verification requires the domain owner's account; do not add a guessed verification token.
4. Submit the same sitemap in [Bing Webmaster Tools](https://www.bing.com/webmasters/).
5. Link the portfolio from the GitHub profile and LinkedIn website/Featured fields. Link each project repository back to its portfolio write-up where appropriate.
6. Share a useful project write-up with a relevant community that allows project posts. Explain what was built and invite specific feedback. Use the project page as the destination so people can discover the rest of the portfolio.

Suggested LinkedIn post, ready to adapt after deployment:

> I've been building software and hardware projects alongside sixth form and my part-time junior software engineering role. My portfolio now includes OpenHighways, a live UK traffic camera map, and my MeshCore repeater and messaging node. I'm interested in engineering and software apprenticeships, and I'd welcome feedback on my projects: https://jamesdillon.uk/

Use Search Console's Performance report to record clicks, impressions, queries and average position before promotion. Review again after 28 days. Start with searches for James Dillon, James Dillon software engineer, James Dillon Hertfordshire, OpenHighways and MeshCore repeater projects; actual query data should guide future writing. Search rankings and indexing are not guaranteed by these changes. See [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [sitemap submission guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.13.1 create --template minimal --types jsdoc --install npm website
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

## Docker deploy for Raspberry Pi

This project is set up to use SvelteKit's official Node adapter so it can run as a containerized Node server.

Install dependencies locally after pulling the latest changes:

```sh
npm install
```

Build and push a Raspberry Pi compatible image with Docker Buildx:

```sh
docker buildx build --platform linux/arm64 -t your-registry/website:latest --push .
```

On the Pi, pull and run it:

```sh
docker pull your-registry/website:latest
docker run -d --name website -p 3000:3000 your-registry/website:latest
```

If you are serving the site behind Nginx, Caddy, or another reverse proxy, point it at port `3000` in the container.
