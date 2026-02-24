# Arch Linux - Style Reference Guide

A styling reference based on [archlinux.org](https://archlinux.org/) and its archweb source CSS, focused on the functional, utilitarian design language.

---

## Color Palette

### Core Design Tokens (archweb.css)

| Role             | Variable            | Value       | Description                       |
| ---------------- | ------------------- | ----------- | --------------------------------- |
| Primary          | `--primary`         | `#1793d1`   | Arch blue — the signature color   |
| Primary dark     | `--primary-dark`    | `#1280b8`   | Hover / pressed state             |
| Primary darker   | `--primary-darker`  | `#0e6a9a`   | Deep blue accent                  |
| Primary light    | `--primary-light`   | `#e3f2fd`   | Focus rings, highlights           |
| Primary ghost    | `--primary-ghost`   | `#f0f8ff`   | Hover backgrounds, tint wash      |
| Background       | `--bg`              | `#fafbfd`   | Page background                   |
| Surface          | `--surface`         | `#ffffff`   | Card / box background             |
| Surface hover    | `--surface-hover`   | `#f8fafc`   | Interactive surface on hover      |
| Surface alt      | `--surface-alt`     | `#f4f6f8`   | Table stripes, code bg            |
| Border           | `--border`          | `#e5e7eb`   | Primary borders                   |
| Border light     | `--border-light`    | `#f0f1f3`   | Subtle dividers                   |
| Text             | `--text`            | `#111827`   | Headings, primary text            |
| Text secondary   | `--text-secondary`  | `#4b5563`   | Body paragraphs                   |
| Text muted       | `--text-muted`      | `#9ca3af`   | Timestamps, labels                |
| Text inverse     | `--text-inverse`    | `#ffffff`   | Text on dark/blue backgrounds     |
| Success          | `--success`         | `#059669`   | Green status                      |
| Danger           | `--danger`          | `#dc2626`   | Red / flagged                     |
| Warning          | `--warning`         | `#d97706`   | Orange / staging                  |

### Original Arch Common Palette (generic.css)

| Role                 | Variable                    | Value       |
| -------------------- | --------------------------- | ----------- |
| Arch Blue (classic)  | `--archlinux-blue`          | `#08c`      |
| Blue light 1         | `--archlinux-blue-light1`   | `#f6f9fc`   |
| Blue light 2         | `--archlinux-blue-light2`   | `#ecf2f5`   |
| Blue bright          | `--archlinux-blue-bright`   | `#0ae`      |
| Blue dark 1          | `--archlinux-blue-dark1`    | `#2a2e33`   |
| Blue dark 2          | `--archlinux-blue-dark2`    | `#191b1e`   |

---

## Typography

| Property       | Value                                                                                   |
| -------------- | --------------------------------------------------------------------------------------- |
| Primary font   | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, Roboto, sans-serif` |
| Monospace font | `'JetBrains Mono', 'Fira Code', 'SF Mono', 'Cascadia Code', ui-monospace, Consolas`    |
| Base size      | `16px` (scales to `15px` at 480px)                                                      |
| Line height    | `1.65` (body)                                                                           |
| Rendering      | `-webkit-font-smoothing: antialiased`                                                   |

### Heading Scale

| Level | Size        | Weight | Extras                                          |
| ----- | ----------- | ------ | ----------------------------------------------- |
| h2    | `1.75rem`   | 700    | `letter-spacing: -0.025em`, 2px bottom border   |
| h3    | `1.25rem`   | 600    | `letter-spacing: -0.02em`                        |
| h4    | `1.05rem`   | 600    | —                                                |
| h5    | `0.95rem`   | 600    | —                                                |

---

## Buttons

Arch Linux uses a functional, no-nonsense button style. Buttons are **rectangular with slight rounding** (`6px`), not pill-shaped.

### Shared Properties

```css
/* Shared button fundamentals */
.btn {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-weight: 600;
  font-size: 0.875rem;        /* 14px */
  line-height: 1.5;
  border-radius: 6px;         /* --radius-sm — rectangular, slight rounding */
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Primary Button (Submit / CTA)

Solid Arch blue fill. Used for form submits and primary actions.

```css
.btn-primary {
  background: #1793d1;
  color: #ffffff;
  border: none;
  padding: 0.6em 1.5em;       /* ~10px 24px */
}

.btn-primary:hover {
  background: #1280b8;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  transform: translateY(-1px);
}

.btn-primary:active {
  transform: translateY(0);
}
```

**Visual:**
```
 ____________________________
|                            |
|    Search                  |  <- white text, 600 weight
|____________________________|     #1793d1 blue fill
                                   no border
                                   6px radius
                                   lifts 1px on hover
```

### Hero CTA Button (Pill Variant)

Used in the dark hero/intro section. Pill-shaped exception to the rectangular rule.

```css
.btn-hero {
  display: inline-flex;
  align-items: center;
  background: #1793d1;
  color: #ffffff;
  padding: 0.65em 1.75em;
  border-radius: 9999px;       /* pill shape — hero only */
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(23, 147, 209, 0.3);
}

.btn-hero:hover {
  background: #1280b8;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(23, 147, 209, 0.4);
}
```

**Visual:**
```
 ╭────────────────────────────╮
 │    Download Arch Linux     │  <- white text on blue pill
 ╰────────────────────────────╯     glow shadow
                                    floats 2px on hover
```

### Nav Pill Button (Dev Navbar)

Small, rounded actions in the developer sub-navigation.

```css
.btn-nav-pill {
  padding: 0.3em 0.65em;
  color: #1280b8;
  background: transparent;
  border: none;
  border-radius: 9999px;
  font-size: 0.82rem;
  font-weight: 500;
}

.btn-nav-pill:hover {
  background: #1793d1;
  color: #ffffff;
}
```

### Ghost / Logout Button

No visible border or background until hovered.

```css
.btn-ghost {
  background: none;
  border: none;
  padding: 0.3em 0.65em;
  color: #1280b8;
  font-size: 0.82rem;
  font-weight: 500;
  border-radius: 9999px;
}

.btn-ghost:hover {
  background: #1793d1;
  color: #ffffff;
}
```

---

## Button Sizing

| Context       | Padding              | Font Size  | Radius     |
| ------------- | -------------------- | ---------- | ---------- |
| Form submit   | `0.6em 1.5em`        | 0.875rem   | `6px`      |
| Hero CTA      | `0.65em 1.75em`      | 0.9rem     | `9999px`   |
| Nav pill       | `0.3em 0.65em`       | 0.82rem    | `9999px`   |
| News pill      | `0.4em 1.1em`        | 0.82rem    | `9999px`   |

---

## Navigation Bar

```css
header {
  background: #111827;         /* --text, near-black */
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 0 rgba(255,255,255,0.06);
}

/* Original common style layer */
#archnavbar {
  background: #333;
  border-bottom: 5px solid #1793d1;   /* signature blue underline */
  padding: 10px 15px;
}

/* Nav links */
nav a {
  color: rgba(255,255,255,0.6);
  font-weight: 500;
  font-size: 13.5px;
  letter-spacing: 0.01em;
  padding: 6px 14px;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

nav a:hover {
  color: #ffffff;
  background: rgba(255,255,255,0.08);
}

/* Active state */
nav a.active {
  color: #ffffff;
  background: rgba(255,255,255,0.1);
}
```

---

## Links

```css
a {
  color: #1793d1;
  text-decoration: none;
  transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

a:hover {
  color: #1280b8;
}

/* Footer links */
footer a {
  color: #9ca3af;
}
footer a:hover {
  color: #1793d1;
}
```

---

## Cards / Boxes

```css
.box {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;         /* --radius-lg */
  padding: 1.5em 1.75em;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  transition: box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.box:hover {
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05);
}
```

---

## Hero / Intro Section

```css
#intro {
  background: linear-gradient(160deg, #0d1117 0%, #161b22 50%, #1a2332 100%);
  border-radius: 20px;         /* --radius-xl */
  padding: 3rem 3.5rem;
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04);
  position: relative;
  overflow: hidden;
}

/* Subtle blue radial glow (decorative, not an image) */
#intro::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(23,147,209,0.15) 0%, transparent 70%);
}

#intro h2 {
  font-size: 2rem;
  color: #ffffff;
  letter-spacing: -0.03em;
  border-bottom: none;
}

#intro p {
  color: rgba(255,255,255,0.65);
  font-size: 1rem;
  line-height: 1.75;
  max-width: 640px;
}
```

---

## Tables

```css
table.results {
  font-size: 0.875rem;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}

th {
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #9ca3af;
  padding: 0.75em 1em;
  background: #f4f6f8;
  border-bottom: 2px solid #e5e7eb;
}

td {
  padding: 0.55em 1em;
}

/* Zebra striping */
tr:nth-child(even) { background: #f4f6f8; }
tr:nth-child(odd)  { background: #ffffff; }

/* Hover row */
tr:hover {
  background: #f0f8ff;         /* --primary-ghost */
}
```

---

## Form Inputs

```css
input[type=text],
input[type=password],
textarea {
  padding: 0.6em 0.9em;
  border: 1.5px solid #e5e7eb;
  border-radius: 6px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9375rem;
  background: #ffffff;
  color: #111827;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  outline: none;
  line-height: 1.5;
}

input:focus {
  border-color: #1793d1;
  box-shadow: 0 0 0 3px #e3f2fd;   /* blue focus ring */
}

input:focus-visible {
  outline: 2px solid #1793d1;
  outline-offset: 1px;
}
```

---

## Sidebar Navigation

```css
#nav-sidebar {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 1.5em;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}

/* Section headings */
#nav-sidebar h4 {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9ca3af;
  font-weight: 600;
  border-bottom: 1px solid #f0f1f3;
  padding-bottom: 0.5em;
}

/* Sidebar links */
#nav-sidebar a {
  display: block;
  padding: 0.4em 0.7em;
  border-radius: 6px;
  color: #4b5563;
  font-size: 0.875rem;
  font-weight: 450;
}

#nav-sidebar a:hover {
  background: #f0f8ff;
  color: #1793d1;
  transform: translateX(2px);   /* subtle slide right */
}
```

---

## Layout & Spacing

| Property             | Variable       | Value                |
| -------------------- | -------------- | -------------------- |
| Max container width  | `--max-w`      | `1280px`             |
| Sidebar width        | `--sidebar-w`  | `340px` (300px @1024)|
| Grid gap             | `--gap`        | `2.5rem` (2rem @1024)|
| Page horizontal pad  | `--page-px`    | `2rem`               |
| Content padding      | —              | `2.5rem` vertical    |
| Layout system        | —              | Float-based (legacy) |

---

## Border Radius Scale

| Token          | Value    | Usage                        |
| -------------- | -------- | ---------------------------- |
| `--radius-xs`  | `4px`    | Inline code, small badges    |
| `--radius-sm`  | `6px`    | **Buttons**, inputs, nav links |
| `--radius-md`  | `10px`   | Tables, filters, code blocks |
| `--radius-lg`  | `14px`   | Cards, sidebar, boxes        |
| `--radius-xl`  | `20px`   | Hero section                 |
| `--radius-full`| `9999px` | Pills, hero CTA, search bar |

---

## Shadows Scale

| Token          | Value                                                              | Usage            |
| -------------- | ------------------------------------------------------------------ | ---------------- |
| `--shadow-xs`  | `0 1px 2px rgba(0,0,0,0.04)`                                      | Sidebar, pills   |
| `--shadow-sm`  | `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)`         | Cards, buttons   |
| `--shadow-md`  | `0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)` | Card hover     |
| `--shadow-lg`  | `0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04)` | Hero section |
| `--shadow-xl`  | `0 20px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.04)` | Dropdowns   |

---

## Easing

All transitions use a single curve:

```css
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

---

## Footer

```css
#footer {
  margin-top: 4rem;
  padding: 2.5rem 0 1.5rem;
  border-top: 1px solid #e5e7eb;
}

#footer p {
  text-align: center;
  font-size: 0.82rem;
  color: #9ca3af;
  line-height: 1.7;
}
```

---

## Design Principles

1. **Light-first** — White/off-white (`#fafbfd`) background, clean and readable
2. **Single accent color** — Arch blue (`#1793d1`) is the only accent; everything else is grayscale
3. **Functional, not decorative** — No gradients on UI elements (hero is the one exception), no ornamental borders
4. **Rectangular buttons** — Form buttons use `6px` radius (barely rounded), not pills
5. **Generous radius on containers** — Cards get `14px`, hero gets `20px`, creating soft but not bubbly shapes
6. **Subtle shadows** — Multi-layer shadows with low opacity (`0.04`–`0.08`), never heavy
7. **Uppercase labels** — Table headers, sidebar section titles, and nav pills use `text-transform: uppercase` with wide letter-spacing
8. **Micro-interactions** — `translateY(-1px)` lift on button hover, `translateX(2px)` slide on sidebar links
9. **Blue focus rings** — `0 0 0 3px #e3f2fd` focus shadow on all inputs
10. **Content-first** — Max width `1280px`, generous padding, high line-height (`1.65`)

---

## Quick Copy-Paste: Button Set

```html
<!-- Primary (form submit) -->
<button class="btn btn-primary">Search</button>

<!-- Hero CTA (pill) -->
<a class="btn btn-hero" href="/download">Download Arch Linux</a>

<!-- Nav pill -->
<a class="btn btn-nav-pill" href="/packages">Packages</a>

<!-- Ghost -->
<button class="btn btn-ghost">Logout</button>
```

```css
.btn {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.btn-primary {
  background: #1793d1;
  color: #fff;
  border: none;
  padding: 0.6em 1.5em;
  font-size: 0.875rem;
  border-radius: 6px;
  line-height: 1.5;
}
.btn-primary:hover {
  background: #1280b8;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  transform: translateY(-1px);
}
.btn-primary:active {
  transform: translateY(0);
}
.btn-hero {
  display: inline-flex;
  align-items: center;
  background: #1793d1;
  color: #fff;
  padding: 0.65em 1.75em;
  font-size: 0.9rem;
  border-radius: 9999px;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(23,147,209,0.3);
}
.btn-hero:hover {
  background: #1280b8;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(23,147,209,0.4);
}
.btn-nav-pill {
  background: transparent;
  color: #1280b8;
  border: none;
  padding: 0.3em 0.65em;
  font-size: 0.82rem;
  font-weight: 500;
  border-radius: 9999px;
  text-decoration: none;
}
.btn-nav-pill:hover {
  background: #1793d1;
  color: #fff;
}
.btn-ghost {
  background: none;
  color: #1280b8;
  border: none;
  padding: 0.3em 0.65em;
  font-size: 0.82rem;
  font-weight: 500;
  border-radius: 9999px;
}
.btn-ghost:hover {
  background: #1793d1;
  color: #fff;
}
```
