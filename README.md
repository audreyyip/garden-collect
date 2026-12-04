# Garden of People — mobile prototype

A walking game that mixes Pokémon Go, Pikmin Bloom and Animal Crossing: collect flowers and landmarks on a real map, plant them in your garden, and compare progress with friends.

## Files

| File | What's in it |
| --- | --- |
| `index.html` | The page skeleton: four tabs and a footer |
| `styles.css` | Design tokens (colours, type sizes, gutters) and every component |
| `config.js` | **Your Google Maps key**, start location, distances, XP, secret garden timing |
| `data.js` | Flowers, landmarks, friends, meet ups, shop items, starting progress |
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

To test on your computer: `python3 -m http.server` in this folder, then open `http://localhost:8000`. Location works on localhost, but shaking needs a real phone, so use the **Shake!** button there instead.

## How things behave

- **Tap to walk** (default): tap the map and the avatar walks there. Tap a flower or landmark to walk to it and start collecting.
- **Use my location**: the avatar follows your GPS. You must be within 40 m to collect. If you're more than 3 km from the demo landmarks, they move near you so you can test anywhere.
- **Shake**: works on iPhone (it asks for permission on the first tap) and Android. The **Shake!** button also counts.
- **Secret gardens**: in demo mode, Washington Square Park and Astor Place Cube have one open for 15 minutes after you open the app. Turn demo mode off in map settings (or in `config.js`) to use the real schedule: a 35% chance per landmark per day, open for 30 minutes at 8am, 12pm, 5pm and 8pm.
- **Progress** saves in the phone's browser. Profile → gear → **Reset progress** starts over.
- Friend codes to try: `JULIA5`, `DANI20`, `JUST59`. Group code: `BLOOM1`.

## Paths to a real location-aware app

1. **This web app** (what you have now): works in Safari and Chrome while the screen is on. Fastest way to test.
2. **Add to Home Screen**: same app, full screen like a native app. Still no background location.
3. **Capacitor wrapper**: wrap these same files as an iOS/Android app. You get background location, step counting and real push notifications, and you keep almost all the code.
4. **React Native / Expo**: a rebuild, but the best fit for a Pikmin Bloom-style app that counts walks in the background.
