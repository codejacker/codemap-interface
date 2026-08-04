# Codemap Public Demo Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the QR destination's static placeholder with a responsive Codemap-owned landing page embedding a genuine interactive generated map.

**Architecture:** Keep the landing shell and generated map independent. `index.html` frames the product story and embeds `demo/map.html`; the generated artifact retains its own renderer and interaction state. A dependency-free verification script enforces the publishing contract.

**Tech Stack:** Static HTML/CSS, generated self-contained Codemap HTML, Node.js verification, GitHub Pages.

## Global Constraints

- Preserve `https://codejacker.github.io/codemap-interface/` as the QR destination.
- Do not expose the local absolute repository path.
- Do not claim measured accuracy, token savings, or proven runtime behavior.
- Keep the generated map functional without a backend or API key.

---

### Task 1: Publish the real interactive artifact

**Files:**
- Create: `demo/map.html`
- Create: `scripts/verify-site.mjs`

**Interfaces:**
- Consumes: the generated `multi_purpose_agent` Codemap HTML snapshot.
- Produces: a same-origin interactive map at `demo/map.html` and a dependency-free contract verifier.

- [x] **Step 1: Copy the supplied self-contained map to `demo/map.html`.**
- [x] **Step 2: Replace the absolute local root with `multi_purpose_agent`.**
- [x] **Step 3: Add assertions for graph data, architecture shell, path sanitization and file-size budget.**
- [x] **Step 4: Run `node scripts/verify-site.mjs` and require every assertion to pass.**

### Task 2: Replace the public landing page

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

**Interfaces:**
- Consumes: `demo/map.html` from Task 1.
- Produces: a responsive map-first landing page at the GitHub Pages root.

- [x] **Step 1: Replace Nebius masthead and placeholder illustration with Codemap branding and the real map iframe.**
- [x] **Step 2: Add factual repository metrics, full-screen navigation and mobile map guidance.**
- [x] **Step 3: Add Orient → Route → Retrieve explanation and private-beta installation surfaces.**
- [x] **Step 4: Add reduced-motion, phone and tablet styles.**
- [x] **Step 5: Serve the repository locally and verify the landing page and map return HTTP 200.**
- [x] **Step 6: Commit and push `main`, then verify the GitHub Pages URL serves the new title and embedded map.**
