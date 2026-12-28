# Setpoint

The website for the Setpoint tennis and padel scoring app. GitHub Pages serves the files directly from the root of `main`.

## App Store Connect

| Field | Public URL |
| --- | --- |
| Marketing URL | https://jrokkerman.github.io/Setpoint-Website/ |
| Privacy Policy URL | https://jrokkerman.github.io/Setpoint-Website/privacy/ |
| Support URL | https://jrokkerman.github.io/Setpoint-Website/support/ |

## Preview locally

From the repository folder, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the local website](http://127.0.0.1:8000/). The compiled stylesheet is tracked in Git.

## Update the site

- Edit `index.html`, `privacy/index.html` or `support/index.html` directly. Keep contact details on both the support and privacy pages in sync.
- Review the published policy against the in-app text and shipping data flows with each release. The footer links to [Apple’s standard license](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).
- Styles live in `src/site.css`. If you change styles or Tailwind classes, use Node.js 22 or later and run `npm ci`, then `npm run build`. Use `npm run dev` to watch for CSS changes while editing.
- Commit the updated files, including `assets/site.css` when it changes, and push to `main`. Keep paths relative so the site works under `/Setpoint-Website/`.

## Assets

The court artwork, app icon and screenshots are from Setpoint. The site serves [Nunito](assets/nunito-LICENSE.txt) and [Tailwind CSS](assets/tailwind-LICENSE.txt) locally. The small guide script keeps each selected step in view on phones. Navigation and policy content work without JavaScript.
