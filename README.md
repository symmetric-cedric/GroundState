# Ground State

Deriving chemistry from first principles. A static site built with [Astro](https://astro.build),
with maths rendered by KaTeX and search by Pagefind. It costs nothing to host on Cloudflare.

## Run it on your computer

You need Node.js 22.23 or newer.

```bash
npm install        # once
npm run dev        # live preview at http://localhost:4321, updates as you edit
npm run build      # build the real site into dist/ (also builds search)
npm run preview    # look at the built site, search included
```

## Add a note

Every note is one Markdown file in `src/content/notes/`. The file name is the note's id and its
address: `rotation.md` becomes `/notes/rotation/`.

```markdown
---
title: Rotation
level: 2            # 1 S₀ linear algebra · 2 S₁ QM · 3 T₁ MO theory · 4 Sₙ phys & inorganic · 5 continuum
order: 4            # position within its level
prerequisites:      # ids of the notes a reader should know first (file names without .md)
  - particle-in-a-box
  - harmonic-oscillator
---

Text in Markdown. Inline maths $E = \hbar\omega$, display maths:

$$
\hat{H}\psi = E\psi
$$

> [!result]
> A highlighted result box. Also [!note], [!assumption] and [!warning].
```

**Vibrational levels (v):** inside each electronic level, notes sit on a ladder v = 0, 1, 2…
You don't number them. A note's v is worked out from `prerequisites`: v = 0 if nothing on its own level
comes before it, otherwise one more than the highest v it builds on there. Notes on the same level
that don't depend on each other share a v. To force a value, add `v: 2` to the frontmatter.

Everything else is worked out for you: the "Leads to" list, previous and next, the level gauge,
the map, the home page and search. If a prerequisite id has a typo, the build stops and tells you
which file and which id, so a broken link never goes live.

**Images:** put them in `public/images/notes/<note-id>/` and write
`![Caption](/images/notes/<note-id>/picture.png)`. To set the size, end the caption with `|` and a
width: `![Caption|300](...)` for 300 pixels, or `![Caption|60%](...)` for 60% of the text column.
GIFs work the same way.

**Collapsed derivations:** wrap any part of a note like this (keep the empty lines):

```markdown
<details>
<summary>Solving the characteristic equation</summary>

Markdown and $$maths$$ as usual…

</details>
```

It becomes a "Derivation" card with a Show button. Clicking it slides the derivation open, and the electron in the card's
icon jumps up a level. Cards can sit inside each other.

**Sandwich derivations (result always visible):** add a line with just `---` inside the card, with an
empty line above and below it. The steps above the line collapse; whatever is below it stays on show
under the title, labelled "Result", and the button reads "Show steps".

```markdown
<details>
<summary>Normalising the sine basis</summary>

step 1…

step 2…

---

$$
\boxed{\braket{\sin(\omega x)|\sin(\omega x)}=T}
$$

</details>
```

A note file with nothing below its frontmatter counts as "not written yet": it appears dashed on the
map and home page but gets no page. The empty notes in `src/content/notes/` are placeholders from the
design; rename, delete or fill them in to match your real curriculum.

## Convert a page from the old Wiki.js site

```bash
pip install beautifulsoup4
python3 tools/convert_wikijs.py path/to/Saved-Page.html note-id --level 2 --order 4
```

It writes `src/content/notes/note-id.md` with the LaTeX recovered from the rendered equations, and
lists the images to copy across. Then fill in `prerequisites`.

## Add a topic ("Spectral lines")

One Markdown file per topic in `src/content/topics/`, with `title`, `teaser`, `drawsOn` (note ids)
and optionally `draft: true` to hide it from the live site. See `microwave-heating.md`.

## Change site details

`src/data/site.ts`: your name, ORCID, bio, photo, email and GitHub link.
`src/data/levels.ts`: level names, colours and blurbs.

## Publish on Cloudflare (free)

1. Put this folder in a new GitHub repository.
2. In Cloudflare: **Workers & Pages → Create application → Import a repository**, and pick it.
3. Build command `npm run build`, deploy command `npx wrangler deploy` (it reads `wrangler.jsonc`,
   which points Cloudflare at the built `dist` folder), path `/`.
4. Add a build variable `NODE_VERSION` = `22.23.4`, then **Deploy**. Every push to GitHub republishes the site.

Keep `katex` at the same version `rehype-katex` uses (0.16.x), or boxed equations and roots
draw wrongly.
