---
name: new-client-site
description: Build a new small business demo website from the carinderia template in a new folder. Asks for business name, type, city, colors, phone and Facebook page, fills site.json and menu.json, tests the site in the browser, and commits it.
argument-hint: "[business name]"
disable-model-invocation: true
---

# New client site from the template

Build a demo website for a new client from this template (the folder this skill lives in,
`C:\Users\Yman\carinderia`). Follow `TEMPLATE.md` in that folder: it is the full guide.
Talk to the user in Cebuano (Bisaya) and explain each command in simple words before running it.

## 1. Ask for the details

If the user typed a business name after the command, it is here: $ARGUMENTS

Ask for everything still missing **in one message**, then wait for the answers:

1. Business name (pananglitan: Kuya Ben's Barbershop)
2. Type of business (barbershop, bakery, salon, laundry, carinderia…)
3. City or town (pananglitan: Tagbilaran City, Bohol)
4. Colors: one or two brand colors, as names or hex codes (pananglitan: "dark green and gold")
5. Phone number, or "wala pa" if not known yet
6. Facebook page link, or "wala pa"

Do not guess these six. If an answer is unclear, ask again.

## 2. Pick the folder name

- Name it `demo-<type>-<city>` in lower case with dashes, like the older demos
  (`demo-salon-cebu`, `demo-tutoring-davao`). Pananglitan: `demo-barbershop-tagbilaran`.
- The folder goes in `C:\Users\Yman\`. Tell the user the name before you create it.
- **If the folder already exists, stop and ask.** Never overwrite or delete an existing folder.

## 3. Copy the template

```powershell
robocopy C:\Users\Yman\carinderia C:\Users\Yman\<folder> /E /XD .git .claude /XF PROGRESS.md googlecd*.html *.mp4 usermanagement*.webp *.svg
```

- `/XD .git .claude`: no git history and no Claude settings (or this skill) in the new site.
- `/XF …`: leave out files that belong only to ChaCha or the portfolio, and the food drawings
  (`*.svg`). If the new client is also a food place, you may copy the `.svg` drawings back.
- robocopy exit codes 0–7 mean success (1 = files copied). 8 or more is a real error.

## 4. Fill in `site.json`

Change only `site.json`, `menu.json` and `images/` (the rule in `TEMPLATE.md`).
Keep `index.html`, `style.css` and `site.js` exactly as they are.

- `business`: name, shortName, kicker (`"<City> · <short promise>"`), heroText (1–2 friendly
  sentences that fit the business type), heroButton, pageTitle (≤ 60 characters),
  metaDescription (≤ 155 characters), location, `"language": "en"`.
- `contact.phone`: the real number, with `"phoneIsPlaceholder": false`.
  If the user said "wala pa": `"+63 900 000 0000"` and `"phoneIsPlaceholder": true`.
- Facebook: put the full `https://www.facebook.com/<page>` link in `social.facebook`, and only
  the username part in `contact.messengerUsername` (not the whole link).
  If "wala pa": both `""` (the buttons hide themselves).
- `address`: unknown, so use a placeholder street in the client's city, `"isPlaceholder": true`.
- `hours`: normal hours for this kind of business. Tell the user these are a guess.
- Labels: match the business type (pananglitan `"Services"` instead of `"Menu"`,
  `"Not available today"` instead of `"Ubos na"`, `"Free"` instead of `"Libre!"`).
- `gallery.images`: `[]` (no photos yet, so the Gallery section hides). Do not add photos from
  the internet: real client photos come later (see "Libre nga photos" in `TEMPLATE.md`).
- `fonts`: keep the system fonts (`"googleFontsUrl": ""`) unless the user asks.

### Colors

Turn the user's colors into the 7 keys (`primary`, `primaryDark`, `accent`, `background`,
`backgroundAlt`, `text`, `textSoft`), as described in "Pagpili og kolor" in `TEMPLATE.md`.
Then **check the contrast with a small Python script** (WCAG relative luminance). Each pair
must be at least 4.5:1:

- white `#ffffff` on `primary`
- `text` on `background` and on `backgroundAlt`
- `textSoft` on `background` and on `backgroundAlt`
- `primaryDark` on `background`

If a pair fails, make that color darker and check again. Show the user the final colors and
the contrast numbers.

## 5. Fill in `menu.json`

- 6–10 realistic sample items for this business type, with prices in pesos.
- Every `category` must exactly match a `category` in `site.json` → `menu.groups`.
- Tell the user these items and prices are samples for the demo, to be replaced by the client.

## 6. Check the JSON

```powershell
python -c "import json,sys; [json.load(open(f, encoding='utf-8')) for f in sys.argv[1:]]; print('JSON OK')" C:\Users\Yman\<folder>\site.json C:\Users\Yman\<folder>\menu.json
```

If it fails, fix the line it names before going on.

## 7. Test it in the browser

- Start a local server with the preview tool, never with a plain shell command. If this
  session's `.claude/launch.json` has no entry for the new folder, add one:
  `{ "name": "<folder>", "runtimeExecutable": "python", "runtimeArgs": ["-m", "http.server", "8010", "--directory", "C:/Users/Yman/<folder>"], "port": 8010 }`
  (use the next free port if 8010 is taken). Tell the user you added it.
- Phone width first (375px), then desktop. Check:
  - [ ] The page loads (title is not "Loading…") and shows the right name, city and phone
  - [ ] The Call button is a `tel:` link with the right number
  - [ ] Messenger (`https://m.me/<username>`) and Facebook links are right, or hidden if "wala pa"
  - [ ] Every item in `menu.json` appears, in the right group, with the right price
  - [ ] Placeholder notes show for anything still a placeholder
  - [ ] No red errors in the Console
  - [ ] At 375px the page is not wider than the screen
        (`document.documentElement.scrollWidth <= visualViewport.width`)
- Take one screenshot at phone width for the user.
- Fix any problem in `site.json` or `menu.json` and test again.

## 8. Commit

In the new folder only:

```powershell
git -C C:\Users\Yman\<folder> init -b main
git -C C:\Users\Yman\<folder> add .
git -C C:\Users\Yman\<folder> commit -m "Create demo site for <business name> from the small business template"
```

End the commit message with the attribution lines this session asks for.
**Do not push and do not create a GitHub repository.** Putting the site online is the user's
choice (see "I-publish" in `TEMPLATE.md`).

## 9. Report to the user (in Cebuano)

- The folder path and the commit id
- What is real and what is still a placeholder or a guess (phone, address, hours, menu items, photos)
- The final colors and their contrast numbers
- How to test it themselves: open the folder, run `python -m http.server 8000`, open
  http://localhost:8000, and check at phone size with `F12` → 📱
- Next steps: get real photos, address, hours and prices from the client, then publish
