# Paintings by [Grandma's Name]

A simple website: plain HTML and CSS, plus two small JavaScript files.
Open `index.html` in a browser to see it. No build step and nothing to install.

## Files
- `index.html` is the gallery page: the featured banner, then the grid of paintings.
- `contact.html` is the contact page with the email form.
- `css/style.css` has all the styling. Colours and fonts are at the top.
- `js/gallery.js` is the pop-up viewer (click a painting to enlarge it, use the arrows to browse, Esc to close).
- `js/contact.js` sends the contact form without leaving the page.
- `images/` holds the paintings. The `painting-*.svg` files are placeholders: delete them once real photos are in.

## Before going live
1. Replace every `[Grandma's Name]` in `index.html` and `contact.html`.
2. Add the real paintings (below) and remove the placeholders.
3. Set up the contact form (below).

## Add a painting
1. Put the photo in `images/`, e.g. `images/rose-garden.jpg`. Around 2000px on the longest side is plenty.
2. In `index.html`, copy one `<figure class="painting">` block inside the gallery and change the
   image path (in both `href` and `src`), the `alt`, the title, and the details line.
3. The `<p class="painting-story">` line is optional. It only shows in the pop-up.

## Change the featured painting
Edit the `<section class="featured">` block near the top of `index.html`: the image path (in both places),
the title, the details, and the blurb. If that painting is also in the gallery, "View painting"
opens it in the pop-up viewer.

## Set up the contact form
Static HTML can't send email by itself, so the form uses Formspree, which forwards messages to an inbox.
1. Sign up at https://formspree.io with the email address that should receive the messages.
2. Create a new form. It gives you an endpoint like `https://formspree.io/f/abcdwxyz`.
3. In `contact.html`, replace `YOUR_FORM_ID` with that id (`abcdwxyz`).
4. Send a test message from the live site. Formspree asks you to confirm the first one.

Her email address never appears on the site.
