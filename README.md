# rukshan-perera.com

Personal site, built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages by
GitHub Actions on every push to `master`.

## Everyday edits: change a YAML file

| To change…                                  | Edit                        |
| ------------------------------------------- | --------------------------- |
| Name, tagline, about text, location, email  | `src/_data/site.yml`        |
| Portfolio projects and filter buttons       | `src/_data/portfolio.yml`   |
| Blog cards                                  | `src/_data/blog.yml`        |
| Social links (contact section and footer)   | `src/_data/social.yml`      |
| Section order and nav menu                  | `src/_data/sections.yml`    |

Adding a project or post means copying an existing entry in the list and changing its fields.
Put new images in `static/img/`.

## Project layout

```
src/
  _data/            content (YAML)
  _includes/
    base.njk        page shell: <head>, CSS, scripts
    header.njk      nav bar (generated from sections.yml)
    footer.njk
    social-links.njk
    sections/       one template per page section
  index.njk         assembles the sections listed in sections.yml
static/             theme CSS/JS, plugins, images (copied as-is)
games/              standalone mini games (copied as-is)
public/             files served from the site root: favicons, manifest, CNAME
```

To add a new section, create `src/_includes/sections/<name>.njk` (use `section.id` as its id)
and add an entry to `sections.yml`.

## Run locally

```sh
npm install
npm start        # http://localhost:8080, reloads on save
npm run build    # outputs to _site/
```
