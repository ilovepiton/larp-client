# LARP Client on GitHub Pages

The user explicitly requested migration to GitHub Pages on 2026-12-03. This checkout publishes only the website and verified download parts. Keep the English monochrome design, original PNG logo, Guide and exactly three platform buttons. Do not copy account data, worlds, local logs, credentials or Site hosting metadata here. Keep asset URLs relative so the /larp-client/ project path works. The original source and installer builder remain at ../larp-client-site. Publish main at the repository root, with .nojekyll.

Website logo correction: preserve logo.png unchanged for the small header and favicon. The larger intro and left identity card use assets/larp-mark.svg, a vector transcription of the same original silhouette, to avoid enlarging the 64-pixel PNG on Retina displays. Keep this website-only; do not modify game assets.

The primary native release is now 2.2.6-local.9 (centered compact Music HUD, filled controls, playback speed, repeat and unified Tracks list; private requested recordings are not bundled; previous features preserved). For game releases, rebuild/audit/install ../larp-client-local, then run ../larp-client-site/installer/update_release.py and copy only dist/release.json + dist/downloads parts into this checkout. Do not copy the older Site HTML/CSS over the sharp-logo GitHub page. Increment the Fabric metadata version for later game releases; website-only edits do not change it. Downloader refreshes release.json for each new request and fetches parts with SHA-256 query keys + no-store.

Standing user preference (2026-12-04): publish client changes to all three public macOS, Windows and Linux downloads each time. The shared verified release bundle serves all three platform buttons.
