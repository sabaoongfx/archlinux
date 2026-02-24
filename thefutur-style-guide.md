# The Futur - Style Reference Guide

A styling reference based on [thefutur.com](https://www.thefutur.com/), focused on rectangular buttons and the overall design language.

---

## Color Palette

| Role              | Value       | Description              |
| ----------------- | ----------- | ------------------------ |
| Background (dark) | `#0d0e0e`   | Near-black, primary bg   |
| Surface           | `#19191a`   | Slightly lighter dark bg |
| Surface alt       | `#141615`   | Card/container bg        |
| Border            | `#323337`   | Subtle dark gray borders |
| Text primary      | `#ffffff`   | White headings/body      |
| Text muted        | `#9a9d9b`   | Secondary/gray text      |
| Accent (CTA)      | `#1a27c9`   | Electric blue            |
| Accent hover      | `#2e54ff`   | Lighter blue on hover    |
| Highlight         | `#FCDF3E`   | Yellow (text selection)  |

---

## Typography

| Property       | Value                                     |
| -------------- | ----------------------------------------- |
| Primary font   | `Calibre`, sans-serif                     |
| Secondary font | `Montserrat`, sans-serif                  |
| Display font   | `Oswald`, sans-serif                      |
| Weight range   | 300 (light) to 700 (bold)                 |
| Base size      | ~16px, scales with viewport (up to 19.2px at 1920px) |

**Key pattern:** Extensive use of `text-transform: uppercase` on buttons, labels, and navigation links.

---

## Buttons (Rectangular)

The core design element. All buttons follow a rectangular, minimal aesthetic with very slight rounding.

### Shared Properties

```css
/* All buttons share these fundamentals */
.btn {
  text-transform: uppercase;
  font-family: 'Calibre', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.05em;
  border-radius: 0.25rem;       /* 4px - very subtle rounding, nearly rectangular */
  cursor: pointer;
  transition: color 250ms ease, background-color 250ms ease, border-color 250ms ease;
}
```

### Primary Button (CTA)

Solid fill, high contrast. Used for main calls-to-action.

```css
.btn-primary {
  background-color: #1a27c9;
  color: #ffffff;
  border: 2px solid #1a27c9;
  padding: 0.4375rem 1.5rem 0.6rem;  /* ~7px 24px 10px - slightly more bottom padding */
}

.btn-primary:hover {
  background-color: #2e54ff;
  border-color: #2e54ff;
}
```

**Visual:**
```
 ____________________________
|                            |
|    ENROLL NOW              |  <- white uppercase text
|____________________________|     blue (#1a27c9) fill
                                   2px solid border
                                   0.25rem radius
```

### Secondary / Outline Button

Border-only, transparent fill. Used for secondary actions.

```css
.btn-outline {
  background-color: transparent;
  color: #ffffff;
  border: 2px solid #ffffff;
  padding: 0.5rem 1rem;              /* ~8px 16px */
}

.btn-outline:hover {
  background-color: #ffffff;
  color: #0d0e0e;
}
```

**Visual:**
```
 ____________________________
|                            |
|    LEARN MORE              |  <- white uppercase text
|____________________________|     transparent fill
                                   2px solid white border
                                   inverts on hover
```

### Ghost / Text Button

No border, minimal styling. Used for tertiary actions and nav links.

```css
.btn-ghost {
  background-color: transparent;
  color: #9a9d9b;
  border: none;
  padding: 0.5rem 1rem;
}

.btn-ghost:hover {
  color: #ffffff;
}
```

---

## Button Sizing

| Size    | Padding                        | Font Size |
| ------- | ------------------------------ | --------- |
| Small   | `0.375rem 0.75rem`             | 12px      |
| Default | `0.4375rem 1.5rem 0.6rem`      | 14px      |
| Large   | `0.75rem 2rem`                 | 16px      |

---

## Navigation Bar

```css
nav {
  background-color: #0d0e0e;
  padding: 0 2%;
  position: fixed;
  width: 100%;
  z-index: 100;
}

nav a {
  color: #ffffff;
  text-transform: uppercase;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: opacity 250ms ease;
}

nav a:hover {
  opacity: 0.7;
}
```

---

## Layout & Spacing

| Property             | Value                |
| -------------------- | -------------------- |
| Max container width  | `156.25rem` (2500px) |
| Horizontal padding   | `2%`                 |
| Section vertical gap | `11.25rem` (180px)   |
| Layout system        | Flexbox              |

---

## Cards / Containers

```css
.card {
  background-color: #19191a;
  border: 1px solid #323337;
  border-radius: 0.5rem;        /* 8px - slightly more rounded than buttons */
  padding: 2rem;
}
```

---

## Design Principles

1. **Dark-first** - Near-black backgrounds with white text for high contrast
2. **Rectangular buttons** - Sharp, barely-rounded (`0.25rem`) buttons dominate the UI
3. **Uppercase everywhere** - Buttons, labels, and nav links all use uppercase text
4. **Minimal decoration** - No shadows, no gradients, no ornamental borders
5. **Blue as the single accent** - One accent color (`#1a27c9`) for all CTAs
6. **Generous whitespace** - Large vertical spacing (180px between sections)
7. **Typography-driven** - Design relies on font weight, size, and casing for hierarchy, not color variety
8. **Hover = subtle shift** - Transitions are 250ms ease; hovers shift color, not shape

---

## Quick Copy-Paste: Button Set

```html
<!-- Primary -->
<button class="btn btn-primary">Get Started</button>

<!-- Outline -->
<button class="btn btn-outline">Learn More</button>

<!-- Ghost -->
<button class="btn btn-ghost">View Details</button>
```

```css
.btn {
  text-transform: uppercase;
  font-family: 'Calibre', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.05em;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: color 250ms ease, background-color 250ms ease, border-color 250ms ease;
}
.btn-primary {
  background: #1a27c9;
  color: #fff;
  border: 2px solid #1a27c9;
  padding: 0.4375rem 1.5rem 0.6rem;
}
.btn-primary:hover {
  background: #2e54ff;
  border-color: #2e54ff;
}
.btn-outline {
  background: transparent;
  color: #fff;
  border: 2px solid #fff;
  padding: 0.5rem 1rem;
}
.btn-outline:hover {
  background: #fff;
  color: #0d0e0e;
}
.btn-ghost {
  background: transparent;
  color: #9a9d9b;
  border: none;
  padding: 0.5rem 1rem;
}
.btn-ghost:hover {
  color: #fff;
}
```
