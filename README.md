# Ömer Burak English: website project

A small, plain HTML and CSS site (in Turkish) for one-to-one English lessons. Four pages:
Ana sayfa (Home), Dersler (Lessons), Hakkımda (About), İletişim (Contact). It is built so you
can **edit it on Squarespace afterwards** without any technical tools.

## Why plain HTML and CSS (no React, no framework)

Squarespace does not run React, Next.js or any build step. It accepts only its own page
editor, a **Custom CSS** box, and **Code Blocks** (pasted-in HTML). So this project is
written in exactly those pieces. Nothing needs installing to preview it.

## Folder map

```
index.html         Ana sayfa
lessons.html       Dersler ve koşullar
about.html         Hakkımda
contact.html       Tanışma görüşmesi ayarlayın

css/site.css       ALL the site styling  -> goes into Squarespace Custom CSS
css/preview.css    Header/footer for local preview only (never uploaded)
js/preview.js      Phone menu for the local preview only (never uploaded)
images/            Photo placeholders (replace with your photos)

icons/             Iconoir icons used on the site (+ licence)

tools/build-icons.mjs              Puts the icons into css/site.css
tools/export-for-squarespace.mjs   Makes the paste-ready files below
squarespace-export/                Generated. Paste from here into Squarespace.

.claude/skills/    The five design skills you asked for
```

To preview: double-click any `.html` file (best with internet on, for the fonts).

## Colours (your palette)

| Name         | Hex       | Used for                                   |
|--------------|-----------|--------------------------------------------|
| fluffy cloud | `#FDF2E1` | Page background                            |
| grey blue sky| `#D1E2F0` | Soft bands, form, photo background         |
| river green  | `#BEDD93` | Highlighter, accent band, hover            |
| slate black  | `#263129` | Body text, main buttons                    |
| brown        | `#4A2C24` | Headings and card outlines (taken by eye from your palette image's text; change `--ob-brown` if you have the exact value) |

On Squarespace also set the **site background** to `#FDF2E1` (Design > Colors), so the page
matches the sections.

## Where to change things (manual edits)

| I want to change…           | Open                         | Look for                                   |
|-----------------------------|------------------------------|--------------------------------------------|
| Colours                     | `css/site.css`               | Section **2. Design tokens**, `--ob-*`     |
| Fonts                       | `css/site.css`               | Section **1. Fonts** and `--ob-font-*`     |
| Corner roundness / outline thickness    | `css/site.css`               | `--ob-radius-lg`, `--ob-border`            |
| Photo shapes                | `css/site.css`               | Section **7. Images**                      |
| Any wording                 | the `.html` page             | Text between the tags                      |
| Price, email, policies, bio | the `.html` page             | Anything in `[square brackets]`            |

Every section in the HTML starts with a comment explaining what to edit. Search for `[` to
find each placeholder that still needs your real information.

## Photos

There are 10 photo slots, all showing a palette-coloured placeholder for now:

| Page       | Slots                                                        | Shape     |
|------------|--------------------------------------------------------------|-----------|
| Ana sayfa  | 1 wide photo under the headline, 4 topic cards               | 16:9, 4:3 |
| Dersler    | 1 beside the title                                           | 4:3       |
| Hakkımda   | 1 portrait of you, 2 in the "Derslerden kareler" gallery     | 4:5, 4:3  |
| İletişim   | 1 under your contact details                                 | 4:3       |

Photos are cropped to the slot's shape automatically, so any photo will line up. Use photos
at least 1600 px wide (portrait: 800 × 1000 px), and write a short description of each in the
`alt="…"` text.

**Replacing a photo in the local preview:** put your file in `images/` and change the `src`.

**Replacing a photo on Squarespace:** a Code Block cannot read files from your computer, so
the `src` must be a web address. Two ways:

1. Easiest: in the Squarespace editor, use a normal **Image block** in place of that slot.
   You lose the exact outline style but gain Squarespace's image editing.
2. Keep the styled frame: upload the photo somewhere that gives it a web address (for
   example, add it to any Squarespace Image block, then copy the image address from your
   published page) and paste that address into the `src`.

## Putting it on Squarespace

Use a Squarespace **7.1** site. Code Blocks need a Business plan or higher; check yours
under Settings > Billing.

1. Run the export (in a terminal, inside this folder):
   ```
   node tools/export-for-squarespace.mjs
   ```
2. **Styles.** In Squarespace go to *Website > Website Tools > Custom CSS*. Paste in the
   whole of `squarespace-export/custom-css.css` and save.
3. **Pages.** Create four pages with these URL slugs, so the links work:
   `/` (home), `/dersler`, `/hakkimda`, `/iletisim`.
4. **Sections.** On each page, add one **Code Block** per file in the matching folder, in
   number order (`01-…`, `02-…`). Copy everything from the file, paste it in, and make sure
   *Display Source* is off.
5. **Photos.** See "Photos" above.
6. Squarespace's own header, menu and footer replace the preview ones. Set them up the
   usual Squarespace way, with Turkish menu names.

### Booking and the contact form

A Code Block cannot save or email what visitors type, so the preview form is not exported.
On the İletişim page, add one of these under the contact details:

- **Squarespace Scheduling** (recommended for hourly lessons): visitors pick a free time on
  your calendar and it handles reminders. Add it as a *Scheduling Block*.
- **Form Block** (simpler): add fields for name, email, level, goal and preferred times, and
  set it to email you each submission.

### Editing later

- **Wording, quickly:** edit directly inside the Code Block on Squarespace.
- **Colours and fonts:** edit the variables at the top of Custom CSS.
- Keep this project folder as your master copy. If you change a file here, re-run the export
  and paste the new version over the old one.

## Icons and animations

The component sites you listed (shadcn/ui, ReUI, MiniDev UI, Velora UI) are React and Tailwind
libraries, which Squarespace cannot run. So their *ideas* are rebuilt here in plain CSS, with no
libraries and no JavaScript:

| Idea                         | From        | Where on the site                               |
|------------------------------|-------------|-------------------------------------------------|
| Badges with icons            | shadcn/ui   | Home hero: Birebir, Çevrimiçi, 60 dakika        |
| Smooth FAQ open, + turns x   | shadcn/ui   | Dersler page FAQ                                |
| Icon tiles                   | ReUI        | Topic cards (Home), principle cards (Hakkımda)  |
| Lift and photo zoom on hover | MiniDev UI  | Home topic cards                                |
| Endless scrolling strip      | Velora UI   | Home, green strip under the first photo         |
| Cards rising on scroll       | (scroll timeline) | Home, the three steps                     |
| Icon nudge on button hover   | -           | Every "Tanışma görüşmesi ayarla" button         |

All motion is switched off for visitors who ask for reduced motion (the strip becomes a normal
list). The FAQ and the scroll rise rely on newer browser features; older browsers just skip the
animation and show the content normally. Edit them in `css/site.css`, sections 15 to 18.

**Icons** are from [Iconoir](https://iconoir.com) (MIT licence, see `icons/ICONOIR-LICENSE.txt`).
Use one in HTML like this (the name is the file name in `icons/`):

```html
<span class="ob-icon ob-icon--clock" aria-hidden="true"></span>
```

To add an icon: download the Regular SVG from iconoir.com into `icons/`, then run
`node tools/build-icons.mjs`, then `node tools/export-for-squarespace.mjs` and paste the CSS
into Squarespace again. Icons live inside the CSS file because a Code Block cannot hold files.

## Fonts and page-to-page smoothness

- Fonts load from Google Fonts. In the local preview this is a `<link>` (with `preconnect`) in each
  page's `<head>`; for Squarespace the export script adds the same address as the first line of
  `squarespace-export/custom-css.css`. It is deliberately not inside `css/site.css`.
- The preview reserves space for the scrollbar (`scrollbar-gutter: stable` in `css/preview.css`),
  so content does not jump sideways between short and long pages, and pages cross-fade in
  browsers that support it. Squarespace handles page loading itself.

## Phones

- **Menu:** Squarespace provides its own header and phone (hamburger) menu, so the menu you
  see in the local preview (`js/preview.js`, `css/preview.css`) is for previewing only and is
  not exported. In Squarespace, set it up under *Website > Header*.
- **Layout:** on screens up to 640 px wide, `css/site.css` section **18. Small screens** makes
  text, buttons and spacing smaller, puts topic cards and gallery photos two per row, turns
  the three steps into compact number-and-text rows, and shortens the big photos. Below 368 px
  the topic cards go one per row and buttons fill the width. Change the sizes in that section.

## Design notes

- The hero is a lined exercise-book page showing mistakes and corrections, with the
  correction highlighted in river green. It is the one memorable moment.
- Cards, photos and the form share one look: thin brown outline and small rounded corners,
  like the swatches in your palette.
- Text contrast is at least 4.5:1. Keyboard focus is always visible, buttons are at least
  48 px tall, and the highlight animation is off for visitors who ask for reduced motion.
- Responsive from phone to wide desktop.

## Still to decide (needs your information)

Price, cancellation policy, payment method, platform (Zoom or Meet), lesson language, levels
you teach, email address, time zone, your bio, and your photos. All are marked in
`[square brackets]`.
