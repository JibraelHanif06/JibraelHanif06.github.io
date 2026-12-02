# Jibrael Mohamed Hanif — NFC Portfolio / Digital Business Card

A mobile-first, responsive, static personal website designed for a physical NFC PCB business card. Uses plain HTML, CSS, SVG, and JavaScript. No build step, framework, paid service, external font, tracking, or API required.

## Contents

- `index.html` — the full site
- `assets/styles.css` — layout, themes, responsiveness, motion
- `assets/app.js` — optional signal-mode display, theme switch, menu, copy email, scroll effects
- `assets/favicon.svg` — site icon
- `assets/share-card.svg` — social link preview art (some social platforms require raster PNG; replace with PNG if needed)
- `contact.vcf` — downloadable contact entry
- `.nojekyll` — deploy static files without Jekyll processing

## Preview on your computer

Double-click `index.html` to preview in a browser. For the closest deployment test, run a local static web server or use VS Code Live Server. A `file://` preview should still display the design; clipboard access may be restricted.

## Publish on GitHub Pages (recommended for the NFC URL)

Option A — short URL, if the name is free: create a **public** repository named exactly `JibraelHanif06.github.io` in the `JibraelHanif06` account, then upload **the contents of this folder**, not the outer ZIP. In repository **Settings → Pages → Build and deployment**, choose `Deploy from a branch`, `main`, and `/(root)`, then **Save**. Wait until GitHub Pages shows the live URL:

`https://jibraelhanif06.github.io/`

Option B — ordinary project repository: create a **public** repo named `jibrael-profile`, upload the folder contents to `main`, and enable Pages `main` `/(root)`. Your expected URL would be:

`https://jibraelhanif06.github.io/jibrael-profile/`

**These are suggested URL formats, not deployed/verified links.** Confirm the actual live link from GitHub Pages and test on a phone before writing your NFC tag.

You can also use Netlify, Cloudflare Pages, or other static hosting. Keep the final URL stable, because the NFC tag stores this URL.

## Write the URL to the physical NXP NT3H2211 NFC PCB

1. Assemble and inspect the NFC IC and antenna and test reading before writing.
2. Install **NFC Tools** by wakdev (Android or iOS).
3. Open **Read** and scan the board. Confirm the tag is recognized and writable.
4. In **Write → Add a record → URL/URI**, enter your **verified deployed `https://` page URL**.
5. Tap **Write** and hold the phone near the PCB antenna until success.
6. Read the tag again with NFC Tools, then try a normal phone tap and open the link.
7. **Do not lock or make the tag read-only** while iterating.

**Important chip-specific note:** NXP NTAG I²C plus chips may require initialization of the NFC Forum Type 2 Tag capability container (CC) and NDEF TLV before a writer app treats the tag as formatted. Consult the NXP NT3H2111/NT3H2211 datasheet if an unformatted tag is detected. Do not experiment with raw memory lock/password blocks without understanding their consequences.

A normal computer or tablet doesn't need NFC hardware to open the site; it just needs a web browser and the URL. A device needs compatible NFC capability only for the *tap* step.

## Make this profile yours before publishing

- Full name: `Jibrael Mohamed Hanif` based on your card artwork; edit if your preferred professional display name differs.
- Email: `jibrael.hanif@stonybrook.edu` — confirm it is correct.
- Phone: `631-764-3387` — confirm before making the site public.
- GitHub: `https://github.com/JibraelHanif06` — confirm the handle.
- Experience figures: Shake Shack training roughly 25–30 teammates — verify that this is how you want to present it publicly.
- Project descriptions: written conservatively; do not claim your NFC buzzer or phone tap has been tested unless it has.
- LinkedIn and resume links were **not** included because verified URLs/files were not provided. Once available, add them to the Contact directory/navigation.
- Web privacy: anything on the published GitHub Pages site, including your phone number, will be public. Remove fields you don't wish to publish.
- You can edit anything after programming the tag: keep the deployed URL unchanged.

## Responsive/Accessibility notes

320px+ phones, tablet and desktop widths, keyboard-accessible navigation/buttons, skip link, reduced-motion support, semantic HTML, no third-party trackers, optional dark/light switch. The visual SVG is an illustration, not a real electrical measurement.
