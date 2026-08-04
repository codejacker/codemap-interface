# Codemap Public Demo Site Design

## Goal

Replace the static Nebius placeholder at the QR destination with a Codemap-owned, map-first public experience whose primary demonstration is a genuine generated Codemap artifact.

## Experience

The page opens with one sentence explaining Codemap, then presents the interactive map before product mechanics or installation. The map remains a self-contained generated HTML artifact inside a same-origin iframe, preserving its renderer, drawer, navigation, selection, roads, layers, zoom and drill-down behavior. A full-screen link is always available, especially on phones.

The landing page uses the map's dark navy, mint, blue and violet visual language. Nebius branding is removed. Supporting sections explain Orient → Route → Retrieve and distinguish the public demonstration from the private-beta MCP, IDE and CLI surfaces.

## Demo truth and safety

- The embedded artifact is the supplied `multi_purpose_agent` snapshot at revision `e13ec4a`.
- The page states the measured 1,221 nodes, 2,010 edges and 20,723 lines.
- The local absolute path is removed before publishing.
- No model, token-savings or complete-accuracy claim is made.
- The page notes that deterministic static structure does not prove dynamic runtime behavior.
- The engine remains labelled private beta while its source repository is private.

## Mobile behavior

The landing page is responsive. The map keeps its full interaction surface in a tall iframe and provides a prominent full-screen link. The mobile page does not pretend that MCP or local indexing runs on the phone; it displays the published snapshot.

## Publishing

GitHub Pages continues to serve the `main` branch at `https://codejacker.github.io/codemap-interface/`, preserving the existing QR destination.
