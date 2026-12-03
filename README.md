# LARP Client

English download page for the personal LARP Client build, hosted on GitHub Pages.

Includes macOS, Windows and Linux installers, Simple Voice Chat and 17 texture packs. Minecraft Java Edition and Microsoft sign-in through Prism Launcher are required.

The three download buttons assemble the same verified installer ZIP from the files in `downloads/`. Each part is verified with SHA-256 using `release.json`.

To update the website, edit `index.html`, `style.css` or `app.js`, then push to `main`. GitHub Pages publishes the repository root; `.nojekyll` keeps the static files unchanged.

Original author and license notices are retained inside the client bundle. This is a personal modified build, not an official Mojang or Microsoft product.

## Client updates

The current native build includes an Update button in the Right Shift menu, frame-based smooth Aim Assist with a 256-block viewing-range limit, and opt-out multiplayer appearance sharing. Both players need a compatible current client. The Multiplayer menu controls Sharing. Cosmetic sync does not change Microsoft account/chat permissions or Minecraft attack reach.

Release metadata is read from the audited client JAR by ../larp-client-site/installer/package_release.py. Preserve the existing website design and sharp SVG mark when updating release.json/download parts. All part requests are keyed by their SHA-256 to prevent mixing cached old parts with a new release.
