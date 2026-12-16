# Granny's Revenge

One HTML5 game, three targets: browser, Android and iOS.

| Folder | What is in it |
| --- | --- |
| `game/` | The game itself. It runs in a browser as it is. |
| `app/` | The Android and iOS projects (Capacitor 8). `build-www.mjs` turns `game/` into the app's files. |
| `docs/` | The privacy policy (put it online, both stores ask for its address). |
| `store/` | Listing text, store graphics and the answers for the store forms. |

**Publishing: read [PUBLISHING.md](PUBLISHING.md).**

## Build on your own computer

Needs Node 22 or newer. Android also needs Android Studio with JDK 21. iOS needs a Mac with Xcode 26 or newer.

```bash
cd app
npm ci
npm run android   # or: npm run ios
```

Change the game in `game/`, then run `npm run sync` so the apps pick it up. The app build stops with an error if a change in the game breaks one of the app adjustments, so it never ships a half-converted page.

## What the app does differently from the browser

The game checks `window.GR_APP`, which only the app build sets. The browser game behaves as before.

- no ads and no ad SDK; fonts and the networking library are inside the app
- player and room names are generated, not typed, so there is no user-written content to moderate
- bots are labelled BOT
- Settings has a Privacy Policy entry instead of Fullscreen
- invites share a room code instead of a web link
- progress is also copied to native storage, and the Android Back button and haptics work
