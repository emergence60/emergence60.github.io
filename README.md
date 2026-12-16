# Emergence: László Barabási at 60

Website for the symposium, March 31 – April 2, 2027, Boston, MA.
Plain HTML and CSS with no build step. What's in the folder is the live site.

## Files

```
index.html        Home
program.html      Program (schedule data at the bottom of the file)
logistics.html    Travel, venues, hotel, weather
organizers.html   Committees (names at the bottom of the file)
favicon.svg
assets/css/styles.css   All styling. Colours and fonts are at the top.
assets/js/site.js       Mobile menu and the code that draws the program and committees
assets/img/             Artwork (960 and 1920 px) and the link-preview image
```

## Updating the program

Open `program.html` and scroll to `window.PROGRAM`. Each session is one line:

```js
{ time: "9:15 – 10:30", title: "Plenary session" },
```

Optional fields:

- `type: "break"` greys the row out (coffee, lunch).
- `note: "..."` adds a line under the title, such as a room or location.
- `dot: "art" | "banquet" | "keynote"` adds the coloured dot.
- `talks: [...]` lists speakers under a session:

```js
{ time: "9:15 – 10:30", title: "Plenary session", talks: [
    { speaker: "Santo Fortunato", title: "Talk title" },
    { speaker: "Another Speaker", title: "Another title" }
] },
```

Mind the commas between items. A missing comma stops the program from showing, so if the page goes blank, check the line you last edited.

## Updating organizers

Open `organizers.html` and edit `window.ORGANIZERS` the same way.

## Other text

The home and logistics pages are written directly in the HTML. Search for the text you want to change and edit it in place.
To do before launch: the invitation-letter deadline on the logistics page is still `[date]`, and the banquet location says TBA on the home, program and logistics pages.

## Publishing on GitHub Pages

1. Create a new repository (for example `emergence`) and upload everything in this folder to its root.
2. Go to Settings → Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`.
3. After a minute the site is live at `https://<your-username>.github.io/emergence/`.

### Custom domain (once you buy one)

1. Under Settings → Pages → Custom domain, enter the domain (e.g. `emergence2027.org`). GitHub adds a `CNAME` file to the repo.
2. At your domain registrar, add the DNS records GitHub lists on that page.
3. When the check passes, tick "Enforce HTTPS".

After the domain is set, change the `og:image` line in each page's `<head>` to the full address
(e.g. `https://emergence2027.org/assets/img/share.jpg`) so link previews show the image on Slack, email and social media.
