# Setpoint

The [Setpoint website](https://jrokkerman.github.io/Setpoint-Website/) is served directly from the root of `main` on GitHub Pages.

## App Store Connect

| Language | Marketing URL | Privacy Policy URL | Support URL |
| --- | --- | --- | --- |
| English | [Home](https://jrokkerman.github.io/Setpoint-Website/) | [Privacy](https://jrokkerman.github.io/Setpoint-Website/privacy/) | [Support](https://jrokkerman.github.io/Setpoint-Website/support/) |
| Nederlands | [Home](https://jrokkerman.github.io/Setpoint-Website/nl/) | [Privacy](https://jrokkerman.github.io/Setpoint-Website/nl/privacy/) | [Support](https://jrokkerman.github.io/Setpoint-Website/nl/support/) |
| Deutsch | [Home](https://jrokkerman.github.io/Setpoint-Website/de/) | [Privacy](https://jrokkerman.github.io/Setpoint-Website/de/privacy/) | [Support](https://jrokkerman.github.io/Setpoint-Website/de/support/) |
| Français | [Home](https://jrokkerman.github.io/Setpoint-Website/fr/) | [Privacy](https://jrokkerman.github.io/Setpoint-Website/fr/privacy/) | [Support](https://jrokkerman.github.io/Setpoint-Website/fr/support/) |
| Español | [Home](https://jrokkerman.github.io/Setpoint-Website/es/) | [Privacy](https://jrokkerman.github.io/Setpoint-Website/es/privacy/) | [Support](https://jrokkerman.github.io/Setpoint-Website/es/support/) |

The original URLs use the saved language or the first supported language in the browser’s preference list, with English as the fallback. Translated paths open the specified language directly. The header offers a language menu and a light/dark toggle. Dark is the initial theme, as in the app. Explicit choices are stored locally under `setpoint.language` and `setpoint.theme`. Without JavaScript, the static pages and language links still work.

## Preview

From the repository folder, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the local website](http://127.0.0.1:8000/). The generated HTML and compiled Tailwind stylesheet are tracked in Git.

## Update the site

1. Edit the text in `src/locales/{en,nl,de,fr,es}.json`. Use `**label**` to highlight app controls. In the privacy section, keep the `{email}` placeholder and square brackets around the GitHub link text.
2. Edit the shared HTML templates in `src/` and styles in `src/site.css`. Running the build replaces the generated HTML files.
3. With Node.js 22 or later, run `npm ci` and `npm run build`. The build compiles CSS, checks translation keys and screenshots, and generates all 15 pages. Each stylesheet and script URL includes a version based on its contents so browsers fetch updates as soon as the new HTML loads. For text-only updates, `node src/build.mjs` works without npm dependencies.
4. Preview each language in both themes. Commit the sources and generated files together and push to `main` to publish.

Review the published policy against the in-app text and shipping data flows with each release. The footer links to [Apple’s standard license](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).

## Assets

The court artwork, app icon and localized screenshots are from Setpoint. The device tours and guide use `assets/screens/{language}-{theme}-{step}.png`. The iPhone screens (`setup`, `score`, `trends`, `stats`, `history`, `rivals`, `share`) are simulator captures with sample data. The iPhone Duo screens (`duo`, `outer`, `tabletop`) render the app’s SwiftUI scoreboard with example data in the three layouts. The device frames are CSS illustrations. The Apple Watch preview in `src/watch.html` and `assets/guide.js` simulates a service game from 30–15, with no connection to the app or Health. The website serves [Nunito](assets/nunito-LICENSE.txt) and [Tailwind CSS](assets/tailwind-LICENSE.txt) locally.
