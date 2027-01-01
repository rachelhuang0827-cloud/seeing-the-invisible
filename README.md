# Seeing the Invisible — The Architecture of Life & Materials

A responsive, multi-page static website for a long-term photography and scientific research project.

## Files

- `index.html` — project homepage and four-topic navigation
- `structure.html` — Why Structure Matters
- `colors.html` — Why Do Colors Matter?
- `topic3.html`, `topic4.html` — future-topic templates
- `styles.css` — shared design system and responsive layout
- `script.js` — mobile navigation and current-subtopic highlighting
- `images/` — folders ready for original photographs

## Add your own photographs

1. Put your image in the matching folder, such as `images/structure/`.
2. Open the relevant topic HTML file.
3. Find the photo placeholder and replace it with an image element, for example:

   `<figure><img src="images/structure/leaf-veins.jpg" alt="Close-up photograph of branching veins in a leaf"><figcaption>Branching veins across a leaf surface.</figcaption></figure>`

4. Add this optional styling to `styles.css`:

   `figure img { width: 100%; height: auto; display: block; }`
   `figcaption { color: var(--muted); font-size: .82rem; margin-top: .5rem; }`

Use descriptive alt text and keep original image files in the appropriate folder.

## Edit the content

Each topic page has four subtopic articles. Every subtopic contains the same five sections: Observations, Research, Everyday Applications, Further Connections, and References. The Overview sections for the first two topics contain starter content. All other sections are intentionally marked as placeholders.

To add a subtopic, duplicate one complete `<article class="subtopic">...</article>` block in the relevant topic HTML file, change its heading and unique `id`, and add a matching link in the `.side-nav`. Keep the five content sections inside the article. To rename Topic 3 or Topic 4, edit its `<title>`, page heading, and introductory text in the corresponding HTML file.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new repository (for example, `seeing-the-invisible`).
2. Upload the contents of this folder to the repository's root. Make sure `index.html` is at the root, not inside an extra nested folder.
3. Open the repository's **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish. The site address will appear in the Pages settings.

## Notes

- The site uses plain HTML, CSS, and a small amount of JavaScript; no build tools or frameworks are required.
- The botanical hero artwork is a lightweight CSS illustration, not stock photography. Replace it with your own photograph when ready.
- Research references are starting points. Cite the sources you actually consult and add publication details consistently as the project grows.
- Preview locally by opening `index.html` in a browser.
