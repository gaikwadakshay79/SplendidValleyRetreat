# SVR festival flyers

Everything used to make the New Year 2027 flyers, kept so the next festival starts from here and not from zero. This folder is separate from the website: nothing in it is built or published with the site.

![The New Year 2027 set](examples/new-year-2027.jpg)

## The easy way

Ask Claude in the SVR project: "Make flyers for Holi using the flyers branch", and give it these four things:

1. The festival and its date
2. The starting price, and what the * should say
3. What guests get that day (tick from the list below)
4. Any real photos of the last celebration, if there are some

## How the flyers were made

1. **Facts first.** Price, date and the "price varies" note came from Akshay. For the offerings, Claude listed what other resorts advertise, numbered it, and Akshay ticked what SVR really has.
2. **Looked at other flyers.** Competitor offers and design trends were searched on the web (the exact searches are below).
3. **Picked ideas, not one template.** Each flyer has its own idea (boarding pass, newspaper, neon sign, group chat), with its own font and colours.
4. **Drew each one as a web page.** A flyer is a small web page of 1080 x 1350, drawn with code. No AI image generator was used, so the price, phone number and spellings are exact and can be changed later. The photos are SVR's own.
5. **Made the big gold, foil balloon and disco ball "2027" in 3D** with three.js, saved as transparent pictures.
6. **Took a picture of each page** with a browser, at double size (2160 x 2700), as JPG.
7. **Looked at every flyer at full size** and fixed overlaps, cut-off words and weak contrast. Then made one overview sheet and one zip.

## Making a set for a new festival

1. Edit `event.json`: festival name, date, price, note, offerings, phone. `slug` names the output folder. `big` is the large word (it was "2027"); short words of 3 to 8 letters work best, such as "HOLI".
2. Open `designs.js` and change the lines that only fit New Year. Search, ignoring capitals, for: `Goodbye`, `Hello`, `NOW BOARDING`, `New Year`, `DJ NIGHT`, `NOW SHOWING`, `First sunrise`, `midnight`, `31st`, `31 DEC`, `Next memory`, and read flyers 13 (Marathi) and 14 (group chat) fully. Drop designs that do not suit the festival, and add two or three that belong only to it.
3. Run:

       cd flyers
       npm install
       npm run art       # only when "big" changed: redraws the 3D word
       npm run flyers    # all flyers, an overview sheet and a zip, in out/<slug>/
       npm run flyers 3 12    # only flyers 3 and 12, for a quick look

4. Read the messages. `CHECK` means a headline is wider than the flyer or a file is missing. It cannot see text sitting on top of other text, so **open every flyer and look**.
5. Check the date, the weekday, the price and the phone number on every flyer. Ask a Marathi and a Hindi reader to check those two.

On a computer outside Claude, first run `npm install --no-save playwright && npx playwright install chromium`. The zip step needs the `zip` command (on Mac and Linux; on Windows use WSL).

## What is in this folder

| File | What it does |
| --- | --- |
| `event.json` | Price, date, phone, offerings: the things that change each time |
| `designs.js` | The 21 designs, one block each |
| `lib.js` | Shared pieces: fonts, fireworks, confetti, price, icon grid, footer |
| `render.js` | Turns the designs into JPGs, the overview and the zip |
| `art/` | The 3D words, the script that draws them, and three fonts it needs |
| `icons/` | Fireworks and cake icons. The rest come from the site's `icons/` folder |

Photos are read from `media/originals/` (`dusk-deck.jpg`, `valley.jpg`) and the logo from `public/brand/logo.svg`.

## Searches used

Change the festival and the year, and use them again.

**What others offer**
- `New Year's Eve 31st December 2026 resort camping Panshet Pawna Lonavala party package price per person inclusions DJ bonfire dinner`
- `New Year Eve 2027 Pune`, `Lonavala Pawna Mulshi Karjat`, `Pawna Lake`, each limited to district.in (its event pages carry the real posters)
- Offer pages worth opening: treksandtrails.org, lonavala.wetnjoy.in

**How flyers look now**
- `New Year 2027 party flyer poster design trends typography gold neon retro`
- `graphic design trends 2026 2027 poster event flyer typography trends`
- `resort New Year Eve poster template Instagram India "New Year" 2027 resort stay package flyer`
- `new year party flyers`
- Template galleries: template.net/posters/new-year and template.net/flyers/new-year
- Trend articles: Adobe Express design trends 2027, Jukebox Print 2027 trends

Google image results cannot be opened by Claude. Send a screenshot of the ones you like.

**What we found for New Year 2027 (December 2026):** Lonavala and Pawna events started at ₹999, Treks and Trails was ₹2,199 per adult, Wet'nJoy ₹3,499 plus tax. All six offers compared had a DJ. The common look was a dark night background, gold lettering, fireworks, the logo on top and a row of icons.

## Skills and tools

- [AI Poster & Flyer Designer](https://mcpmarket.com/tools/skills/ai-poster-flyer-designer) (source: github.com/arnavpuri/designskills, `poster-design`). Its layout advice was used: one main focus, clear sizes, check every date and price. Its image generator was not.
- Playwright (browser pictures), three.js (3D words), and fonts from the `@fontsource` packages.

## Offerings to tick

Used for New Year: tent stay, DJ night, live music, bonfire, stargazing, fun games, activities, high tea, midnight celebration, midnight cake cutting, dinner, breakfast, late check-out. Never put alcohol or "bring your own drinks" on a flyer, in words or pictures.

An offering in `event.json` is an icon name and a label. Any file name in the site's `icons/` folder works, for example `barbecue`, `pool`, `waterfall`, `games-room`, `big-screen`, `kids`, `parking`. The icon grid has four in a row for up to 8 items, five for 9 or 10, six for 11 or 12, seven for more.

## What Akshay asked for, so keep doing it

- No tent photo.
- Bright and festive, never dull.
- Strong, different fonts.
- A footer in clear levels: all four WhatsApp numbers largest, two in a row, then the place, then distance and website.
- "onwards" and the * next to the price, with the note under it.
- Many different designs, delivered together in one zip.

Also: use only photos of the real place. The room pictures on the site are 3D drawings and some photos show building work, so neither goes on a flyer.

## Fonts

| Look | Font |
| --- | --- |
| Rich and classic, also has Marathi and Hindi | Rozha One |
| Loud party | Anton, Lilita One, Titan One, Bangers |
| Retro | Shrikhand, Righteous, Pacifico |
| Neon and 80s | Tilt Neon, Audiowide, Mr Dafoe |
| Art deco, newspaper, video game, handwriting | Limelight, UnifrakturCook with Alfa Slab One, Press Start 2P, Caveat |
| All small text | Anek Latin |

Only Alfa Slab One, Anton, Bangers, Bebas Neue, Caveat, Pacifico, Rozha One, Shrikhand and Tilt Neon have their own ₹ sign. In the others the ₹ comes from another font, so look at the price closely.
