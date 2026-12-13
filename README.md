# Garden of People — mobile prototype

A walking game that mixes Pokémon Go, Pikmin Bloom and Animal Crossing: collect flowers and landmarks on a real map, plant them in your garden, and compare progress with friends.

## Files

| File | What's in it |
| --- | --- |
| `index.html` | The page skeleton: four tabs and a footer |
| `styles.css` | Design tokens (colours, type sizes, gutters) and every component |
| `config.js` | **Your Google Maps key**, start location, collect range, landmark search, XP, secret garden timing |
| `data.js` | Flowers, hand-picked landmarks, how each kind of real place looks, friends, shop items |
| `map.js` | Google Maps with a pastel style, plus a drawn fallback map |
| `app.js` | Everything else: flows, garden, friends, community, profile |
| `assets/photos/` | Landmark and activity photos (`astor-cube.jpg`, `k-bridge.jpg`) |

The 3D emoji load from Microsoft's [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) repo (MIT licence); see `EMOJI` in `data.js`.

## Run it on your phone

Location and motion only work on a secure (`https://`) page. The easiest way to get one:

1. Put this folder in a GitHub repo, then go to **Settings → Pages**, pick the `main` branch and the root folder, and save.
2. Open `https://<you>.github.io/<repo>/` on your phone.
3. In Google Cloud Console → Credentials, restrict the Maps key to that address (**Websites**: `https://<you>.github.io/*`). Maps keys sit in the page's code, so the restriction is what stops others from using it.
4. On the map, tap the sliders button and turn on **Use my location**.

Netlify Drop (drag the folder onto app.netlify.com/drop) works too.

To test on your computer: `python3 -m http.server` in this folder, then open `http://localhost:8000`. Location works on localhost, but shaking needs a real phone, so tap the flower to shake it there instead.

## How things behave

- **Tap to walk** (default): tap the map and the avatar walks there. Tap a flower or landmark to walk until you're in range and start collecting.
- **Collect range**: you can collect anything inside the dashed circle around your feet: 60 m (`COLLECT_RANGE_M`). Flowers and landmarks inside it glow. With **Use my location** on, the circle grows by up to 20 m more (`GPS_FORGIVE_M`) when your phone says its GPS is fuzzy, so a flower that's really 50 m away still counts. Very fuzzy GPS readings (worse than 100 m) are skipped.
- **Landmarks**: real places near you — parks, gardens, fountains, libraries, bookshops, museums, public art, statues and monuments, places of worship, theatres — looked up on OpenStreetMap (free, no key). Up to 8 within 800 m, spread at least 120 m apart; it looks again after you've walked 500 m. Each kind of place gets its own emoji, colours and secret garden flower (`LANDMARK_KINDS` in `data.js`). The hand-picked Washington Square spots (`LANDMARKS`) still show, with their photos, when you're near them.
- **Exit vs X**: the exit icon (top left) leaves an experience — a flower, a landmark, a secret garden, a collect party. The X closes pop-ups.
- **Shake**: on iPhone the app asks for motion permission the moment you tap a flower, and again on the shake screen if needed. Emoji rain down as you shake. No sensor? Tap the flower.
- **Rewards**: a flower is +50 XP. A landmark is +100 XP, 3 stars and 1 Fairy Dust Fertilizer, plus a bonus the first time you ever visit it. A collect party doubles XP and stars.
- **Garden**: drag a flower up from the toolbar onto the grass, then tap Confirm to plant it. Flowers make stars once a day and wilt after 1 day (common), 2 (uncommon), 3 (rare) or 5 (super rare: the lotus). Tap a flower to see how long it has left. Tap a wilted flower to clear it away — you lose it.
- **Special items** (third toolbar tab): drag onto a flower. Fertilizer = stars again today, fairy = double stars next harvest, mushroom = 50% chance to turn rarer, butterfly/bee = one more harvest from a wilted flower.
- **Edit mode** (pencil button): drag flowers and furniture to move them. Tap a piece of furniture and hit **Put away** to send it back to your bag. Cancel undoes everything.
- **Secret gardens**: in demo mode, the two landmarks closest to you have one open for the hour after you open the app. Real schedule: each day 2 landmarks open one for an hour at a random time between 9am and 8pm. Plant a flower for double XP; tap someone else's flower to see who planted it and **Collect** it — you get their flower plus a surprise box (items you can't buy). You can collect from one person per garden per day.
- **Collect party**: the people button on the map. Search for anyone, invite, and the party starts right away (in a real app they'd confirm first). Copy the party code with the copy button.
- **Friend requests**: following or adding someone sends a request; they have to accept first. In this prototype they accept after a few seconds.
- **Gifts + friendship**: the gift button on a friend's profile (friends only). One exchange per person per day; friendship levels add bonus stars, special items and rare flowers.
- **Achievements**: Profile → badges. Finish a challenge, then tap Claim.
- **Profile outlines**: blue = you, yellow = friends, teal = everyone else. Tap any name or picture in a summary, leaderboard or secret garden to open their profile; Back returns you where you were.
- **Progress** saves in the phone's browser (save key `garden-of-people-v2`, so this version starts fresh). Profile → gear → **Reset progress** starts over.
- Friend codes to try: `JULIA5`, `DANI20`, `JUST59`. Group code: `BLOOM1`.

## Paths to a real location-aware app

1. **This web app** (what you have now): works in Safari and Chrome while the screen is on. Fastest way to test.
2. **Add to Home Screen**: same app, full screen like a native app. Still no background location.
3. **Capacitor wrapper**: wrap these same files as an iOS/Android app. You get background location, step counting and real push notifications, and you keep almost all the code.
4. **React Native / Expo**: a rebuild, but the best fit for a Pikmin Bloom-style app that counts walks in the background.
