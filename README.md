# Vertical Timeline UI Upgrade — Runnable Project

Recreation of the uploaded **“VERTICAL TIMELINE UI UPGRADE — HTML | CSS”** video.

## Video UI recreated

### Basic Vertical Timeline
Four milestones arranged on a left-side vertical line:
- **2024 — Project Started:** Initial planning, research and business analysis.
- **2025 — Development:** Core features were implemented and tested.
- **2026 — Launch:** Final release and deployment.
- **2027 — Growth:** User feedback and new features.

Blue filled nodes indicate the earlier completed milestones; the later milestones use muted nodes.

### Premium Vertical Timeline
- Centered vertical rail with blue-to-purple gradient.
- Four circular milestone nodes, with checkmarks for completed steps.
- Alternating left/right milestone cards.
- Year pills with blue/purple gradient.
- White rounded cards, icon tiles and soft shadows.
- Hover/focus selection states and a rail reveal animation.
- Responsive layout for narrower screens.

## Readable code transcribed from the video

### HTML (visible portion)

```html
<div class="premium-node completed">
  <i data-lucide="check"></i>
</div>
<div class="premium-content">
  <span class="premium-year">2024</span>
  <div class="premium-card">
    <div class="premium-icon"></div>
    <div class="premium-card-text">
      <h3>Project Started</h3>
      <p>Initial planning, research and
        business analysis.</p>
    </div>
  </div>
</div>
</article>
<!-- Premium Item 2 -->
<article class="premium-item"></article>
```

### CSS (readable portions)

```css
.premium-node {
  border-radius: 50%;
  color: #fff;
  background: linear-gradient(135deg, #1685ff, #762cf2);
  border: 4px solid #fff;
  box-shadow: 0 0 0 6px rgba(104, 76, 240, 0.12);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.premium-timeline::before {
  background: linear-gradient(to bottom,
    #1685ff 0%, #6c35f4 48%, #a52cf1 100%);
  box-shadow: 0 0 14px rgba(91, 66, 240, 0.22);
  animation: premiumReveal 0.8s ease both;
}
```

Only the visible portions of the source editor are transcribed. The milestone copy and years are read from the rendered timeline. The rest of the HTML, CSS, responsive behavior and JavaScript interactions are reconstructed to create a complete runnable project.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
vertical-timeline-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation of the video UI and readable source fragments, not a byte-for-byte extraction of the creator's complete original source project.
