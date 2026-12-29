<div align="center">

<a href="https://tms-services-eg.com">
  <img src="assets/og-image.png" alt="TMS: Technical &amp; Maintenance Service" width="720">
</a>

# TMS Website

**Official website of TMS (Technical & Maintenance Service), air-conditioning sales, installation and maintenance across Egypt since 2011.**

[![Website](https://img.shields.io/badge/live-tms--services--eg.com-1b2a5a?style=flat-square)](https://tms-services-eg.com)
[![Hosted on Cloudflare Workers](https://img.shields.io/badge/hosted%20on-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

[**Visit the site →**](https://tms-services-eg.com)

</div>

---

## About

TMS for Engineering Services & Maintenance sells, installs and maintains every type of air conditioner (wall-mounted split, concealed and free-standing) for companies, government sectors and individuals in all of Egypt's governorates.

This repository holds the company's marketing website: a fast, dependency-free static site in **Arabic and English**.

## Features

- 🌐 **Bilingual (Arabic / English)** with full RTL/LTR switching. Arabic is the default, and the visitor's choice is remembered in `localStorage`.
- 📱 **Responsive** layout with a mobile navigation menu.
- ✉️ **Contact form** delivered by email through [Web3Forms](https://web3forms.com), with no backend to run.
- 🔎 **SEO ready**: per-page meta and Open Graph tags, `schema.org` `HVACBusiness` structured data, `sitemap.xml` and `robots.txt`.
- ⚡ **Zero build step**: plain HTML, CSS and vanilla JavaScript, with no frameworks or `node_modules`.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | [`index.html`](index.html) | Hero, key stats, the four service departments, AC capacity calculator, brands |
| About | [`about.html`](about.html) | Company profile, services, departments, workforce, partners and clients |
| Contact | [`contact.html`](contact.html) | Contact details, map and enquiry form |

## Tech stack

| Area | Choice |
| --- | --- |
| Markup and styling | HTML5, CSS3 (custom properties, flexbox, grid) |
| Scripting | Vanilla JavaScript (ES5, no dependencies) |
| Fonts | [Cairo](https://fonts.google.com/specimen/Cairo) from Google Fonts |
| Forms | [Web3Forms](https://web3forms.com) |
| Hosting | [Cloudflare Workers](https://workers.cloudflare.com/) (static assets) on the `tms-services-eg.com` domain |

## Project structure

```text
.
├── index.html          # Home page
├── about.html          # About us
├── contact.html        # Contact page and form
├── css/
│   └── style.css       # All site styles (RTL and LTR)
├── js/
│   ├── i18n.js         # Arabic/English dictionary and language switcher
│   ├── calculator.js   # AC capacity calculator (home page)
│   └── main.js         # Mobile nav, footer year, contact form submission
├── assets/
│   ├── logo/           # Logo set and favicon (SVG)
│   ├── brands/         # Partner brand logos
│   ├── clients/        # Client logos
│   ├── photos/         # Site photography
│   └── og-image.png    # Social sharing image
├── robots.txt
└── sitemap.xml
```

## Running locally

No install or build is needed. Clone the repo and serve the folder with any static server:

```bash
git clone https://github.com/ziadelhabashy/TMS-Website.git
cd TMS-Website

# Option 1: Python
python3 -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then open <http://localhost:8000> (or the port `serve` prints).

> Opening the HTML files directly with `file://` mostly works too, but a local server matches production more closely.

## Editing content

- **Text** lives in [`js/i18n.js`](js/i18n.js). Each string has a key (for example `home.heroTitle`) with an `ar` and an `en` value. Elements in the HTML point at a key with `data-i18n`, so update both languages together.
- **Language links**: add `?lang=ar` or `?lang=en` before any `#` to open a page in that language, for example `https://tms-services-eg.com/?lang=ar#ac-calculator`.
- **AC calculator** numbers (BTU per m², capacity limits, top floor, glass wall and sun allowances) are at the top of [`js/calculator.js`](js/calculator.js).
- **Logos** are in [`assets/logo/`](assets/logo). The header logo is set through `data-logo-en` / `data-logo-ar` and swapped by `i18n.js`; the favicon is `assets/logo/favicon.svg`.
- **Styles** are all in [`css/style.css`](css/style.css). Colours and spacing are CSS custom properties at the top of the file.
- **New pages** need the same `<head>` (meta, fonts, language bootstrap script), an entry in `sitemap.xml`, and their strings added to `i18n.js`.

## Deployment

The site is served by **Cloudflare Workers** at [tms-services-eg.com](https://tms-services-eg.com). Changes merged into `main` are what goes live.

Recommended workflow:

1. Create a branch and make your changes.
2. Check them locally (see [Running locally](#running-locally)).
3. Open a pull request into `main` and merge it once reviewed.

## Contact

- 🌍 Website: [tms-services-eg.com](https://tms-services-eg.com)
- 📘 Facebook: [technichalandmaintenanceservice](https://www.facebook.com/technichalandmaintenanceservice)
- 📸 Instagram: [@tms_services_eg](https://www.instagram.com/tms_services_eg/)

## License

© TMS (Technical & Maintenance Service). All rights reserved.

The code, content, TMS name and logos in this repository belong to TMS. Partner brand and client logos are the property of their respective owners. None of it may be copied, reused or redistributed without written permission.
