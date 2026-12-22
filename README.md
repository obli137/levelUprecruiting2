# levelUp — hrlevel-up.com

Static site for levelUp, tech recruiting for the AI era. Plain HTML and CSS, no build step and no dependencies.

## Structure

```
index.html        English home (main version)
es/index.html     Spanish home
img/              3D illustrations (WebP), favicon and touch icon
design/           design system: tokens, brand rules, component guidelines
CLAUDE.md         context for working on the site with Claude Code
```

The EN · ES selector in the header links the two versions. All paths are relative, so the site works at a domain root or in a subfolder.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository go to Settings › Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`.
3. For the custom domain, enter `hrlevel-up.com` under Settings › Pages › Custom domain and point the domain's DNS to GitHub Pages.

## Pending content

Search for `[` in both HTML files to find placeholders that still need real data:

- First shortlist time (`[X days]` / `[X días]`)
- Replacement guarantee terms
- Founder photo (the box labelled "Founder photo" / "Foto del fundador")
- The "Book a hiring call" buttons point to `#book`: replace with your booking link (Calendly, Google Calendar, etc.)
