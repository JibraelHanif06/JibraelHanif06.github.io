# Jibrael Hanif — Engineering Portfolio

Static portfolio for an Electrical Engineering student at Stony Brook University. It highlights an assembled NFC profile PCB, a code-and-simulation energy-management project, and course projects.

Live site: <https://jibraelhanif06.github.io/>

## Stack and files

- `index.html` — portfolio content, project details, metadata, and links
- `styles.css` — responsive layout, themes, and reduced-motion behavior
- `app.js` — mobile navigation, theme switch, scroll indicator, reveal effects, and copy-email control
- `contact.vcf` — downloadable vCard
- `favicon.svg`, `share-card.svg`, `share-card.png` — site icon and social preview assets
- `.nojekyll` — GitHub Pages root deployment marker

The site uses plain HTML, CSS, and JavaScript; there is no build step or backend. Keep asset paths relative to the repository root.

## Local preview

Open `index.html` in a browser, or run `python -m http.server 8000` from the repository root and visit <http://localhost:8000/>.

## Updating the site

Edit copy and project details in `index.html`. Add only verified project links, status information, photos, and measurements. The IEMS repository is <https://github.com/JibraelHanif06/Smart-EV-Energy-Management-System>; its power values describe simulated demand, not physical power transfer.

The project area uses concise cards plus native `<details>` case-study panels. Keep that structure: a short overview should scan quickly, and deeper technical content should remain optional. New project statuses should distinguish completed, assembled, simulated, course, collaborative, and individual work.

Add real project photos under `assets/projects/<project>/` and reference them with repository-relative paths. Each informative image needs descriptive `alt` text and, when useful, a visible caption. Do not add simulated measurements or placeholder technical images. Decorative illustrations must use `aria-hidden="true"` or be treated as purely CSS/SVG decoration.

Update public contact details in both `index.html` and `contact.vcf`. The NFC profile card is designed to direct visitors to the portfolio; keep the deployed URL stable if it has been written to a tag.

### Project evidence checklist

- Label whether an image shows the physical build, a simulation, or a course exercise.
- Retain the exact chip designation and distinguish design targets from measurements.
- Keep IEMS demand values clearly identified as modeled inputs.
- Do not describe collaborative work as exclusively individual work.
- Before publishing a screenshot or result, confirm that it contains no private or unrelated data.

## NFC URL

The confirmed NFC card chip is an NXP NT3H2211 NTAG I²C Plus 2K. Memory at page 03 should contain an initialized NDEF Capability Container before URL write and readback. A URL record can be programmed and read through an NFC writing app; keep the deployed HTTPS address stable and avoid lock or password operations until the final configuration is intentional.

## Accessibility and deployment

The page includes semantic sections, a skip link, visible keyboard focus, native expandable project notes, responsive layouts, and reduced-motion support. `details` elements work without JavaScript. New links should use descriptive text, external links should open safely with `rel="noopener noreferrer"`, and interactive controls need names and visible focus styles.

Before a change is published:

1. Start a local server and preview desktop and mobile layouts.
2. Test keyboard access through navigation, theme, copy-email, and project panels.
3. Test the page with JavaScript disabled and with reduced motion enabled.
4. Check all relative image and linked-file paths.
5. Run a broken-link check for internal anchors and external repository links.
6. Keep no public sensitive information in source or asset files.

GitHub Pages serves this repository from the `main` branch and repository root. After approved changes are pushed, confirm the deployment and live URL in the repository's **Settings → Pages**.
