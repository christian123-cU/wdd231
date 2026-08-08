# JuaKazi Ideas — WDD231 Individual Website Project

A three-page directory of realistic online side-hustles and micro-business
ideas for underemployed youth, matched by cost, skill, and platform.

## Structure

```
finalproject/
├── index.html          Home page (counts toward the 3-page requirement)
├── ideas.html           Hustle directory — fetch, filter, modal, save (2nd page)
├── contact.html         Request form (3rd page)
├── form-action.html     Form confirmation page (does NOT count toward 3 pages)
├── attributions.html    Resource attributions, linked from home footer
├── styles/
│   └── styles.css       Single shared stylesheet
├── scripts/
│   ├── nav.js            Shared nav toggle + wayfinding (ES module, every page)
│   ├── ideas.js           Directory page logic (ES module)
│   ├── form.js            Contact form validation + submit (ES module)
│   ├── form-action.js     Confirmation page render (ES module)
│   └── modules/
│       └── data-service.js  fetch() + try/catch data loader (ES module)
├── data/
│   └── hustles.json      16 hustle-idea records, 4+ properties each
└── images/
    ├── favicon.svg
    ├── hero.svg
    └── icons/            6 category icons (pen, brush, laptop, shop, book, megaphone)
```

## Before final submission, still need to:

1. **Replace `#` in the footer's "Video walkthrough" link** on every page with
   the real public YouTube/Loom link once the 3–5 min demo video is recorded.
2. **Push to GitHub** inside your `wdd231` repo, in a subfolder such as
   `finalproject/`, then enable GitHub Pages.
3. **Update the "Final" nav link** on your Week 1 page to point to this
   project's live URL.
4. **Run the real W3C Validator** (validator.w3.org) and the course's page
   audit tool against the live GitHub Pages URL — this build passed local
   `tidy` + Node syntax checks + a CSS parser, but the graders specifically
   ask for the official audit tool's report.
5. **Record and link the video**, showing: (a) the Fetch API call + JSON
   parsing in `ideas.js` / `data-service.js`, and (b) the try/catch around
   the async fetch.
6. Run **Lighthouse** (mobile + desktop) and **DevTools CSS Overview** for
   color contrast, per the course's testing checklist.
