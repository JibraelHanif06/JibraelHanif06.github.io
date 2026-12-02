# Jibrael Mohamed Hanif — Engineering Portfolio

A mobile-first, accessible portfolio for Jibrael Mohamed Hanif, an Electrical Engineering student at Stony Brook University. The site presents his education, engineering projects, technical toolkit, professional experience, and contact information.

The website is intentionally static: plain HTML, CSS, SVG, and JavaScript. It has no build step, framework, external fonts, backend, tracking service, or API.

## File structure

- `index.html` — page structure and portfolio content
- `styles.css` — visual system, themes, responsive layouts, and motion
- `app.js` — menu, theme, signal display, reveal, scroll, and copy-email behavior
- `contact.vcf` — downloadable contact card
- `favicon.svg` — browser icon
- `share-card.svg` — editable social sharing artwork
- `share-card.png` — raster social sharing artwork
- `.nojekyll` — prevents GitHub Pages from applying Jekyll processing

There is intentionally no `assets/` directory. Keep new references relative to the repository root.

## Preview locally

Open `index.html` directly in a browser, or use VS Code Live Server for the closest GitHub Pages behavior:

1. Open this repository in VS Code.
2. Install and start Live Server, or run `python -m http.server 8000` from the repository.
3. Open `http://localhost:8000/` for a local server.
4. Test 320px-wide, phone, tablet, laptop, and wide-desktop layouts.

Clipboard copying may be restricted under `file://` and some browser configurations. Email and phone links remain usable without clipboard access.

## Editing profile content

Update visible text in `index.html`. Repeated contact details are also stored in `contact.vcf` and in the email/phone links, so update all copies consistently.

Before publishing, confirm:

- The public email, phone number, and location
- The First Class Valet end date or status
- Any role volume or training figures
- Whether each project is in development, prototyped, or completed
- Whether claims about NFC operation or buzzer testing have been physically verified

Do not present 3 kW IEMS demand figures as a physical 3 kW power system. The IEMS is a simulated control project unless physical hardware is later confirmed.

## Adding or editing projects

Edit the project cards inside the `project-grid` in `index.html`. Use one of these states only when supported:

- `In Development`
- `Prototype`
- `Completed`
- `Course Project`

Do not add repository links until the destination has been verified. If a project repository is public, add a real link from the card rather than a placeholder.

## Adding images

The existing decorative project graphics are inline SVG. Additional images should be stored in the repository root or in a deliberately documented folder, then referenced with a working relative path.

For accessible content:

- Add meaningful `alt` text to informative images.
- Use `aria-hidden="true"` on decorative illustrations.
- Do not place essential project or contact information only inside an image.

## Adding a résumé

Only add a résumé download after a real PDF exists in the repository. Suggested workflow:

1. Place the PDF in the repository root, for example `Jibrael-Hanif-Resume.pdf`.
2. Confirm every detail in the PDF is accurate and approved for public use.
3. Add a download link in `index.html`, or replace the contact action once the final PDF is available.

Do not use placeholder links or represent an unverified résumé as final.

## Contact card maintenance

The vCard is `contact.vcf`. Keep its name, email, phone, organization, title, GitHub URL, LinkedIn URL, and note synchronized with `index.html`.

Avoid publishing private contact details, and remember that GitHub Pages is public.

## Accessibility and responsive testing

The site includes:

- Semantic headings and navigation
- A skip-to-content link
- Keyboard-visible focus states
- Mobile navigation with `aria-expanded`
- Reduced-motion support
- Responsive 320px+ layouts
- Descriptive control and link names

For manual checks:

1. Test keyboard-only navigation and menu closure.
2. Verify visible focus on every control and link.
3. Zoom to 200% and confirm no horizontal overflow.
4. Test with reduced motion enabled.
5. Inspect narrow phone, tablet, laptop, and wide desktop widths.
6. Confirm no essential content depends on animation or hover.

## Commit and publish

Do not commit or publish until the user approves the changes.

After approval, a normal local workflow is:

```powers
git status
git diff --stat
git diff
git add index.html styles.css app.js contact.vcf README.md
git commit -m "Refresh engineering portfolio"
git push origin main
```

The commit should also include only the additional files intentionally changed.

## GitHub Pages

For a repository named `JibraelHanif06.github.io`, GitHub Pages can serve the repository root at:

`https://jibraelhanif06.github.io/`

In the GitHub repository:

1. Open **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/(root)`.
4. Save and wait for GitHub Pages to build.
5. Confirm the final live URL before writing it to an NFC tag.

If the project is hosted in another repository, GitHub Pages may produce a project-subpath URL instead.

## NFC URL maintenance

Program the verified public HTTPS URL into the NFC tag. Keep the URL stable: the portfolio can continue being edited after publication, but changing the deployed URL would require rewriting the physical tag.

Test the tag on multiple compatible phones. Do not lock or password-protect the tag while the implementation is still being verified.

## Troubleshooting

- **The page does not update:** confirm the correct branch and reload with cache bypass.
- **A relative image or link is broken:** verify the exact filename and repository root path.
- **The mobile menu does not open:** confirm `app.js` is loading and check the browser console.
- **Email copying fails:** use the visible email link; clipboard access may be blocked.
- **GitHub Pages uses Jekyll:** keep `.nojekyll` at the repository root.
- **NFC opens the wrong page:** verify the deployed URL and read the tag with an NFC tool after writing.
