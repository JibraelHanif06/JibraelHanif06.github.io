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

Add real project photos at the repository root (or in a documented subfolder) and reference them with relative paths. Provide descriptive `alt` text for informative images; mark decorative illustrations `aria-hidden="true"`. A revised résumé PDF can be added when ready; do not link the outdated résumé.

Update public contact details in both `index.html` and `contact.vcf`. The NFC profile card is designed to direct visitors to the portfolio; keep the deployed URL stable if it has been written to a tag.

## NFC URL

After confirming the deployed HTTPS address, write it as a URL/URI record with an NFC writing app and read the tag back to verify the stored address. Keep the tag writable while the project is being iterated. If a reader reports an unformatted tag, consult documentation for the exact installed NFC chip; avoid changing lock or password settings without understanding their effect.

## Accessibility and deployment

The page includes semantic sections, a skip link, visible keyboard focus, native expandable project notes, responsive layouts, and reduced-motion support. Check keyboard navigation and narrow-screen layouts when changing the interface.

GitHub Pages serves this repository from the `main` branch and repository root. After approved changes are pushed, confirm the deployment and live URL in the repository's **Settings → Pages**.
