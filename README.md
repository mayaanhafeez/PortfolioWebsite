# portfolio v2

The next version of [ayaanhafeez.dev](https://www.ayaanhafeez.dev): a CRT terminal design
after the Terminal Mystery launch site (Rosé Pine on JetBrains Mono, block-letter banner,
falling-text masthead, the game's status bar). Aimed at software internships: backend, AI tooling,
and apps, with systems as an interest.

The portfolio copy and links are static HTML in `public/`. JavaScript animates the
masthead and enhances section navigation and the optional `:` command line. `CONTENT.md` is the fact-checked source for every claim on the page.

```bash
python3 -m http.server 4100 --bind 0.0.0.0 --directory public
```

Open `http://127.0.0.1:4100/` on the computer. On a phone connected to the same
Wi-Fi, use the computer’s Wi-Fi address in place of `127.0.0.1`. On this Mac,
`ipconfig getifaddr en0` prints that address.

## Deploying

v1 (the Neovim Next.js site) is tagged `v1`. The Vercel project is set up as Next.js, so
`vercel.json` switches it to a static site: no install or build step, serve `public/`. It also
redirects `/opengraph-image` (v1's generated preview image) to `public/og.png`, so links shared
under v1 keep a preview. `vercel build` passes locally with it and fails without it.

`/resume.pdf` and `/Ayaan_Hafeez_Resume.pdf` must keep working; past applications link to them.

Plan: push `v2` for a Vercel preview URL, check it, then merge into `main`.
