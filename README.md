# GDG on Campus RVCE — "Sketch → Ship"

Entry for **Interface Unlocked**, the GDG RVCE UI design challenge. It covers the three pages the brief asks for: **Home**, **Events** (a list with search and filters, plus an event detail page) and **Team**. Every page works on phones, tablets and desktops, in light and dark themes.

> Community-run. Not an official Google product. All people, contact details and upcoming events are sample content.

## Design note

**Concept: Sketch → Ship.** Every project at GDG starts as a rough idea and ends as something you ship. The site tells that story:

- **Intro:**  two code brackets are sketched in pencil, coloured in with crayon, then "digitised". They speed up as they move towards each other and lock together, handing over to the official GDG logo. Then **GDG**, **RVCE** and the tagline appear. It plays once per session, has a skip button (or press Esc), and is turned off for anyone who prefers reduced motion.
- **Themes:** the light theme is a graph-paper sketchbook and the dark theme is a night blueprint. Both use the same tokens.
- **Sketch → digital interactions:** past event tickets start as dashed pencil sketches and fill in with colour when you hover them. Team avatars start as pencil outlines and colour in when you hover or tab to them.
- **Page tops:** each page opens with a live terminal prompt (`$ ls --upcoming --past`), a big title with a hand-drawn underline, and a scrolling ticker.
- **Page transitions:** two bracket-shaped panels close over the screen, show the next page's icon and name, then open again.
- **Mascot:** Garuda, RVCE's mascot, closes every page in a different pose. On Home he holds out the bracket badge as an invitation. On Events he waves a ticket, on an event page he presents from a laptop, and on Team he waves hello.

**Colour.** Built only from Google's four colours. Coloured fills always use dark ink text, which passes WCAG AA. Coloured text uses deeper shades on paper and lighter shades on the blueprint background. Each page has its own accent: Home is blue, Events red, Team green and event details yellow.

**Type.** Bricolage Grotesque for headings and body text, Caveat for handwritten notes, JetBrains Mono for the code details.

**How it follows the GDG brand guidelines**
- It uses the official GDG logo file supplied by the organisers (`public/brand/gdg-logo.png`, background removed only) through one component, `src/components/site/GdgLogo.tsx`. The logo is never redrawn or recoloured.
- The chapter's official name is used throughout, along with its own tagline.
- There are no other companies' logos. Social links use neutral icons.
- There is no analytics, RSVP counter, attendee list, comments or chat.
- All fonts, icons and the mascot are credited in the footer.

**Accessibility.** Visible focus rings, a skip-to-content link, labelled controls, alt text on every mascot pose, and support for reduced motion.

## Tech

TanStack Start (React 19, Vite), Tailwind CSS v4, Lucide icons. All data is static mock data in `src/lib/site-data.ts`, and there is no backend.

## Run locally

```bash
bun install      # or npm install
bun run dev      # http://localhost:8080
bun run test     # event filter + routing tests
bun run build
```

## Credits

- Fonts: Bricolage Grotesque, Caveat, JetBrains Mono (Google Fonts, SIL OFL)
- Icons: Lucide (ISC)
- Garuda mascot: © RV College of Engineering; new poses were adapted from the official mascot artwork
- Chapter description and past event titles come from the public GDG RVCE chapter page
