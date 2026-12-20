# Font notices

The Martlet code and token definitions are MIT licensed. Fonts retain their own SIL Open Font License 1.1 notices, supplied in each pinned Fontsource dependency:

- Cambo: `@fontsource/cambo/LICENSE`
- Cinzel: `@fontsource/cinzel/LICENSE`
- Lato: `@fontsource/lato/LICENSE`
- IBM Plex Mono: `@fontsource/ibm-plex-mono/LICENSE`

`fonts.css` references locally installed font assets. It does not contact Google Fonts or a CDN. Retain the relevant license notices when copying or redistributing font files outside npm's dependency layout. Berkeley Mono is neither included nor fetched.

The shared packages include no personal arms, badges, analytics IDs, consent policy, or site content.

## Distribution provenance

Core-generated CSS and JavaScript carry the complete MIT notice and versioned package identity in a `/*!` license banner. CSS also provides namespaced design-system, version and license custom properties. Preserve legal comments when bundling or minifying and retain the full license notice in redistributed substantial portions. These markers make public adoption discoverable; they do not make network requests or collect telemetry. HTML metadata is optional and belongs to the host layout. Third-party assets retain their own notices.
