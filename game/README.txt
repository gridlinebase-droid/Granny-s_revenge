v210 STORE-READY. The demo wording is gone (title, stamp, credits, corner text).
  * The Android and iOS apps are a separate project (grannys-revenge-app zip) that wraps this folder. The game switches to app behaviour only when window.GR_APP exists,
    which only the app build sets: generated player / room names, BOT labels, Privacy Policy in Settings instead of Fullscreen, room-code sharing, no fullscreen prompt.
    In a browser nothing but the wording changed. Code: GR_APP checks in the online block and source/parts/v207.js.

v209 TITLE: QUICK PLAY is the big red tag again (also Enter / Space); MULTIPLAYER is the first manila tag under it. Code: source/parts/v204t.js.

v208 QUICK PLAY PACING (solo Quick Play only; the 1v1 and the story are unchanged). Code: source/parts/v208.js plus three small edits in hordeTick / the goon AI.
  * START: 3 to 5 goons for the first 30 s.
  * FROM 0:30: squads walk in together from 3 sides (4 after 5:00), with a pistol man and a rifleman among them, every 15 s at first and every 10 s later.
    Gunmen are capped at 2, one more a minute, at most 8. The steady crowd fills back up to the old size by 5:00.
  * GUNMEN (pistol, SMG, rifle) keep most of their gun's reach but stay on screen, step back when she closes in, and keep firing.
    Shotgun, rocket and punching goons behave as before.
v207 AUTO BEAT + FEEL (phone, tablet, desktop). Code: source/parts/v207.js plus small edits in the base game.
  * AUTO BEAT is ON by default: Granny swings, or fires the gun in her hand, at the nearest goon in reach. A manual attack (mouse, Space, the beat stick) wins.
    Turn it off in Settings. Gun auto-fire ranges: ABR in v207.js.
  * BEAT STICK (touch) is OFF by default: turn it on in Settings. It also shows whenever Auto Beat is off, so a touch player can always hit.
  * CONTROLS: the move stick appears under the thumb; DASH / BOMB / VAC (SNATCH in the 1v1) are gunmetal discs that stay clear of the weapon bar.
  * HITS: the POW / WHAM / KAPOW text and the N-HIT COMBO pop-up are gone. A hit is a small star burst with a squash, a kill is a red burst, damage numbers merge
    per goon, full health bars are hidden, "N KILLS!" shows every 25.
  * SOUND: each kill in a streak steps one note up the BGM's scale, the third swing lands with a low thud (and a buzz on phones), soaked-up blood ticks upward.
  * Checked with a hand-stepped copy of the game in headless Chrome. Not checked on a real phone, on a weak PC, or with two real online players.
v206 POSTER landing page + CrazyGames covers
  * The title screen is a one-sheet: a red spray behind a furious Granny (the game's own "fighting" face), drips, a few drops on her, a floor pool, a horde that is only
    pairs of red eyes in the dark (near-black busts with a cold rim), a halftone vignette, and a title lockup: a line above, GRANNY'S in steel, REVENGE dipped in blood
    with drips, a punch line strip, the best-run tag. The big red tag MULTIPLAYER stays the first click. Code: source/parts/v206p.js (window.landing, pzTitle). The art is
    baked once per screen size; per frame it blits two layers, a few cached eye glows and the title (about +0.3 ms CPU against the old landing). Nothing runs in a match.
  * The same primitives (pzSplat, pzDrip, pzGoon, pzEyes, pzLetters, pzHalftone) paint the covers: see ../cover (not part of the game).
  * source/build.ps1 rebuilds index.html from source/parts (v204 ... v206p) and refreshes source/index.src.html. Edit the parts, then run it.
v205: 1v1 starts with a 5-second countdown drawn at Granny's feet (5,4,3,2,1,GO!); the world is frozen meanwhile (update() wrapper + olAfter() in v205m.js).
v205: no edge arrows (kid / home / van badges) in the 1v1: badge() and vanBadge() return in VS.
v205 performance + graphics pass
  * FIXED: a comment I had put on the same line as `perfStep(dt);rushTick(dt);` in hordeTick switched both off (no crowd trimming, no runner rushes, no brute in
    solo Quick Play). They run again. The brute no longer spawns in the 1v1 (it ignored the goon cap).
  * FASTER: a blood stain is baked into a small image as soon as it has finished growing (0.5 s), not after 6 s. Measured in a blood-heavy test scene: drawing the
    stains went from 1.7 ms to 0.3 ms per frame and the whole frame from about 32 ms to 18 ms of CPU time.
  * LOOKS (top quality level only, no extra full-screen pass): soft cached shadows under Granny, goons and kids; blood and sparks fly as short streaks; goons' eyes
    glint on the additive glow layer (nearest 20); the richer screen grade from before. The frame-time controller still lowers resolution and quality first, and
    any quality level above the top puts the old flat shadows and square particles back at once. window.FXOFF = 1 switches the new effects off for a benchmark.
  * SETTINGS: Graphics now cycles AUTO / HIGH / MEDIUM / LOW / POTATO. POTATO = the lowest tier from the first frame, a crowd of at most 20, smaller particle caps and a
    lower start resolution (the controller still adjusts the resolution after that). A 2-core or 2 GB device starts one level lower on AUTO.
  * WINS: lifetime online kills and kids saved are shown on the multiplayer screen and under the result tag (see the WINS note above).
v205 WINS: lifetime online kills / kids saved / matches / won, saved on the device (localStorage 'granny_wins'), shown on the multiplayer screen and under the result tag; a match you leave still counts its kills and kids (not as a win). Code: source/parts/v205m.js.
v205 graphics: a richer cached grade (warm centre, cool edges, darker sky) at the top quality level only; a 2-core / 2 GB device starts a level lower with a smaller crowd. The existing frame-time controller still lowers resolution and quality when frames slip.
v205 title: the big red tag is now MULTIPLAYER (1 v 1); QUICK PLAY is a manila tag next to STORY MODE and WARDROBE. Enter / Space on the title opens the multiplayer search.
v205 - 1 v 1 (MULTIPLAYER RAMPAGE)
  * The screen has ONE action: ONLINE. There is no "play a rival" / practice / host / join button any more.
  * ONLINE looks for another player who pressed ONLINE (public room list, then a 1v1 room of its own). If nobody is joined within
    5 seconds (VSMAX in the online script), a "player found" card shows a bot with a player-style name (vsHuman(): first names + number /
    initial / handle, or a name from the game's own generator) and the battle starts. PLAY AGAIN after a bot match searches again.
  * The goons in a 1v1 now behave exactly like Quick Play goons (no bullet dodging, no kiting, no speed-up in combos): they just
    swarm and beat on both Grannies. Same horde director as Quick Play.
  * No dashing in the 1v1: melee lunges, dodge-dashes, flank runs, side-weaving and the runner sprint rushes are switched off (all gated with !VS in the enemy AI,\n    rushTick and qpKind); goons walk at their normal Quick Play pace.\n  * 1v1 horde size: a fixed cap on the field (8 goons at the start, +1 every 100 s, 20 at the end), refilled one goon every ~1 s; no boss, no runners, no speed ramp\n    (herd / spawn timing in hordeTick, VS branch). Goons walk at their base speed toward whichever Granny is nearest.\n  * 1v1 HUD: no cart / shop (hudBtns, openShop return in VS), no bot icon on the name labels or a Bots button, the comparison bar sits in the top row\n    (vsLay() in v205m.js; on narrow screens it drops to its own row under the two panels), HUD scale is 14% smaller in the 1v1 (fit()), the Leave pill sits under\n    the clock panel, the DOM screens use a font size that follows both width and height.\n  * Searching shows a loading screen (two spinning rings, the YOU / rival tags and a status line that changes), no progress bar.\n  * New look: manila rules tag, rival card with a search bar, comparison bar (you = manila, rival = red), result tag with WINNER stamp.
    Source of the canvas parts: source/parts/v205m.js. The DOM screen CSS is at the end of source/parts/v204.js.
v204 - TOE TAG: NEW LOOK, NEW TITLE SCREEN, NEW GOONS, A DEEPER QUICK PLAY
----------------------------------------------------------------------
LOOK: one cold morgue palette (gunmetal, brushed steel, manila tags, grease-pencil ink). Red is spent only on the live thing: the
 QUICK PLAY tag, wounds, danger, the clock. Condensed stencil type (Big Shoulders Stencil, Barlow Condensed, Covered By Your Grace)
 is embedded in the file, so there are no font downloads. Plates are flat, no glossy gradients, no pill buttons, no drips on panels.
TITLE: every player, new or returning, lands on the title first. One big red QUICK PLAY tag (also Enter / Space), then three manila
 tags (STORY MODE, MULTIPLAYER RAMPAGE, WARDROBE) and small steel plates. The story opening scene now plays when STORY MODE starts.
 The QUICK PLAY tag shows your best survival time once you have one.
GOONS: funeral black clothes, grey skin, red eyes, a toe tag on every belt (red on elites), thinner outlines.
QUICK PLAY: the 20:00 is one line on the clock panel with marks on it:
 - SUPPLY DROP (2:30, 5:30, 10:40, 14:40, 18:00): cookies, ammo for every gun you own, +1 bomb, dropped near Granny.
 - RED TAGS (4:00, 7:40, 13:00, 16:40): a ring of red-tagged goons; drop them all within 42 s for a bonus perk, +60 blood, +25 health.
 - THE BUTCHER (10:00) as before, and FINAL MINUTE (19:00): extra rushes.
 - Five new perks: Aftershock, Last Stand, Ghoul Tax, Second Wind (once per run), Meat Wagon. Perks are dealt as three tags.
 - Best time is saved (localStorage key granny_qp_best) and the result screen is an autopsy tag that shows time of death, what you
   beat, and the next mark to reach.
CODE: the new work is in source/parts/ (v204.js skin + DOM styles, v204t.js title, v204e.js goons, v204q.js Quick Play) and is
 inlined at the end of index.html. It overrides the older functions by name. source/index.src.html is the same file as index.html.
TO TUNE (search v204q.js): QEV = the marks and their times; qeAmbush() = red-tag count and timer (42 s); qeSupply() = what a drop holds;
 PERKS.push(...) = the new perks.
v203 - MULTIPLAYER RAMPAGE: A 1 v 1 VERSUS MODE (QUICK PLAY WITH TWO GRANNIES ON IT)
----------------------------------------------------------------------
NEW BUTTON ON THE TITLE SCREEN: MULTIPLAYER RAMPAGE, right under QUICK PLAY.

WHAT THE MODE IS
 - It is the QUICK PLAY run with a SECOND GRANNY on the same ground: the same town, the same horde director, the same 20:00
   clock, the same gun unlocks (pistol, SMG 0:45, shotgun 1:30, rifle 2:15, rocket 3:00, machine gun 3:45), the same ammo drops,
   the same goon health curve (x0.2 at the start up to x6.2 at 20:00), the same boss walking in with 10:00 left, the same flying
   heads and organs, the same streak badge and the same ground blood that fades in 22-30 s.
 - The ONE difference is why you are there: KIDS. In solo Quick Play there are no kids; here they wander the town, up to 10 at a
   time, and the two of you race for them while the horde comes at you both. Carry a kid into the home circle to bank it, or free
   one out of a van. You can also SNATCH the kid your rival is carrying (tap SNATCH / tap her / press F) - and she can take it back.
 - WHO WINS: the Granny who SAVED MORE KIDS. If both saved the same number, most kills wins; if those tie too, fewest knock-downs;
   a dead-even match is a DRAW. Nobody is "knocked out for good": a Granny who goes down is back on her feet 8 seconds later.

THE COMPARISON BAR
 - A band at the top middle of the screen is the two of you side by side, live:
   * the big bar is KIDS SAVED - your share from the left in green, your rival's from the right in red, with the two counts on it.
     This is the bar that decides the match, so it is the one with the label "KIDS SAVED - WINS THE MATCH";
   * the thin bar under it is KILLS (gold), with "YOU - n kills" and "<rival> - n kills" under it.
 - The panel glows green while you are ahead on kids and red while you are behind.
 - The result screen ends with the same two bars, so you can see at a glance how the match was won.

THE ONLINE BUTTON
 - ONLINE puts you with a RANDOM PLAYER who pressed ONLINE too. It looks for an open 1v1 room in the public room list for about
   4 seconds; if it finds one it joins it, otherwise it opens a 1v1 room of its own and waits about 6 more seconds for somebody to
   knock. There is no lobby to sit in: the battle starts by itself the moment the second Granny is in.
 - IF NOBODY IS ONLINE you are put against a HARD RIVAL instead - a bot that wears a name of the same kind real players get
   (SassyNana42, PeppyMema39...), not "Bot Rosie", so a match against it reads like a match against a person. It plays to win:
   it goes for the kids first (they are what the match is won with), snatches fast and from close range, and shoots much straighter
   than the Practice bots.
 - PLAY A RIVAL starts that same match straight away, with no waiting and no internet.
 - PLAY AGAIN on the result screen starts a fresh 20:00 against the same opponent (online: the host starts it, the other screen follows).
 - The network was switched back ON for this build (ONLINE_SOON=0) and the protocol number is 203, so v203 browsers only share rooms
   with v203 browsers. The 1v1 rooms and the older 5-Granny rooms are kept apart: neither mode can land in the other's room.

WHAT WAS NOT TOUCHED
 - The classic PLAY / STORY run and the solo QUICK PLAY run are unchanged (both were played through again on this build: Story to
   wave 1-2 with its kids and vans, Quick Play the full 20 minutes to "TOWN SAVED!", 7 weapon slots, no kids, same enemy curve).
 - The older 5-Granny Rampage screen (rooms, lobby, Practice) is still in the file and still works, but no button opens it any more:
   MULTIPLAYER RAMPAGE on the title is the 1v1 mode now. HOW TO page 8 was rewritten for it.

TO TUNE (search index.html for "v203")
 - VSFIND / VSWAIT = how long ONLINE looks for a player and then waits for one before it gives you the rival (4 s and 6 s).
 - vsTick() = the versus battle's tick (it keeps CK20, Quick Play's clock, in step with the match clock - every Quick Play curve reads it).
 - hudVs() = the comparison bar on screen; the result-screen bar is in the "VS&&R.length===2" block of the result panel.
 - botify() / vsName() = the rival's name and that it is a hard one; q.hard in botIn() = its kid-first goal, its sharper aim and its faster snatch.
 - TEAM=2 and MAXP=2 while VS is on = two seats. MATCH=1200 in startHost() = the 20 minutes.
 - The ground: a versus battle plays on the QUICK PLAY town (12x11), not the bigger 16x14 online map - see resetWorld().

NOT TESTED HERE
 - The REAL online match. The PeerJS cloud cannot be reached from the sandbox this build was made in (as in every earlier version),
   so the ONLINE button could only be checked up to the point where the network library is fetched, plus its fall-back to the rival.
   Everything else was checked by scripted runs in a desktop browser: a full 20-minute versus battle to the result screen (kids
   spawning and being banked, the goon health multiplier climbing 0.2 -> 5.9, the boss at 10:00 left, waves 1-8, the match ending
   at 0:00 with a winner), the win rule and its tie-breaks, PLAY AGAIN, MAIN MENU, and the screens at 1280x720, 844x390 and 640x400.

v201 - QUICK PLAY RUNS THE FULL 20 MINUTES, TOUGHER GOONS, SLEEK BORDERLESS UI, BLOOD FADES IN ~20-30 s
----------------------------------------------------------------------
 - QUICK PLAY: ENEMIES NEVER STOP COMING UNTIL 0:00. There is no kill target any more (before, the goons ran out after 400 kills and the run could end early). The goons keep arriving the whole 20 minutes and you win by SURVIVING to 0:00 ("TOWN SAVED!"). The number of enemies on the field is exactly the same as in v200 (same cap, same ramp-up); they are not more, they are TOUGHER.
 - TOUGHER WITH TIME: goon health is now a multiplier that grows every minute: about x0.2 at the start (so the first minute is easy), x0.6 at 5:00, x2.5 at 10:00, x4.2 at 15:00 and x6.2 at 20:00 (v200 ended at x1.8). The BOSS shows up at 10:00 and its health is capped at x3.5. Because they are tougher, goons also pay more blood (a x6 goon pays about 2.5x). Damage, speed, the rush runners, brutes and the other kinds are unchanged.
 - HUD: the Quick Play box shows the clock, "N kills" and a bar that fills over the 20 minutes (the 8 threat pips stay). The intro banner says "Survive 20 minutes".
 - BLOOD ON THE GROUND STAYS ABOUT 20-30 SECONDS in Quick Play and Practice / Rampage (was 5 minutes): pools, splats and the blood drops you can collect all fade in 22-30 s. The classic PLAY / Story run keeps its 5 minutes. (Heads and organs already lasted 13-21 s.)
 - SLEEK, BORDERLESS UI: the "AI-made box" look is gone. There are NO outlines or rims on any button, plate, panel, card or bar now. Dark plates are one soft wine-coloured shape with a soft shadow; the red buttons are one clean red shape. A hovered / selected / switched-on button is just brighter and gets a soft red glow (never a border). Corners are rounder (pill-like).
   The only blood left on the UI is a few SLIM DRIPS that run down from the top edge of the bigger buttons and cards (kept clear of the label). The small HUD pieces (health box, weapon slots, buy buttons, tabs) are plain with no drips.
   Also borderless now: the minimap, the HP bars, the player and wave badges, the weapon slots, the touch-screen stick and buttons, the shop window, the level-up cards, the game-over screen. Text and icons keep their dark cartoon outline (that is the art style, not a border).
   Layouts and button hit areas are exactly as before; only the look changed.
 - NOT RESTYLED: the HTML screens of MULTIPLAYER RAMPAGE (rooms, lobby; switched off by ONLINE_SOON in this build) and the LEADERBOARD screen (no button opens it on the title now) keep the older style.
 - TO TUNE (search index.html for "v201"): QHP / QHPB (just under "const qpMin") = the goon health curve and the boss cap (QHP=[.2,2,4] is x0.2 + 2*u + 4*u^2 with u = minutes played / 20); HMAX = how many enemies at once (unchanged); bloodLife() = how long ground blood stays (22-30 s); GUD = 1 drips on, 0 = no drips at all; guDrips() = drip zones, count and length; buPlate() = the dark plate; buRed() = the red button; guR() = how round the corners are.
 - NOT TESTED HERE: real phones and the real online rooms. Checked by scripted runs (a full 20-minute Quick Play run to 0:00, the classic run, Practice, quality levels, every title button) and screenshots in a desktop browser: 1280x720, phone landscape 844x390, phone portrait 390x844.

v200 - ORGANS ONLY NOW AND THEN, AND A BLOOD-DIPPED UI (EVERY PLATE AND BUTTON)
----------------------------------------------------------------------
 - ORGANS ON YOUR SCREEN ARE OCCASIONAL NOW: in battle only ONE part flies at the lens at a time, then there is a pause of 12-20 s before the next one (after a bloater bursts: 6 s). If 40 s go by without one, the next kills have a good chance to throw one, so you still see them. On the title screen one head / organ flies across about every 10-16 s (the first after 7 s). The heads and organs that fly around in the WORLD (kills, blasts) are unchanged.
 - BLOOD-DIPPED UI: every plate and button has the same simple gory look: a thick glossy pour of blood over the top edge, a few heavy drips at the two ends (the label in the middle stays clear), and a face soaked darker. Dark plates get fresh bright blood; the red buttons (QUICK PLAY, NEXT, BACK, BUY, TAKE IT ...) get dark clotted blood on the red.
   Where: the title buttons, HOW TO / AUDIO / SETTINGS / CREDITS / WARDROBE, the pause menu, the shop, the level-up perk cards, the game-over and result panels, and every HUD panel (health, clock / goal box, weapon slots, streak badge, small buttons). HUD panels, cards and shop items get the SLIM version (thin pour, short drips) so the field stays readable.
   Layouts and button hit areas are exactly as before; only the look changed. Classic PLAY / Story gameplay is unchanged (it just wears the new buttons).
 - NOT RESTYLED: the HTML screens of MULTIPLAYER RAMPAGE (rooms, lobby; switched off by ONLINE_SOON in this build) and the LEADERBOARD screen (no button opens it on the title now) keep the older style.
 - TO TUNE (search index.html for "v200"): GSC in screenGib() = pause between screen organs (also the 40 s nudge); LGT in lgTick() = title parts; guSkin() = the pour and drips (band height bh, drip zones zl, drip count nz, drip length); buPlate() = the dark plate; buRed() = the red button; guHang() = the little drip under big buttons. For less blood on the UI: make bh smaller or set nz to 0 in guSkin().
 - NOT TESTED HERE: real phones and the real online rooms. Checked by scripted runs and screenshots in a desktop browser: 1280x720, phone landscape 844x390, phone portrait 390x844.

v199 - QUICK PLAY AT FULL BLAST: FLYING HEADS AND ORGANS, A DENSE FIELD THAT GETS HARDER, A STREAK BADGE, A BLOODY TITLE SCREEN
----------------------------------------------------------------------
Where it applies: MULTIPLAYER RAMPAGE > QUICK PLAY (the online battle), PRACTICE (offline against bots) and the QUICK PLAY button on the title screen (solo horde). The classic PLAY / Story run is exactly as before (no new gore, enemies or HUD pieces; tested).
 - HEADS AND ORGANS FLY: every kill throws the head (with its helmet or punk hair; the body keeps a neck stump) plus hearts, brains, eyes, guts, livers, lungs and spines; blasts and big kills add arms, legs and torsos. Parts bounce, splash blood, make wet sounds and the hearts keep beating where they land.
 - ON YOUR SCREEN: now and then a part is thrown AT THE LENS: it grows, splats on the glass, slides down leaving a trail and fades (v200: now only one at a time and rare, see the v200 notes above; never right on top of Granny).
 - DENSER: more enemies on the field at once (Quick Play cap 36 on phones and weak PCs / 60 on stronger PCs, Rampage waves and caps are bigger, reinforcements come faster, assault pulses are stronger).
 - HARDER WITH TIME: speed, health, damage and spawn rate climb every minute, and the mix changes:
     RUNNERS (fast, red glow) and THUGS from about 1:00, GUNMEN from 2:30, BLOATERS (swollen; they burst into an explosion when killed) from 3:30, HEAVIES from 4:00, SNIPERS from 6:00.
     A RUSH of up to 20 alerted runners from one side about every 40 s (from 1:30, siren + red screen pulse). A BRUTE (huge, tough) about every 2.5 min from 3:00; in the solo Quick Play it drops cookies and 2 bombs.
     In Rampage / Practice the same runners / bloaters / brutes join the goon waves, every minute adds goons, goon health and damage, and the cap grows (online 10-minute battle: up to 38; Practice 20-minute: up to 58).
 - STREAK BADGE (top right under the wave box): the number of kills in a row (the bar runs down in 2.4 s; each kill refills it). Tiers: 5 SLICE & DICE, 10 MASSACRE, 20 CARNAGE, 35 BLOODBATH, 50 APOCALYPSE, 75 ANNIHILATION, 100 GRANNYGEDDON. Every tier-up shakes the screen and plays a rising sting.
   In the solo Quick Play the tiers also pay out: CARNAGE (20) = 5 s of haste, APOCALYPSE (50) = 6 s of rage (more damage), GRANNYGEDDON (100) = 8 s of rage + 8 s of haste + 25 HP. Rampage / Practice get the badge and the sounds only (no free power in the battle).
 - HUD: 8 threat pips and a blood progress bar (kills / 400) in the solo Quick Play box; a red heartbeat vignette when your health is under 30% and while a rush hits.
 - TITLE SCREEN: a blood night. Red sky and a blood moon, blood rain, red fog and lightning, pools of blood on the street with the moon in them, big splatter in the corners, blood running down from the top edge (some drips let go of drops that fall), a heartbeat glow behind REVENGE, a dripping logo, blood spots on GRANNY'S and drips on the buttons. Now and then a head or an organ is thrown across the street.
 - WEAK PHONES: the engine already lowers its quality on slow devices (SETTINGS > Graphics). On Low the gore is lighter (fewer parts, no screen splats), and the title screen's flying parts and ripples are switched off; everything else still works.
 - TO TUNE (search index.html for "v199"): gbCap() = most gore parts at once; screenGib() = how often parts hit the lens; qpKind() / qpBrute() / qpRush() = Quick Play mix and timers; HMAX = Quick Play cap; ARS / ARL = Rampage / Practice waves; RTIERS / RSG = streak tiers and decay.
 - NOT TESTED HERE: real phones and the real online (PeerJS / Firebase) rooms; both were only checked by scripted runs in a desktop browser.

v198 - WORLDWIDE QUICK PLAY LEADERBOARD (live; needs a Firebase config to switch on)
----------------------------------------------------------------------
 - LEADERBOARD screen: new WORLD tab shows the top 100 Quick Play (MULTIPLAYER RAMPAGE) players worldwide, live. Points = kills + 1 per 15 s played (same rank points as before).
 - Every finished battle writes your own row (name, points, kills, online wins, matches). Everybody else's score updates on your screen as it happens.
 - The battle result screen shows "WORLD #n of top 100" next to your rank.
 - SWITCH IT ON: in index.html search for "const FB_CONFIG=null" and paste your Firebase web config (Firebase console > Project settings > Your apps > Web).
   Realtime Database: create one, then set the rules shown in the comment above FB_CONFIG. Without a config the WORLD tab says "not set up yet" and everything else works as before.
 - Limits: the rules let anyone write any row (numbers are range-checked, that is all). Add Firebase Auth to lock each row to its owner.

GRANNY'S REVENGE - 2.5D EDITION
================================
Fastest way: double-click index.html (opens in your browser).
Or run a local server: play.bat (Windows) / ./play.sh (Mac/Linux), then open http://localhost:8080

The game fonts (Google Fonts) and the CrazyGames SDK load from the internet when you are online; offline play works without them (system font fallback).
Keep the voice/ folder next to index.html: the three voice recordings of HOW TO > WATCH INTRO are loaded from voice/voices.js only when somebody watches the intro (without the folder the intro plays silently).
Multiplayer Rampage (the MULTIPLAYER RAMPAGE button on the title screen): rooms of up to 5 people, everybody is a Granny, all kidnappers are bots; host a room or join one from the public list. Its network library (PeerJS) is downloaded only when that screen is opened. PRACTICE (a small button inside that screen) is the same battle offline against bots, and it lasts 20 minutes.

Controls: WASD move, mouse aim, click/Space attack, 1-6 or wheel switch weapon, Shift dash, G bomb, F snatch a kid from another Granny (battles only), E shop, P or Esc pause (the classic PLAY run). The Multiplayer Rampage battles have no pause: their small X Leave button (tap it twice) goes back to the menu.

v197 - QUICK PLAY GUNS AT A STEADY PACE
----------------------------------------------------------------------
 - Start with the pistol; SMG 0:45, shotgun 1:30, rifle 2:15, rocket 3:00, machine gun 3:45.
 - Dropped guns (ammo, only for guns you have): at most one every 12 seconds.
 - To change the pace: QGSEC and QDSEC in index.html. Classic PLAY and Multiplayer are unchanged.

v194 - LEVEL UP + POWER-UP EVERY 2 MINUTES
----------------------------------------------------------------------
 - Kills no longer give XP. Every 2 minutes of real game time each Granny gains 1 level and its power-up.
   Classic PLAY / Quick Play: the pick-1-of-3 cards open at 18:00, 16:00 ... 2:00 left (level 10 by the end).
   Multiplayer / Practice: no pause, so each Granny gets an instant power-up with a label over her head.
 - The XP bar is now a "POWER-UP IN m:ss" countdown. Free guns still unlock by level (pistol at 2 min ... missile at 10 min).
To change the interval: LVSEC=120 (seconds) in index.html.

v188 - THE OFFLINE GAME IS BACK EXACTLY AS IT WAS (v184), PLUS A 20:00 CLOCK (look for "v188" in the corner of the title screen)
--------------------------------------------------------------------
WHAT WENT WRONG IN v185-v187: "remove all the cinematography and pause buttons" was meant for the new 5-Granny battle ground, but it was applied to the WHOLE game. The classic PLAY run lost its
opening scene, the intro cutscene and its voices, the boss cinematics, the slow motion and the pause screen. All of it is back.

THE CLASSIC (OFFLINE) PLAY RUN IS v184 AGAIN
 - Back: the opening scene for a brand-new player, HOW TO > WATCH INTRO with your three voice recordings (the voice/ folder is back in this zip), the boss intro / rage / death cinematics with their
   black bars, the slow-motion kill cams, the pause button in the top bar, P / Esc, the automatic pause when the tab loses focus or the phone is held upright, the pause screen (RESUME, OPTIONS,
   SETTINGS, SAVE & QUIT), the cutscene web fonts, and the old HOW TO texts (P / Esc pause, the pause / shop buttons).
 - How it was done: the v185 removal was UNDONE mechanically (every removed piece put back byte for byte, not rewritten by hand). Of the 602 functions of v184, 563 are identical in this build; the 39 that
   differ are only the v185-v187 features (ranks, battle counters, snatch) and the clock; ALL 105 cutscene / cinematic / slow-motion functions are identical.
 - It was also PROVEN by playing: a differential test runs the real v184 file and this build side by side with the same town, the same random numbers and the same scripted inputs (60 s and 90 s runs,
   the wave 6 and wave 11 bosses with their intro, rage and death cinematics, the opening scene of a new player, a slow-motion blast among 14 goons) and compares the player, every enemy, every kid,
   the vans, the wave, score, kills and the cinematic state at 61 to 271 checkpoints per run. Result: identical in all six runs.
 - Waves, enemies, bosses and balance are exactly as in v184. The waves already get bigger without any limit (goons per wave: wave 2 = 8, wave 10 = 27, wave 20 = 52, wave 30 = 77), every 5th wave from
   wave 6 brings the boss (tougher each visit), and every wave is harder - nothing was flattened.

THE 20-MINUTE CLOCK (the only new thing in the classic run)
 - A small clock under the wave box counts down from 20:00 ("19:58 LEFT"). It runs ONLY while the game really runs: it stands still in the pause screen, in the shop, while you choose a level-up perk,
   on the get-ready screen after CONTINUE, and during the opening scene and every cutscene / boss cinematic (it is tested in all of these).
 - It is SAVED with the run: SAVE & QUIT, then CONTINUE gives back the time that was left. A save made by an older version (no clock in it) starts a fresh 20:00.
 - In the last minute the clock turns red and pulses (faster in the last 10 s). At 0:00 the run ends and the usual result screen opens, headed TIME'S UP! in gold instead of GRANNY'S DOWN!
   ("The 20 minutes are up. Granny held out!"). Kills, wave, score and level are shown as always, the blood is banked, the run counts for the rank points and the leaderboard, the saved run is erased
   as after any game over, and PLAY AGAIN starts a new 20:00.
 - If you would rather let the run go on after 20:00 (the clock only as a target), or want another length, it is one number: CK20 / 1200 in the main script (search for "CK20").
 - HOW TO > THE RULES has a 7th line that tells the player about it.

WHAT WAS KEPT FROM v185-v187 (you asked for these)
 - The rank bar under the kill counter and the rank line on the result screen, the profiles and the leaderboards (offline and online), the MULTIPLAYER RAMPAGE button, Practice, SNATCH, the online
   protocol 187 (rooms of v187 and v188 browsers are the same protocol, nothing online changed).
 - The BATTLES (Multiplayer Rampage rooms and Practice) have NO cutscenes and NO pause, exactly as asked: no pause button in their top bar (shop / kids only), P / Esc and a lost window focus do
   nothing to them, no slow motion, no boss cinematics; their small X Leave button stays. This is tested too (a Practice battle shows no clock, has no pause, its shop button works).
 - The small X Leave button that v185 put into the classic run is hidden there now (the pause screen has SAVE & QUIT again).

Tests (v188): side-by-side test of the classic run against the real v184 file (same town, same random numbers, same inputs: plain play x2, wave 6 and wave 11 boss with intro / rage / death cinematics, new-player opening scene, slow-motion blast) 10/10 identical;
20:00 clock suite 38/38 (starts at 20:00, counts real game time, stands still in pause / P / Esc / lost focus / shop / perk choice / boss intro, rage and death cinematics, SAVE & QUIT + CONTINUE keeps the time, old or broken saves start a fresh 20:00, TIME'S UP at 0:00 with the save erased and the run recorded, PLAY AGAIN resets, normal game over still says GRANNY'S DOWN, waves keep growing to wave 30, a Practice battle shows no clock and has no pause button but a working shop button);
screenshots of play, last-minute clock, TIME'S UP and HOW TO at 844x390, 667x375 and 1280x720. The online / battle / fuzz suites of v187 are re-run on this very file after this zip was handed over (their results are in the message that came with it).

v187 - SNATCH: A GRANNY CAN TAKE THE KID ANOTHER GRANNY CARRIES (AND THE OTHER WAY ROUND). PRACTICE LASTS 20 MINUTES AND KEEPS GETTING HARDER (look for "v187" in the corner of the title screen)
--------------------------------------------------------------------
SNATCH (online rooms and Practice; the classic PLAY run has no other Grannies, so it has no snatch)
 - Stand next to a Granny who is carrying a kid (within about 80 px) with your own hands free and the SNATCH button lights up. Tap it, or TAP THE GRANNY who carries the kid, or press F on a computer: the kid
   jumps to you and you carry it. It works on people and on bot Grannies, in BOTH directions: they can snatch from you too, so keep moving and use DASH.
 - On a phone the button is in the right-hand column above DASH and BOMB (the slot VAC uses in the classic run). It is dim while nobody is in reach, blinks when you can snatch, and shows a short cooldown wheel.
   In the world a dashed ring and "TAP TO SNATCH" (computer: "F = SNATCH") mark the Granny you can take a kid from. Tapping the Granny does not start an attack.
 - Fair-play rules (so it stays a game of chasing and not of endless stealing):
   * A kid that has just changed hands is PROTECTED (a pale ring under it): 1.2 s the first time, 0.7 s longer every time it changes hands again, at most 3.6 s. A kid dropped on the ground or picked up fresh starts over.
   * Nobody can be snatched from while she is DASHING (a dash is about 0.2 s), while she is knocked out, or while she is close to the home yard (about 185 px around the home circle: the last stretch to home is safe),
     so nobody can steal a kid and bank it in the same moment.
   * One kid at a time: you cannot snatch while you carry a kid, and your own snatch has a 0.7 s cooldown. If two Grannies snatch in the same instant exactly one of them gets the kid.
   * Whoever carries the kid home (or into the home yard) gets the point.
 - The host decides every snatch (clients only send the press, as a counter, the same way as the bomb). A person on the network is forgiven 28 px of lag: a snatch that was in reach on her screen still works.
 - BOT GRANNIES snatch too. Each bot has its own mood (some like to snatch, some leave you alone), reacts after a short moment instead of instantly, never steals inside the home yard and only chases a carrier when its own hands are free;
   a bot that carries a kid dashes away from a Granny who gets close.
 - HOW TO PLAY page 8 and the YOUR JOB card (a SNATCH tile instead of EMPTY SEATS; the controls line names the SNATCH button / F key) explain it. Online rooms show their protocol number 187 now: a v186 browser gets the
   message "This room runs another version of the game. Reload the page..." instead of a room where it could not snatch.

PRACTICE IS 20 MINUTES NOW (the offline Rampage: you + bot Grannies; online rooms stay 10:00, exactly as in v185 / v186)
 - The clock starts at 20:00 and the WAVE number in the top-right badge counts up every minute: 1, 2, 3 ... 20. Every minute a new wave arrives ("WAVE n!" over your Granny, and the reinforcement siren) and everything below grows;
   nothing flattens out any more (in v186 the table stopped growing at minute 10):
   * a REINFORCEMENT group walks out of a van every minute, a bit bigger each time (2 + minute/2 kidnappers) and already alerted;
   * the crowd allowed on the field grows by one kidnapper every 40 seconds (every 45 s online): 9 at minute 1, 20 at minute 8, 29 at minute 14, 36 at minute 19, 38 at the end
     (in a 20-minute soak with five bot Grannies fighting back, 11 kidnappers were out at minute 1 and 40 at minute 19; up to 46 can be out while a reinforcement group walks out);
   * a BRUTE (a huge mini boss) every 2 minutes (2:00, 4:00 ... 18:00), TWO at a time from 12:00;
   * kidnappers hit harder: x1.12 at minute 1, x2.2 at minute 10, x2.9 at minute 19 (HP, skill and the elite chance keep rising with the wave number all the way to 20);
   * heavy, rocket and sniper gunners get more common after 10:00 and again after 14:00;
   * ASSAULTS (half of the crowd marches on the Grannies at once) get closer together: every 26 s at the start, every 8 s from minute 13 (soak test: 2 assaults per minute early, 7-8 per minute late).
 - The late game is no heavier to DRAW than the old minute 9 (it is the same size of crowd on screen, only meaner): measured in the test browser without a graphics card, update + draw took 7.7-9.7 ms per frame at minute 19 against 8.6-8.9 ms at minute 9 (two runs), and on a CPU slowed 4x both ran at the same frame rate.
 - The match still ends only when the 20:00 clock runs out; PLAY AGAIN starts a fresh 20:00 battle at wave 1. A Practice match counts for the offline leaderboard as before (it is longer, so the time played grows faster).
 - The classic PLAY run was not changed in v187 (since v188 it has its own 20:00 clock, see the v188 section; its waves already got bigger without a limit).

ONLINE FIXES FOUND WHILE TESTING
 - A press counter (bomb, snatch) is now measured from the FIRST message of a seat. Before, a person who took over a Granny that somebody else had used (late join, or the same person coming back) could find that her first
   few bomb throws did nothing, because the Granny still remembered the old counter.
 - Presses made while a Granny is knocked down are thrown away now. Before, a SNATCH or BOMB press made while she was down (by her, or by a person on the network) stayed queued and fired by itself the moment she
   got back up: a surprise bomb or a surprise snatch. (Found by the rule checker below; a test now fails on the old behaviour and passes on the new one.)
 - A FULL room no longer says "room is full" to somebody whose own old link is dead. When a page was reloaded (or a phone fell asleep) the host kept that dead link's seat for about 10 s, so coming straight back
   to a 5-person room failed. A seat that has been silent for 4 s (live players talk to the host at least every 1.2 s) now goes to the person who knocks; a live player's seat is never taken.
 - The bots' private snatch numbers are not sent in the snapshots (smaller messages).

COMPATIBILITY, AND WHAT COULD NOT BE TESTED HERE
 - The online protocol number is 187 now (was 185): v187 browsers only share rooms with v187 browsers; an older one is told to reload. (A saved copy of the page in a browser can be old: reload with Ctrl+F5.)
 - The real PeerJS cloud cannot be reached from the sandbox where the game was built. Everything online was tested on a SIMULATED PeerJS network (host + clients in separate browser pages).
 - "Completely bugless" cannot be promised by anybody; what was done is listed in the test list below, and the whole online path (carry / snatch / deliver / leave / join / host leaving) is checked by a rule checker that runs while
   people and bots play: no kid may be in two places, no Granny may carry two kids, scores on every phone must equal the host's, nothing may become NaN.
 - THE LEADERBOARDS STAY ON EACH DEVICE (the game has no server of its own); the ONLINE tab lists the people you met, it is not a worldwide board.

Tests (v187): every older suite passed on the first v187 build and is repeated on this zip: title menu and saves 17/17, profiles + leaderboards 50/50, touch controls 54/54, pages 27/27, room flow 49/49, reconnect races 18/18, layout sweep 137/137,
online rooms 42/42 + 17/17, a full 5-person room at minute 8 11/11 (60 fps host, 4 KB snapshots), hub failover 6/6.
New in v187: snatch rules offline 31/31, snatch online (host + client + late joiner on the simulated network) 19/19, snatch on a phone (2 screen sizes) 14/14, 20-minute Practice soak (waves 1-20) 28/28, late-game frame cost 4/4,
presses made while knocked down 13/13 (fails on the old behaviour), a full room with a dead link 13/13 (fails on the old behaviour), junk network messages thrown at the host 11/11.
THE ONLINE RULE CHECKER: a host and 3-4 people on the simulated network play a real battle while a chaos monkey pushes: random moves, attacks, dashes, bombs and SNATCH presses on every screen, snatch races and chains of up to 13
snatches of one kid, knock-downs, teleports, kids dropped or handed out, people quitting / reloading / crashing / coming back, latency spikes, a full room of 5. After EVERY step: each carried kid has exactly one carrier and everybody
agrees about it, no Granny carries two kids, nothing is NaN / Infinity, nothing leaves the map, scores never go down, seats = players, and every 2-3 s each phone's view must equal the host's; snapshots must keep arriving.
At the end: the result screens, BACK TO ROOM, a second battle, and the host leaving. Six long runs (200-240 s, about 3,500 random steps, about 390 snatches) and a 20-minute Practice run to wave 19 (about 120 snatches): no violation in the final build.
The checker was itself tested on 5 deliberately broken copies of the game (a kid in two hands, a leftover carry counter, a wrong view on the phones, a NaN, stale protection): it caught all 5.

v186 - MULTIPLAYER RAMPAGE: ONE BUTTON, ROOMS ANYONE CAN HOST OR JOIN, A "YOUR JOB" BRIEFING, RANDOM NAMES THAT ARE ADDED TO THE LEADERBOARD BY THEMSELVES (look for "v186" in the corner of the title screen)
--------------------------------------------------------------------
THE TITLE SCREEN
 - SOLO BATTLE and PLAY ONLINE are gone. There is ONE button for the battle now: MULTIPLAYER RAMPAGE (its outline pulses so it is easy to find). The battle itself is exactly the v185 battle:
   up to 5 people play the Grannies, empty seats are bot Grannies, every kidnapper is a bot, one 10:00 clock, the Granny who saved the most kids wins.
 - PLAY (the classic wave run), HOW TO PLAY, LEADERBOARD, OPTIONS and the other buttons are as before.

THE MULTIPLAYER RAMPAGE SCREEN (made of plain HTML, so it re-lays itself out at once when the phone is rotated or the window is resized)
 - NAME CHIP at the top-left: your name (made for you, see NAMES below). The pencil lets you type another one, the dice gives a new random one.
 - QUICK PLAY: joins the best open public room, or opens a public room for you when there is none.
 - HOST A ROOM: the room opens at once and you are in its lobby. Friends join with the 5-letter code, with the INVITE button (copies a link that opens the game straight in your room) or from the public list.
 - JOIN: type a room code, tap JOIN.
 - OPEN ROOMS (the public list, live): each row shows the room name, how many of the 5 Grannies are in (dots and n/5) and WAITING / IN BATTLE / FULL. Tap a row to join. A room that is already in a
   battle can be joined too (you take a bot Granny's seat); only FULL rooms are locked. Rooms with a free seat are listed first, waiting rooms before rooms in a battle, fuller rooms first. The list refreshes by itself, the arrow button refreshes it now.
 - THE LOBBY: the 5 Granny seats (people - you are marked YOU, the host has a crown - bot Grannies and open seats; the host can add or remove bot Grannies with + BOT / x), a YOUR JOB strip, and for the HOST
   the room settings: list the room publicly or keep it private (code / invite link only), the room name and the maximum number of players. The host starts the battle (START BATTLE); everybody else sees
   "Waiting for the host to start". INVITE copies the link / code. LEAVE (top-left) leaves the room.
 - PRACTICE (a small button under JOIN): the old Solo Battle - offline, you + bot Grannies + bot kidnappers, no internet needed, and it never touches the network (a slow or failed download of the network library cannot interrupt it). It is also offered inside the screen when the network cannot be reached
   (no internet, blocked library): "Can't reach the game server - TRY AGAIN / Practice offline instead". If you would rather have no offline button in this screen, say so and it is gone.
 - RESPONSIVE: checked from 320x568 up to a desktop window, portrait and landscape (phone landscape is the main case); every button is at least 32 px high; on a small screen the lobby is one scrolling
   column with the START / INVITE bar always in reach.

YOUR JOB (the briefing before the battle)
 - The first time you open the Rampage screen a card tells you the job in a few short lines: SAVE THE KIDS (walk into a loose kid and carry it home), EMPTY THE VANS (stand next to a van for about 2 seconds
   to free every kid inside), GET ARMED (you start with only the wand; guns, bombs and cookies lie on the ground), BEAT THE OTHER GRANNIES (10:00, most kids saved wins, a tie goes to the most kills),
   STAY ALIVE (the kidnapper bots get tougher every minute; a knocked-out Granny drops her kid and gets up again after about 8 seconds), EMPTY SEATS ARE BOT GRANNIES, and the CONTROLS for the device you are on.
   GOT IT, LET'S GO closes it and it is not shown again by itself (localStorage "granny_brief"). The YOUR JOB buttons (Rampage screen, lobby strip) bring it back at any time.

NAMES AND THE LEADERBOARD
 - NOBODY HAS TO TYPE A NAME. The first time the game runs a player profile with a random name (like SassyNana42, at most 12 characters) is made, and it is ADDED TO THE LEADERBOARD BY ITSELF the moment you start
   your first game of any kind: a classic run, a Practice battle or an online battle. Until then the OFFLINE tab shows a faint "Not ranked yet" row for you.
 - Change it whenever you like: the pencil / dice on the Rampage screen, or RENAME in the OFFLINE tab of the leaderboard (a name box with a dice for a new random name; Enter saves, Esc cancels, 12 letters / digits).
   NEW PLAYER on the leaderboard makes one more profile with a random name at once (no typing).
 - OFFLINE tab: WINS = your Practice wins + your online wins. ONLINE tab: everybody you met online - every person in the room is entered there when the battle starts.
 - HOW TO PLAY has a new 8th page: MULTIPLAYER RAMPAGE.

OPTIONS PAGES IN PORTRAIT
 - AUDIO and SETTINGS now use ONE column of big buttons when the phone is held upright (they were two small columns); in landscape they look as before.
 - The LEADERBOARD, HOW TO PLAY and CREDITS pages are still the landscape pages scaled to the screen width, so they stay small in portrait (the game is meant to be played in landscape).

COMPATIBILITY, AND WHAT COULD NOT BE TESTED HERE
 - The online protocol number is still 185. The lobby message gained two OPTIONAL fields (the player id and the "public" flag), so a v185 browser and a v186 browser can still share a room.
 - The real PeerJS cloud cannot be reached from the sandbox where the game was built. Everything online was tested on a SIMULATED PeerJS network: host, join by code and from the list, quick play,
   joining in the middle of a battle, leaving, the host leaving, a full room of 5, the room-list directory failing over to another hub, the network library blocked, a host running 4x slower.
 - THE LEADERBOARDS STAY ON EACH DEVICE (the game has no server of its own); the ONLINE tab lists the people you met, it is not a worldwide board. Say so and a worldwide board (Firebase or similar) can be added.
 - The enemy difficulty was tuned with bot Grannies only; with five real people in a room it may feel easier or harder.
 - RE-ISSUED v186: the first v186 zip could throw a Practice battle you had just started back to the Rampage screen when the network library finished failing (or loading) a few seconds later. Fixed: a Practice
   battle now ignores the network library completely (new test file t_race186, see the tests below). The version label in the game is still "v186".

Tests (v186): classic run + title menu (one MULTIPLAYER RAMPAGE entry, no SOLO / PLAY ONLINE) 17/17, practice battle soak (10 minutes of game time) 20/20, phone touch (3 screen sizes, real taps) 54/54,
profiles + random names + automatic listing + leaderboard 50/50, Audio / Settings pages in portrait and landscape 27/27, Rampage flows (briefing, invite link, public room list, library blocked) 49/49,
layout sweep (17 screen sizes x 8 views, nothing cut off or overlapping, taps >= 32 px) 137/137, online rooms 42/42, lobby / failure paths 17/17, full room of 5 at the hardest minute 11/11
(host about 58 fps, about 54 KB/s per player), room-list directory failover 6/6, network-library race tests (library failing or arriving slowly while Practice / Host is tapped) 18/18.

v185 - ONE BATTLE: 5 GRANNIES, ALL KIDNAPPERS ARE BOTS, THE MOST KIDS SAVED IN 10 MINUTES WINS. RANKS AND LEADERBOARDS. NO CUTSCENES, NO PAUSE (look for "v185" in the corner of the title screen)
--------------------------------------------------------------------
(SINCE v186 THE TITLE SCREEN HAS ONE MULTIPLAYER RAMPAGE BUTTON INSTEAD OF SOLO BATTLE + ONLINE - SEE ABOVE. THE BATTLE RULES, THE ENEMY DIRECTOR AND THE RANKS BELOW ARE UNCHANGED.)
(SINCE v188 "NO CUTSCENES, NO PAUSE" HOLDS FOR THE BATTLES ONLY: THE CLASSIC PLAY RUN HAS ITS CUTSCENES AND ITS PAUSE BACK - SEE THE v188 SECTION AT THE TOP.)
THE BATTLE (online and offline use the very same one)
 - ONLY GRANDMAS ARE PLAYED BY PEOPLE. There is no kidnapper player any more: every kidnapper is a bot. A room has 5 Granny seats (up to 5 people); seats nobody takes are played
   by bot Grannies, so a battle always has 5 Grannies. A person who joins (also in the middle of a battle) takes a bot's seat, and a bot takes it back when she leaves.
 - ONE BATTLEGROUND, ONE CLOCK: the 10:00 clock runs the whole battle and nothing ends it early. Everybody plays against everybody: the GRANNY WHO SAVED THE MOST KIDS WINS.
   A kid counts as saved when you carry it home or free it from a van (standing at the van frees every kid inside). Ties: more kills, then fewer knock-downs;
   Grannies still tied win together; if nobody saved a kid nobody wins.
 - RECURRING, GETTING-HARDER ENEMIES (the "enemy director" in the main script, arenaTick / arenaGoon, constants in ARN): the crowd grows every 45 seconds, tougher kinds join as the
   minutes pass (gunners, heavies, snipers, rocket gunners, elites), a REINFORCEMENT group (alerted, hunting Grannies) comes out of a van every minute, a BRUTE (a huge mini boss that drops
   cookies and a bomb) arrives at 2:00 / 4:00 / 6:00 / 8:00, an ASSAULT every 12-26 seconds sends half of the goons after the Grannies, and every enemy hits 12% harder for each
   minute that has passed. The vans keep sending kidnappers all the time, so there is always something to fight.
 - Same as v184: nobody starts with a gun (Grannies start with the WAND), guns / bombs / cookies lie on the ground, 3 vans, the big online map, Grannies carry kids at 82% speed.
 - While you play you see the live RANKING of the 5 Grannies under the mini-map (kids saved + kills, you are lit up, bots are marked "(bot)") and your place ("YOU #2 - SAVED 7") in the top bar.
   When the clock runs out the result screen lists all five Grannies (kids saved, kills, knock-downs) with the winner on top.
 - SOLO BATTLE (new button on the title screen): the same battle offline - you + 4 bot Grannies, 10 minutes, no internet needed. PLAY AGAIN starts the next one at once.
   PLAY still starts the classic wave run (shop, bosses, Grandpa) exactly as before; say so if you want BATTLE to be the main PLAY button or the classic run removed.

RANKS AND LEADERBOARDS (LEADERBOARD button on the title screen)
 - Every player on a device has a profile: name, kills, play time, kids saved, wins. RANK POINTS = kills + 1 point for every 15 seconds played, in the classic run AND in the battles.
   Ranks: Fresh Granny 0, Tea Sipper 120, Cookie Baker 400, Cane Fighter 900, Street Guardian 1800, Van Crusher 3200, Legendary Granny 5500 points (TIERS at the top of the profile code).
 - OFFLINE tab: the profiles of this device ranked by points, with kills, play time, solo-battle WINS and points. Tap a row to play as that profile, NEW PLAYER adds one,
   RENAME changes the name (12 letters / digits). Under the list: your rank, points to the next rank, total wins offline and online.
 - ONLINE tab: everybody you met in online battles (matched by their saved player id, bots are not listed): WINS, MATCHES, KIDS SAVED, KILLS. Your own online wins are in your row.
 - The classic HUD shows your rank and its progress bar under the kill counter; the game-over screen shows your rank line; the battle result screen shows the rank footer with your wins.
 - The boards are saved on the device (localStorage "granny_prof" and "granny_lbo", also in the CrazyGames cloud data when it is there) and survive restarts.
   THEY ARE NOT A WORLDWIDE BOARD: the game has no server of its own. A global leaderboard needs a small backend (for example Firebase) - say so and it can be added.
   To reset every rank: clear the site data of the page (or delete those two keys).

NO CUTSCENES, NO PAUSE - NOW ONLY IN THE BATTLES (v188 brought all of it back for the classic PLAY run; the lines below describe v185)
 - The opening scene, the intro cutscene (and its voice recordings: the voice/ folder is gone, the download is smaller), the boss cinematics and the slow-motion / black-bar effects are removed.
   The game starts at the title screen: PLAY is one tap. HOW TO PLAY is still there.
 - Pause is gone in every mode: no pause button, no P / Esc pause, and the game does not pause when the tab loses focus. The shop still opens with its button or E.
 - A small X LEAVE button (under the wave box) is kept so a run or battle can still be left: the first tap only asks ("Tap again to leave"), the second tap leaves
   (a classic run is saved for CONTINUE; a battle just ends for you and a bot takes your seat).
 - Only three web fonts are loaded now (Anton, Bangers, Fredoka); the cutscene fonts are gone.

ONLINE
 - Rooms hold up to 5 people. The public room list says "n/5 Grannies". v185 rooms and v184 rooms are different (a version check tells the player to reload when the versions differ).
 - Not testable here: the real PeerJS cloud (this sandbox cannot reach it). Everything was tested on a simulated PeerJS network: host / join / quick play / room list / late join / leaving /
   host leaving / full room / wrong version / failure paths, a full room of 5 people at minute 8 (30 enemies) and a host running 4x slower.

Tests (v185): classic run 15/15, solo battle soak (10 minutes of game time) 20/20, profiles + ranks + leaderboard + Leave 43/43, phone touch (3 screen sizes) 42/42,
online rooms 37/37, full room of 5 at the hardest minute 11/11 (also with the host CPU slowed 4x), lobby / failure paths 17/17.

v184 - ONLINE MULTIPLAYER IS ON: 5 GRANNIES vs 5 KIDNAPPERS, 3 VANS, A BIGGER MAP, ROOMS THAT OPEN AND JOIN AT ONCE (look for "v184" in the corner of the title screen)
--------------------------------------------------------------------
(SINCE v185 THE ROOMS ARE GRANNIES-ONLY, ALL KIDNAPPERS ARE BOTS AND THE WIN RULE IS "MOST KIDS SAVED IN 10 MINUTES" - SEE ABOVE; THE REST OF THIS SECTION IS HISTORY)
The "coming soon" sign is gone. ONLINE on the title screen: HOST A ROOM, JOIN with a 5-letter code or from the public list, or QUICK PLAY
(joins the best open room, or opens a public room for you when there is none). A room holds up to 10 players.

THE MATCH
 - 5 GRANNIES vs 5 KIDNAPPERS. Seats nobody takes are played by bots (the host can add / remove bots in the lobby; each team has 5 seats).
   When a person joins (also in the middle of a match) they take a bot's seat; when they leave, a bot takes it back.
 - 3 VANS (west, east and south). Home, the safe zone, is in the north. THE ONLINE MAP IS BIGGER: 16 x 14 blocks (4800 x 3640), about 1.7x the offline map.
   The offline map and the offline game are unchanged.
 - POWERS ARE THE SAME as before: health, speed, damage, combos, dash, level perks. Nothing was re-balanced.
 - NOBODY STARTS WITH A GUN. Grannies start with the WAND (her stick: same swing, same 3-hit combo), kidnappers with a KNIFE (the old goon melee, shown as a knife in
   the hand and on the weapon bar, same damage and combo). The shop / level-ups online give upgrades only, no guns.
 - GUNS AND BOMBS LIE ON THE GROUND. Up to 28 pickups are spread over the map and refilled every ~3 seconds, never at home or at a van:
   pistol, SMG, shotgun, rifle, rocket launcher, BOMBS and cookies. Walk over one to take it. The first gun is equipped at once, ammo is capped at 3 magazines,
   you carry up to 5 bombs, a cookie heals 40 (it stays on the ground when you are at full health).
   Both teams throw bombs (G on a keyboard, the BOMB button on a phone). A Granny's bomb never hurts Grannies; a kidnapper's bomb hurts Grannies only.
 - GRANNIES CARRY THE KIDS HOME. Walk into a loose kid to pick it up (one kid at a time, a little slower: 82% speed) and bring it into the safe zone at home.
   Every hit on her has a 30% chance to make her drop the kid, and a dropped kid cannot be picked up again for 0.7 s. A knocked-out Granny drops it too.
 - KIDNAPPERS CARRY KIDS TO THE VANS (not to the map edge any more): pick a kid up, stand at a van for 2 seconds, and it is loaded. Kidnapper bots walk out of the vans.
 - RESCUE: a Granny who stands next to a van for 2.2 seconds frees every kid inside; they run home and count as saved.
 - WINNING: the first team to 20 kids wins at once. Grannies score a kid when it gets home or is freed from a van; kidnappers when they load one into a van.
   If nobody gets there, the team that is ahead when the 10:00 clock runs out wins (equal = a draw). The result screen shows both team totals and every player's score;
   PLAY AGAIN brings everybody back to the room lobby.
 - A knocked-out Granny gets up after 8 seconds. A kidnapper player respawns after 4 seconds out of a random van, with a 2-second shield.
 - The kidnapper's HUD says "Loaded N" and "CARRYING! TAKE IT TO A VAN"; a bomb hint line shows at the bottom on keyboard devices; phones keep the DASH and BOMB buttons.
 - "Wand": the Granny's weapon is named WAND on the weapon bar and in the lobby text. It is still her stick (same picture and hits as offline), so what she does online matches
   what she does offline. If you want a new magic-wand weapon with its own look and effects, say so and it can be added.

ROOMS: HOSTING AND JOINING
 - HOST A ROOM is instant: the connection is prepared in the background the moment the Online screen opens, so there is nothing to wait for.
 - JOIN is a fraction of a second once the connection is ready (measured 0.1 to 0.3 s locally, 0.6 s with a slow 140 ms network).
 - If a join does not work the screen says why and stays on the Online screen: "room not found" (it retries 3 times first, in case the host is only a second behind),
   a stuck connection is retried by itself after 10 seconds, and it gives up with a clear message after about 22 seconds. A full room says "room is full".
 - Leaving a room (or the host leaving) puts you back on the Online screen with a message, not on the main menu.
 - BUGS FIXED (all of these were in v183):
     1. The room list ("server") never started if the Online screen was opened before the network library had finished downloading.
     2. A joining player could build its own town before the host's, so the two screens showed different maps. The town now comes from the host's seed, built once.
     3. Every join attempt created another network connection and never released the old one; a failed join sent you back to the main menu.
     4. A full room never answered, so the player waited until the time-out.
     5. If a kidnapper player's connection went quiet for more than a second, the host threw an error on EVERY frame and the whole match froze for everybody.
     6. Kidnapper players started with every gun, and kidnappers escaped over the map edge (there were no vans online).
     7. Old connections of a player who had left could be mistaken for a new player.
     8. The network library is loaded from jsdelivr, then unpkg, then a local peerjs.min.js (put one next to index.html if you want your own copy).
 - Settings you may want to change are three constants at the top of the online code (look for PEER_SERVER, MY_TURN and PEER_SRC): your own PeerJS server,
   your own TURN relay (needed by some phone networks and school / office Wi-Fi, which block direct connections), and where the library is downloaded from.

TESTS (real browser pages talking to each other; the PeerJS cloud server, its CDN and the TURN relay cannot be reached from where this was built, so a local stand-in
for PeerJS with the same events and errors was used - a first run over the real internet is still the one thing that has not been tried)
 - Lobby / join: 5 + 5 seats with bots, host-to-room 0.03 s, join 0.12 s, room list, QUICK PLAY (joins an open room in 0.3 s, opens one in 1.7 s when there is none),
   wrong code, a stuck connection, a hopeless connection, a slow network, a full room, the room list surviving the death of the tab that hosts it, late join, leave, host leaves.
 - Match: map size, exactly 3 vans, the same town on both screens, wand / knife only, ground pickups (gun, cookie, bomb, caps), bombs from the host and over the network,
   carry / slow-down / drop / deliver, a kidnapper bot and a kidnapper player loading a van (2 s), rescue (2.2 s), winning at the target, time up (kidnappers ahead / draw),
   two matches in a row (PLAY AGAIN), scores on both screens.
 - Load: a full room of 10 (host + 9 remote players): the host stays at 60 fps (also with the computer slowed 4x), about 28 KB/s per player (2.1 Mbit/s upload for 9),
   nobody dropped. 5 game-minutes of bots against bots: no errors, both teams score, bots use the ground guns and bombs.
 - Offline game: the earlier opening-scene / input / arrows / blood / start-flow / SDK / fonts suites were run again.

v183 - FASTER START: A MUCH SMALLER FIRST DOWNLOAD AND NO WAITING BEFORE YOU PLAY (look for "v183" in the corner of the title screen)
--------------------------------------------------------------------
Why: CrazyGames measures how big the first download is and how long it takes until the game calls "gameplay start", and asks that new players land in
gameplay at once (one click at most). Every second before the first real moment of play loses players, most of all on phones. Same game and same look once you play:
 - THE FIRST DOWNLOAD IS ABOUT 3.8x SMALLER. index.html went from 1,479 KB (823 KB over the wire, gzipped) to 615 KB (218 KB gzipped).
   The three intro voice-overs were more than half of the old file (783 KB). They now live in voice/voices.js and are downloaded only when somebody chooses WATCH INTRO.
   The code in index.html also has its comments and spaces stripped. The readable copy is source/index.src.html (same code; nothing in source/ is loaded by the game).
 - NO MORE 40-SECOND CUTSCENE BEFORE THE GAME. It used to play at every launch and had to be skipped. The intro is still in the game: HOW TO > WATCH INTRO (first page, left button).
 - A NEW PLAYER (no saved run and the opening scene never seen) starts INSIDE THE OPENING SCENE by itself, zero taps. It is the lost kid / van / stick scene from v179,
   and it counts as the first gameplay moment for CrazyGames. If an iPhone keeps sound locked until a touch, the first tap only wakes the sound and the next tap skips the scene.
 - A RETURNING PLAYER sees the title screen, and PLAY (or CONTINUE) is ONE tap. Once the opening scene has been seen (or skipped) it is not shown again:
   PLAY, NEW GAME, PLAY AGAIN and retry go straight into the run. It is remembered as "granny_opn" (browser storage + CrazyGames cloud data).
   To see it again: in the browser console type  localStorage.removeItem('granny_opn')  and reload (it starts by itself if there is no saved run; with a saved run pick NEW GAME).
 - The CrazyGames SDK script no longer blocks the page while it downloads (async; the game starts it the moment it arrives, whichever comes first).
 - The multiplayer library (PeerJS) is no longer downloaded at startup, and the three fonts used only by the cutscene (Creepster, Nosifer, Special Elite) are requested only when the intro is watched.
 - The sound engine now starts right after the first picture is on screen instead of before it (70-170 ms less before the first frame on a phone).
 - A small GRANNY'S REVENGE loading splash shows in the first bytes of the page while the game script downloads (it disappears with the first frame).
 - CrazyGames mobile rule: user-select:none now carries the -moz- and -ms- prefixes too.
Measured with a phone profile (CPU 4x slower, gzip like a CDN), time until the first game picture: 3G 5.0 s -> 2.2 s, slow 4G 2.5 s -> 1.7 s, 4G 1.7 s -> 1.6 s (CPU-bound).
Taps before you can play: old = SKIP the cutscene (not before 3 s), PLAY, (skip the scene) = 2+ taps, new player now 0 taps, returning player 1 tap.
Tests: opening-scene suite 17/17, skip / pause / keyboard / touch-joystick suite, blood-drop suites, CrazyGames SDK present / late / disabled, intro cutscene with voices loaded on demand (twice in a row).

v182 - THE SCREEN BLOOD SURVIVES THE LEVEL-UP / SHOP / PAUSE SCREENS AND IS STRONGER ON WEAKER DEVICES (look for "v182" in the corner of the title screen)
--------------------------------------------------------------------
 - Found while testing v181 in a real-time run: a big multi-kill usually levels Granny up, the level-up screen opens a moment later,
   and v181 wiped the blood drops when that screen opened, so you never saw them. Now the pause, shop and level-up screens FREEZE the
   blood: when you come back to the game the drops are still there, as fresh as they were, and then fade away normally. (Game over, the
   menu and cutscenes still wipe it.)
 - Weaker devices (quality level 2 and 3) now get most of the effect instead of about half of it: 75% of the drops per splash (90% on
   medium quality) and up to 32 / 44 drops on screen at once (56 on full quality), because the drops are cheap to draw.
 - Everything else is as in v181 below.

v181 - BLOOD DROPS ON THE SCREEN WHEN GRANNY KILLS A LOT OF THEM TOGETHER (look for "v181" in the corner of the title screen)
--------------------------------------------------------------------
 - Kill several goons close together and the blood now splashes onto the SCREEN itself, like on a camera lens: thick dark-red splats
   with arms and spots, plus smaller drops. They hang on the glass for about 4 to 8 seconds, slowly run down in little stop-and-go
   drips (leaving a wet trail) and fade away.
 - Kills that follow each other within 0.9 seconds are one CHAIN, and every milestone of the chain throws a bigger batch of drops:
       3 kills -> 13 drops (one of them a thick splat)     5 kills -> 18     8 kills -> 23     12 kills -> 28
       17 / 23 / 30 kills -> 33 / 38 / 43 drops, and another splash for every 7 kills after that.
   A blast (bomb, rocket, explosion) that kills a crowd in one moment is one chain and makes ONE splash of the matching size.
   A single kill, or kills more than 0.9 s apart, add nothing new (a single messy kill still gets the small lens spatter from v153).
 - Most of the blood lands around the kills and is thrown outward from them; some lands anywhere on the screen. It never lands right on
   top of Granny, so she stays easy to see. At most 56 drops at a time (44 on medium quality, 32 on low quality, where each splash is
   also a little smaller).
 - It follows the "Blood: ON/OFF" setting in the options (off = no drops). Only kills that happen inside the picture count, and the
   opening scene never splashes. It works the same online (the host counts the kills it makes, a guest counts the deaths it sees).
 - Looks only: no change to the game itself, no new sound and no new on-screen text. It is cheap to draw: the splat shapes are painted
   once into small canvases and every drop is a single image draw.
 - Tested: chain milestones (3/5/8/12/...), a blast killing 7 goons = one splash, kills 0.6 s apart chain and 1.6 s apart do not, Blood
   off, kills outside the picture, drops expire, cap of 56, the three quality levels, drops cleared on pause and on a new run, no splash
   in the opening scene, the online guest path, screenshots at 960x600 and on a phone 844x390, and a real-time run (blast -> level-up screen ->
   pick a perk -> the blood is still there and fades); the opening scene (17 runs) and the input tests (Space, Enter, click, tap, WASD,
   joystick) still pass.

v180 - THE OPENING SCENE ALSO TEACHES THE SCREEN-EDGE ARROWS (look for "v180" in the corner of the title screen)
--------------------------------------------------------------------
 - The arrows are explained by the story, in the same short opening scene, not by a page of text. Each arrow appears on the edge of the
   picture exactly when its thing is out of the picture (the same rule as in the real game), pings once so the eye catches it, and
   carries one or two words:
     1. PINK arrow with a smiley, "LOST KID": the scene opens on a close shot of Granny's front door. The lost kid is out of the picture,
        the pink arrow points to him, and then the camera swings along the arrow and finds him (with the goon creeping up behind).
     2. RED arrow with a sad face, "KID TAKEN": the goon grabs the kid and walks away. The camera stays behind for a moment, he walks out
        of the picture, the red arrow shows where he is, and the camera chases him.
     3. BLUE arrow with a number, "KID IN VAN": the kid is locked in the van and the camera cuts back to the house. The van is out of the
        picture, so the blue ring (it shows how many kids are inside) points to it. Granny bursts out and runs the way it points.
     4. YELLOW arrow with a house, "SAFE ZONE": after the rescue it points home, and the small yellow arrow next to Granny shows the way
        while the kid follows her. Then she walks him there.
 - They are the game's own arrows: same colours, faces and distance in metres as the real HUD. Only the one-or-two-word label is extra,
   and only in this scene. Right after, the real HUD with the real arrows fades in.
 - The scene is about 20 seconds now (it was about 18). Tap / click / Space / Enter still skips it.
 - Not shown in the scene: the red warning arrow (a car or a rocket is coming) and the skull arrow (a boss). They show up in play when
   they matter. All of them are still described in HOW TO PLAY > "Arrows at the screen edge".
 - The first close shot is zoomed so that the kid is always outside the picture, also on very wide monitors.
 - Tests (headless Chrome, 960 x 600 and 844 x 390 touch): the arrows seen on screen for about 2.0 s (pink), 1.3 s (red), 1.7 s (blue) and
   1.2 s (yellow) in a real-time run on both screen sizes, with screenshots of each; 15 fast-forward runs on random towns (both mirrors)
   with the same clean-state checks as v179; skip at every step; Space / Enter / click / tap skip; Esc pause; WASD and the touch stick
   right after the hand-off; no errors.

v179 - A NEW RUN OPENS WITH A SHORT SCENE INSTEAD OF STORY + HOW-TO PAGES (look for "v179" in the corner of the title screen)
--------------------------------------------------------------------
 - NO MORE PAGES OF INSTRUCTIONS AT THE START: pressing New Game (or Play Again / Retry) now plays a short scripted scene on the real
   game, about 18 seconds. It SHOWS the idea instead of explaining it:
     1. A lost kid stands in front of Granny's house. A goon creeps in from the side (a red ring and a red arrow mark him, so the eye
        goes straight to him) and grabs the kid.
     2. He carries the kid across the yard to a van and locks him inside. The van door slams, the house door swings open.
     3. Granny runs out, pulls out her stick and beats the goon down with the real 3-hit stick combo (the last hit is the finisher).
     4. She stands next to the van until the ring fills, the kid is freed (the real rescue), the van speeds off, and she walks the kid
        home by the hand. He runs into the house.
     5. The black frame around the picture grows until the picture fills the whole screen, the whole HUD (health, kills, kids,
        wave, score, minimap, weapons, buttons) fades in, and wave 1 begins: the goons walk in from the edges.
 - It uses the game's own kidnap, van, rescue, stick and goon code (not a video), so it looks and sounds exactly like the game.
   The menu music keeps playing until Granny's first swing, then the battle music kicks in.
 - TEXT IS KEPT TO A MINIMUM: one line at the start ("They took the little ones."), one line when the frame opens ("Bring them
   home."), and one small line of controls that fades away by itself a few seconds later (touch: "Drag on the left to move - hold &
   swipe on the right to hit"; PC: "WASD to move - mouse to aim - click or Space to hit - Shift to dash").
 - SKIP IT any time after the first second: tap the screen (phone) / click, press Space or Enter (PC). Skipping goes straight to the
   frame opening and wave 1, with everything cleaned up.
 - THE RUN STARTS CLEAN: the scene gives no score, kills, XP, saved kids, lost kids or blood on the HUD; the stick's damage boost used
   during the scene is taken away again; the scene's goon and van are removed. Wave 1 starts with the normal 0 / 0 / 0.
 - EACH RUN IS LAID OUT TO FIT THE TOWN: the scene is built on the open square in front of the house (the van, the kid and the goon are
   placed on clear ground, mirrored left / right at random, barrels in the way are cleared). If there were ever no clear ground the
   old story page + the 7 how-to pages are used instead.
 - THE OLD PAGES ARE STILL THERE: Continue (a saved game) works as before, and "How to play" is still in the menu.
 - ONLINE MODE is untouched: online games start as before.
 - PAUSE (Esc / P) works during the scene. The hidden pause button is switched off during the scene so that a tap only means "skip".
 - Where to change it (all in the opening-scene block, search for "v179 THE OPENING SCENE"): OPN_WIN at the top of the file (size of the
   framed picture, share of the screen), the speeds and times in opnStep(), the two caption texts in opnStart() / opnReveal().
 - Tests (headless Chrome): the full scene on a desktop 960 x 600 screen and a phone 844 x 390 touch screen with screenshots of every
   step; 18 fast-forward runs on different random towns (both mirrors) with the state checked after each one (no leftover goon / kid
   / van / obstacle, HUD on, wave 1 running, stats at 0, Granny free and not stuck); skipping at every single step of the scene; skip by
   Space, Enter, mouse click and finger tap (a tap in the first second is ignored); Esc pause + resume; WASD, mouse attack and the
   floating touch stick working right after the hand-off; quitting to the menu in the middle and starting again; retry after game
   over; no errors in any of it.

v178 - BLOOD EFFECTS ARE ON BY DEFAULT ON EVERY DEVICE (look for "v178" in the corner of the title screen)
--------------------------------------------------------------------
 - Blood effects (Gore in Settings) now start ON for everyone: phones, tablets and PCs. This replaces the earlier "off by default".
 - Settings saved by older versions (where it was off) are reset to ON once. After that, if a player turns it off in Settings,
   it stays off. (The old version stamp was also being carried over by mistake; fixed so the choice is kept.)

v177 - THE MOVE STICK FLOATS UNDER YOUR THUMB (look for "v177" in the corner of the title screen)
--------------------------------------------------------------------
 - FLOATING MOVE STICK (touch): the movement stick is no longer pinned to the bottom-left corner. Put your move thumb anywhere on the
   left half of the screen (the right half when Left-Handed is on) and the stick appears right under it, centred on the spot you
   touched, and follows your drag. Lift the thumb and it fades away. Nothing is drawn while you are not touching, so there is no
   fixed stick any more. (Before, the stick only reacted if you touched near its corner.)
 - IT FOLLOWS YOU: if you drag past the ring, the ring is pulled along with your thumb (the aim stick on the right already did
   this). Your thumb never runs out of stick, and turning round is always one short flick back, wherever your thumb has wandered to.
 - Strength and speed work as before: a small drag walks, a full drag (about the size of the ring) runs at full speed.
 - The HUD still wins: touching the weapon bar, the pause / shop buttons or the DASH / BOMB / VAC buttons uses those buttons and does
   not start the stick. Anything else on the move side starts it.
 - DOUBLE-TAP TO DASH on the move side still works; the two taps now just have to land close together (anywhere on that side).
 - The edge arrows that point to off-screen kids and vans keep clear of the stick only while it is on screen.
 - A stick can no longer get stuck on screen: it is also cleared if the browser drops the "finger lifted" event.
 - HOW TO PLAY (touch page) now says "Move: drag anywhere on the left", and the first-touch hint says "Left thumb: drag to move".
 - PC play (keyboard + mouse) is unchanged; a mouse never makes a stick.
 - Tests: real touch events in headless Chrome on an 844 x 390 phone screen: the stick starts exactly under the thumb at the top-left,
   bottom-left corner, near the middle and mid-left; direction and strength; the follow; flipping direction after a long drag; release;
   left thumb and right thumb at the same time; weapon bar and pause button still win; double-tap dash (close taps dash, far-apart
   taps do not); touch cancel; left-handed mode; a run of random drags with no errors; desktop mouse and WASD unchanged.

v176 - NEW HERO: GRANDPA (look for "v176" in the corner of the title screen)
--------------------------------------------------------------------
 - WHO HE IS: a second playable hero, drawn in the same 2.5D style as Granny but really, really old: a bald, age-spotted dome with
   a few white wisps, fluffy white tufts over huge ears (with a hearing aid), thick round glasses, a big nose, bushy white
   eyebrows and a walrus moustache. He walks with a stoop in a plum sweater vest, cream shirt and a red bow tie with a gold
   pocket-watch chain, and shuffles in short steps. He has all four moods like Granny (calm, leading the kids, angry with
   bristling moustache and brows, crying), and he has his own face in the HUD portrait.
 - HOW TO GET HIM: kill a BOSS on wave 15 or later. Bosses come on waves 6, 11, 16, 21 ... so there is no boss exactly on
   wave 15: the first boss that counts is the WAVE 16 BOSS (the third one). Beat the wave 6 and wave 11 bosses and Grandpa is
   still locked. When the wave 16 boss falls, its title card reads "GRANDPA JOINS YOU!", a "NEW HERO UNLOCKED! GRANDPA" panel
   shows on the HUD for about 7 seconds (it waits until the level-up cards are gone), and the title screen's Wardrobe button
   says "NEW HERO: GRANDPA UNLOCKED!". Opening the Wardrobe then jumps straight to Grandpa. The unlock is saved on the device
   (it stays unlocked after a reload) and only counts in solo games, not in online rooms.
 - HOW TO PLAY AS HIM: Wardrobe > HEROES tab (6th tab, or press 6) > pick Grandpa > EQUIP. Your next run, and CONTINUE, use the
   equipped hero (a saved run is converted: HP and damage are re-scaled, your level, weapons and perks stay). Everything you own
   in the Wardrobe carries over to him: hats, shoes, walking sticks, the outfit colours (trousers) and the shawl colours (vest).
   You can look at Grandpa in the Wardrobe preview before you unlock him; the button then says "LOCKED - BEAT WAVE 15+ BOSS".
 - HIS STATS: +30% max HP, +15% damage with everything (melee, guns and missiles) and 8% slower than Granny. They are shown on
   his card. To tune them edit HEROES near the top of the hero code ({hp, dm, spd}); set all three to 1 to make him a pure re-skin.
 - ONLINE: other players, bots and the cutscenes stay Granny, so every client sees the same thing; Grandpa is a solo hero for now.
 - For testers: add ?unlock=grandpa to the address to unlock him at once, and ?lock=grandpa to lock him again.
   These links work because GP_URL is true; set GP_URL to false in the hero code before publishing so players cannot use them.
 - Tests: Granny and Grandpa runs with no errors, wave 11 boss kill does not unlock, wave 16 boss kill (through the real death
   cinematic) unlocks and saves, unlock survives a reload, Grandpa saves load back as Granny and the other way round, all four moods,
   both facings, the walk cycle, a swing, a gun pose and all 12 hats drawn at large scale, wardrobe layout on a phone in landscape.

v175 - A BIG NEW MAP EVERY TIME, SUPER-FAST MISSILES, AND VANS THAT FILL FASTER EVERY WAVE (look for "v175" in the corner of the title screen)
--------------------------------------------------------------------
 - BIG MAP, ALREADY FULL SIZE: the town is as big as it will ever be from the very first second (3600 x 2860, the size the old
   map only reached after six growth steps). It never grows with the waves any more.
 - A DIFFERENT TOWN EVERY TIME: every time the game loads, and every time you start a new run, it builds a new town
   from a random seed. Granny's house stands at a random spot on the north edge with the dirt path running south from
   her door; one or two roads cross the map at random heights (sidewalks, lamps, parked cars, a crosswalk where the
   path crosses); the lots in between are filled with houses, groves of trees, crate walls and open meadows.
   The game checks every town so that nothing is walled in: kids, goons and vans can always reach Granny's house.
 - The vans still wait at the map edges (2 at the start, a 3rd from wave 2, a 4th from wave 4), on free ground away
   from houses, trees and roads. The minimap shows the path and every road.
 - ONLINE rooms use a smaller town (2700 x 2080). The host sends only the seed and every player's game builds the identical town.
 - For testers: add ?seed=1234 to the address to get the same town again (it is used once, then it is random again).
 - MISSILES AT SUPER SPEED: the red warning (wind-up and lanes) is unchanged, but the moment it ends the quad and hexa missiles
   leave at 950 / 900 pixels per second, about four times the old speed and faster than Granny's rifle bullets. The lanes
   still show exactly how far a missile flies, so the warning stays fair: be off the lane, or dash through it, before it
   flares white. A flash runs down every lane at launch, the missiles get speed streaks and a sharper "zip" sound.
   Even at this speed a missile cannot skip through a thin wall, Granny, a goon or a shot (the flight is checked in small
   steps). A missile batted back with the stick flies back even faster.
 - KIDNAPPERS FILL THE VANS FASTER EVERY WAVE:
     * carriers run faster with a kid in their arms: 60% of normal speed on wave 1, +6% every wave, up to 150% (was +3%, up to 115%);
     * at the van a goon now stuffs the kid in over a LOADING bar: 1.7 s on wave 1, 20% shorter every wave
       (1.36, 1.09, 0.87, 0.70 ... down to 0.1 s), so by wave 10 it is almost instant. Stun him and the bar pauses,
       knock him away from the van and it starts over, knock him out and the kid is free;
     * goons snatch kids more often: waves 1-5 the chance climbs from 50% to 90% of the normal rate and from wave 6 it keeps
       rising (+5% a wave, up to double).
   A "GOONS LOAD VANS FASTER!" note shows at the start of every wave from wave 2 (offline).
 - Barrels never decide where a van parks and never sit in a van's bay.
 - HOW TO PLAY updated (the missile line and the kidnapper line).
 - Tests: 90 random towns checked (no walled-in pockets, vans always reachable, nothing built on roads, the path or the
   Safe Zone), same seed = same town, a new run = a new town, no growth over the waves, an online client rebuilds the identical
   town from the seed, missile speed / range / wall and bullet checks, loading time per wave, a long bot soak.

v174 - HOW TO PLAY EXPLAINS THE NEW ENEMIES (look for "v174" in the corner of the title screen)
--------------------------------------------------------------------
 - The HOW TO PLAY page "ENEMIES & DANGERS" now says what the hard-hat missile throwers and the cowboy ropers do
   and how to beat them (two new lines, they fit on desktop and on phones).
 - The smoke trail and the glow around the new missiles now follow the game's adaptive effects level, so a slow
   device drops them first and stays smooth. The warning lanes and the missiles themselves always stay visible.
 - Long test runs (a bot playing 12 minutes at waves 6, 8, 10 and 14 with real spawning) found no stuck
   enemies, no stuck kids and no errors, and the number of special enemies alive at once stayed within the limits.

v173 - NEW ENEMIES: 4-WAY AND 6-WAY MISSILE THROWERS, AND ROPERS WHO LASSO KIDS (look for "v173" in the corner of the title screen)
--------------------------------------------------------------------
 Three new kinds of goon join the usual ones. They only appear in the offline game; online rooms are unchanged.

 - QUAD THROWER (yellow hard hat, from wave 3): plants his feet, shows four glowing lanes on the ground for
   about a second, then fires four missiles outwards in a ring, 90 degrees apart (360 / 4). One lane points
   straight at Granny.
 - HEXA THROWER (pink hard hat, from wave 5): the same with six lanes and six missiles, 60 degrees apart
   (360 / 6).
 - From wave 6 the lanes sometimes straddle Granny instead of pointing at her. From wave 8 (and for elite
   throwers) a second ring follows half a step later and fills the gaps, with its own faint warning.
 - How to beat them: stand BETWEEN the lanes; dash through a missile (a dash makes Granny immune); use walls
   and crates, missiles burst on them; shoot a missile to pop it in the air; swing the stick to BAT a missile
   back at its thrower (it hits him hard); or hit the thrower while he is winding up, which breaks his throw.
   A missile that bursts far from Granny is quiet and never shakes the screen. Missiles never hurt kids.
 - ROPER (cowboy hat and teal bandana, from wave 2): he keeps his distance, spins a lasso over his head,
   then whips the rope out at a kid up to about 300 steps away. If the rope catches the kid, the roper
   stands still and reels him in, then carries him to a van exactly like any other kidnapper (the dotted
   route to the van shows, and he goes berserk when Granny gets close).
 - Cut the rope with a stick swing, a dash or a shot (SNAP!), or knock the roper out, and the kid is free.
   After a cut the roper is dazed for a moment and waits a few seconds before throwing again. A hit that
   stuns him while he is winding up spoils the throw.
 - With no free kid to catch (or when a kid is walking right beside Granny) the roper whips Granny instead:
   a small hit that yanks her a little toward him. She can dash through the lash, and she can stand between
   him and a kid, because the rope hits whatever it meets first.
 - Only a few at a time: two special enemies alive at once early on, up to four later, and a short break
   after each one dies. Most of every wave is still the usual punks and rocket goons.
 - Nothing else changed: the cutscene, menus, shop, boss, vans, scoring and online mode work as in v172.

v172 - A SHARPER, MORE CINEMATIC CUTSCENE (look for "v172" in the corner of the title screen)
--------------------------------------------------------------------
 - The picture is crisper: during the cutscene the game now starts at your screen's full sharpness
   (phones used to begin at two-thirds of it, and big or high-resolution screens were held a little
   lower). It still steps down by itself if a device cannot keep up. The film grain is also fine, like
   real film, instead of chunky squares.
 - The phone call is now a proper scene instead of a nearly black screen: a rainy night window with
   blurred town lights and roofs, and Granny's phone glowing in front of it. It shows the call
   (UNKNOWN CALLER and a running timer) and a live sound-wave that moves with whoever is talking. The
   glow is cold blue for the boy and turns red when the kidnapper speaks.
 - Subtitles are cleaner: one short phrase at a time, a small speaker label (THE BOY / KIDNAPPER) and a
   soft fade, so they are easy to read on a phone as well as a monitor. If your browser is keeping
   sound locked, the last line before the gunshot now shows too.
 - Blood looks more natural: darker, wet, with a thin glossy edge, small flung droplets and slow drips,
   instead of flat red shapes. The splats behind the title and story cards have tapering streaks.
 - The title card and the six story cards have proper typography: glowing red headings, a thin rule, a
   typewriter body with the key words in red, and progress dots.
 - SKIP (top right) is a smaller, tidier pill. Same behaviour as v171: arrow pointer over the picture,
   hand + red highlight over SKIP.
 - Nothing about the flow changed: it starts by itself on every load, SKIP / Esc end it, a click moves it
   on, it never replays on NEW GAME or PLAY AGAIN, and the voices and timings are exactly the same.

v171 - THE MOUSE POINTER WORKS IN THE CUTSCENE (look for "v171" in the corner of the title screen)
--------------------------------------------------------------------
 - You can now see and move the mouse pointer during the whole cutscene (before, it was hidden there).
 - It is an arrow over the picture and turns into a hand over SKIP; SKIP lights up red and grows a
   little when the pointer is on it, so you can tell it is clickable.
 - Nothing else changed: the cutscene still starts by itself, SKIP / Esc still end it, a click anywhere
   else still moves it on, and it still never replays on NEW GAME or PLAY AGAIN.

v170 - NO "CLICK TO BEGIN": THE CUTSCENE JUST PLAYS (look for "v170" in the corner of the title screen)
--------------------------------------------------------------------
 - The cutscene starts by itself the moment the game loads, every time. No click and no waiting screen.
 - Browsers keep sound locked until your first click, tap or key press. If yours has not allowed sound
   yet, the cutscene plays on with its subtitles, and the voices and sounds join in time with the
   picture the moment you first click, tap or press a key. That first click only turns the sound on
   (it does not skip anything). SKIP and Esc still end the cutscene at any time.
 - Everything else from v169 stays: it plays once per load and never again on NEW GAME or PLAY AGAIN.
   (This replaces the v169 "CLICK TO BEGIN" wait described below.)

v169 - THE CUTSCENE OPENS THE GAME (look for "v169" in the corner of the title screen)
--------------------------------------------------------------------
 - The whole cutscene (the phone call, the gunshot, the title card and the six story slides) now plays
   once every time the game loads, before the main menu.
 - SKIP (top right) or the Esc key ends it at any moment and goes to the main menu.
 - NEW GAME and PLAY AGAIN no longer replay it. They go straight to "I'M READY" (then the how-to-play,
   as before). CONTINUE works as before.
 - Browsers keep sound locked until the first click, tap or key press. When the browser has not allowed
   sound yet, the cutscene waits on its first frame with a "CLICK TO BEGIN" hint so the voices are never
   missed. When sound is already allowed it starts by itself, with no click.

v168 - SMALL SMOOTHNESS FOLLOW-UP (look for "v168" in the corner of the title screen)
--------------------------------------------------------------------
 - Less memory churn every frame: the building, crate and tree-shadow loops no longer create
   thousands of tiny temporary objects a second, so the browser has to stop and clean up less often.
 - The picture is pixel-for-pixel the same as v167 (checked frame by frame). Blood is still OFF by default.

v167 - SMOOTHER ON EVERY DEVICE (look for "v167" in the corner of the title screen)
--------------------------------------------------------------------
 - Big fights no longer stutter as much. The game was making around 80 tiny pictures a second
   (floating numbers, distance labels, enemy parts, house sprites). That is about a third fewer now,
   and the houses are prepared ahead of time instead of while you play.
 - The slow-motion kill-cam no longer redraws every enemy at each zoom step, so it stays smooth.
 - The music is prepared on the menu instead of at your first strike (one hitch less).
 - The HUD panels no longer flash in the top-left corner for the first moments of a run.
 - The picture looks the same as before. Blood is still OFF by default.

v166 - BLOOD IS OFF BY DEFAULT ON EVERY DEVICE (look for "v166" in the corner of the title screen)
--------------------------------------------------------------------
 - Settings > Blood starts OFF on phones, tablets and desktops alike.
 - Any device that saved Blood ON earlier is reset to OFF once with this version.
   You can still switch it on in Settings > Blood whenever you like.

v165 - BLOOD OFF ALSO COVERS HURT SPARKS (look for "v165" in the corner of the title screen)
--------------------------------------------------------------------
 - With Settings > Blood off, Granny getting hit still threw a spray of red
   droplets. It is now a spray of white and gold sparks. The white flash, the
   shock ring, the OUCH! shout and the red screen-edge pulse are unchanged.
   With Blood on, nothing changes.

v164 - BLOOD OFF IS NOW REALLY OFF (look for "v164" in the corner of the title screen)
--------------------------------------------------------------------
 - With Settings > Blood off, some kills still threw a spray of red droplets
   and every kill added a few red sparks. Both are gone: those kills now end
   in a small puff of dust. With Blood on, nothing changes.
 - The blood you collect and spend (the litres) still works either way.

v163 - BLOOD EFFECTS ARE OFF BY DEFAULT (look for "v163" in the corner of the title screen)
--------------------------------------------------------------------
 - Settings > Blood now starts OFF: no splatter, gibs, sprays or puddles until
   you switch it on. The blood you collect and spend (the litres) works either way.
 - If your browser saved the old setting (Blood ON), it is reset to OFF once.
   After that, whatever you pick in Settings is remembered.
 - Every other setting is left exactly as you had it.

v162 - ENHANCED UI (look for "v162" in the corner of the title screen)
--------------------------------------------------------------------
Same simple, sleek, bloody look, with more depth and no emoji left in it.
 - Plates have a blood-pool glow at the bottom, an inner dark line and, on
   larger panels, small corner brackets. Red buttons drip dark blood.
 - Drawn icons (skull, heart, star, flame, drop) replace the emoji in the
   HUD, game-over, how-to and credits screens, so they look the same on
   every phone.
 - HUD: kills tag with a skull, gun icons in the weapon bar (the selected
   gun flashes its name), glyphs on the Dash / Bomb / Vac touch buttons, and
   a quick red flash when you tap any button.
 - Title: REVENGE logo has a red under-glow and dripping blood.
 - Landscape on phones: every menu is fitted to the screen height (settings,
   wardrobe tabs, how-to, game-over, pause), the minimap and perk row move
   out of the way of the kid bar, and the off-screen arrows and van badges
   slide clear of the HUD instead of sitting on top of it.
 - Disabled buttons no longer let the world show through them.
 - The gun icons and plates are cached sprites, so none of this adds frame
   cost (measured: the whole new HUD layer is under 0.2 ms per frame on a
   throttled CPU).

v161 - ONE CONSISTENT BLOOD-BLACK UI (look for "v161" in the corner of the title screen)
--------------------------------------------------------------------
 - Every screen now shares one look: near-black plates, crimson hairlines,
   bone-white text, blood-red buttons. Title, HUD, touch controls, pause,
   settings, shop, perk picker, wardrobe, how-to and game-over.
 - Health is a liquid blood bar; XP is a bone-white bar.
 - play.bat / play.sh now use serve.py, a no-cache server, so the browser can
   never show an old copy of the game. (If you double-click index.html and
   think nothing changed, check the build tag on the title screen.)

v158 - MOBILE MUST NOT LAG, AND A LITTLE BRIGHTER
--------------------------------------------------------------------
NO LAG ON MOBILE - guaranteed by arithmetic, not by a benchmark
 - A phone used to OPEN at maximum and stutter its way down. It now opens
   lighter than v149 ever ran and climbs only if frame times earn it.
   Render scale by quality tier on a 390x844 phone:
       v149            1.56 / 1.37 / 1.18 / 0.99   (fixed, never adapts)
       v158 at start   1.21 / 1.09 / 1.00 / 1.00   <- the phone opens here
       v158 floor      1.00 / 1.00 / 1.00 / 1.00
       v158 if earned  3.00 / 2.89 / 2.59 / 2.16   <- only on a phone that can
 - Every effect added since v150 is now gated to the top two tiers. A
   struggling phone (Q2/Q3) runs v149's path: v149's death mix, v149's flora
   count, v149's petal count, no mist, no fog, no bloom, no lens blood, no
   grain, no motes.
 - Mild slowness still sheds resolution first. Real trouble now cuts effects
   immediately - holding that back was leaving slow phones worse off than
   before the resolution scaler existed.

A BUG I INTRODUCED THIS SESSION AND FIXED
 - My first attempt at "react faster" let the resolution controller call fit()
   almost every frame once frames got slow, and fit() reallocates the canvas.
   Median frame time went to 956 ms - far worse than doing nothing. Replaced
   with a proportional controller that is hard rate limited to one resize per
   800 ms and converges in one or two steps instead of a long stair.
   Measured after: 7 resizes over 14 seconds, monotonic, settling cleanly.

BRIGHTER
 - Ambient moonlight lifted from rgb(62,82,144) to rgb(84,107,172), and the
   vignette and colour grade eased back. Mean screen brightness now matches
   v149 (70.8 against 71.3) while keeping the much stronger lamp pools and
   falloff, so it reads brighter without going flat again.

v157 - MOBILE: LIFT THE PENALTIES, NOT THE FRAME COST
--------------------------------------------------------------------
Phones were being treated as weak devices by default rather than measured.
These were hard-coded against touch devices, so a flagship phone got the same
stripped visuals as a budget one:
 - Drifting volumetric fog was switched off on EVERY phone (the check was
   "top quality AND not a touch device"). The quality tier now decides, the
   same as it does for everything else.
 - Petals were capped at 70 on phones against 110 elsewhere. Now 104.
 - Low mist runs one quality tier lower, so a good phone gets it rather than
   only a perfect frame.

GORE at the top tier (weak devices keep the cheap path untouched)
 - Pools get about 40% more fills, 50% more gore chunks and a wider spatter
   ring than the trimmed v156 values - but only at Q0. Q1 keeps v156 levels
   and Q2+ keeps the cheap path, so none of this reaches a struggling phone.

REVERTED - and why
 - I pulled the mobile camera in (zoom floor .8 -> .9) to make characters
   bigger, and it measured 30% slower on a weak phone: every sprite is drawn
   ~27% larger, and the resolution scaler cannot claw that back because it is
   already at its floor. Not worth it after a lag complaint, so it is back
   at .8. If you want it, it is one number: the MOB zoom floor in fit().

MEASURED
 - Mobile code path, identical canvas resolution, same stress: v149 8.6 fps,
   v157 8.6 fps. Exact parity, with more stains alive (240 vs 200), fog, mist,
   more petals, bloom and the deeper lighting on top.
 - Mobile adaptive at 4x CPU slowdown: v149 4.0, v157 3.9.

v156 - BUG FIXES AND THE PERFORMANCE REGRESSION I CAUSED
--------------------------------------------------------------------
BUGS FIXED
 - Mist was sized from whatever screen it was first built on and never rebuilt,
   so after any rotate or resize it was the wrong size for the rest of the
   session. It is now keyed to the screen size.
 - The global I added for the live resolution scale was called RS, which is
   also used as a local for sprite rasterisation in four other functions
   (txPaint, bar, gpanel, minimap). They shadowed it correctly so nothing was
   actually broken, but it was a landmine. Renamed to RSCALE.
 - The sharpness floor (1.15x) was forcing a struggling device to render about
   11% MORE pixels than v149 would have. It can now fall back to CSS
   resolution the way v149 did, and climb back up when there is headroom.

THE LAG - what it actually was
 - Measuring each effect on its own made every addition look cheap. Measured
   properly (one effect stubbed at a time, fresh page, long samples) the
   additions from v150-v155 together had roughly doubled the per-pixel cost.
 - Cut back: mist is top-quality-tier only and 3 blobs instead of 5 (it was
   12% of the frame on its own); bloom is back to a single glow pass per light
   and off on the lowest tier; flora density .78 -> .68; motes 30-48 -> 20-32;
   stains use fewer fills each, and a death leaves 3 trailing splats instead
   of 5 (one big pool is far cheaper than several small ones).
 - Result: at an identical canvas resolution, v156 and v149 now measure the
   same (6.55 fps average each under the same stress). In adaptive mode they
   match too, with v156 rendering fewer pixels, so it has room to scale back up.
 - The lighting (NAMB, LGAIN, the grade) is kept in full: it costs no extra
   draw calls and it is what actually makes the game look cinematic.

VERIFIED
 - No errors, no NaNs and no leaking arrays across 5 death/restart cycles with
   rotations in between; every array stays bounded.
 - Every menu button responds in both orientations; PLAY -> cutscene -> SKIP ->
   intro works; the cutscene plays end to end.
 - Canvas resizes settle in 4-6 steps with no oscillation.

v155 - CINEMATIC LIGHTING (the v154 foreground canopy is removed)
--------------------------------------------------------------------
REMOVED
 - The hanging vines and leaves added in v154 are gone. Their scale was keyed
   off the larger screen dimension, so on a wide screen they came out about
   twice the intended size and hung across the middle of the playfield. The
   hkFrame() builder is left in the file but is never called.

LIGHTING - this is where the cinematic look actually comes from
 - The night is genuinely dark now. The ambient moonlight multiplier went from
   rgb(100,127,198) to rgb(62,82,144), and its floor from 60 to 42, so the
   ground away from any light source falls off into cool blue instead of
   staying evenly lit green.
 - Light gain went from 0.62 to 0.88, so the street lamps, lit windows,
   Granny's lantern, the safe zone, muzzle flashes and explosions now carry
   the frame instead of sitting flat on it.
 - Bloom: every coloured light now bleeds into the dark with a tight inner
   glow plus a wide soft halo, and bloom runs one quality tier lower than
   before so more devices get it.
 - Net effect is real chiaroscuro - bright warm pools against deep cool
   shadow - rather than a uniformly lit field.
 - Checked with 20 goons ringed at the frame edge: every one still reads.
 - Costs nothing measurable: the bloom is drawn into the existing low-res glow
   layer, so it was 10.2 fps before and 10.4 after at matched quality.

KEPT FROM v154
 - Low mist rolling across the ground, denser drifting motes (26-48 by screen
   area instead of a flat 12 on phones), the deeper vignette and colour grade,
   and about 22% more glowing flora on the ground.

v153 - GORE, LIVE RESOLUTION, HYPER-HD ON MOBILE
--------------------------------------------------------------------
KILLS
 - Messy deaths are now the norm, not the exception: with Blood on, roughly
   42% of kills open an arterial spray and most of the rest burst. Overkill
   and explosive deaths burst 88% of the time.
 - Pools are bigger and no longer neat circles (a second lobe, more clots),
   with ~40% more chunks, more spatter rings and more droplets.
 - Burst and ordinary deaths now throw arterial blood too, not just the
   dedicated spray death.
 - Up to 150 flying body parts can be in the air at once, was 84, so a row of
   kills all come apart instead of only the first two.
 - A close, messy kill now throws blood onto the lens; it slides off in about
   a second and a half so it never sits in the way of a fight.
 - All of it still respects the Blood setting, and every piece scales back a
   tier at a time on slower devices.

RESOLUTION - HYPER HD
 - The canvas now renders at the device's real pixel ratio, up to 3x. On a
   typical phone that is 1170x2532 instead of the old 780x1688: about 2.2x the
   pixels, and text and sprites are sharp rather than upscaled.
 - The old mobile cap was 0.8 megapixels and 2x DPR; it is now 2.6 megapixels
   and 3x, with a 4.6 MP ceiling so a large tablet cannot blow memory.

SMOOTHNESS
 - Live resolution scaling: frame time is measured continuously and the render
   scale is what gives way first, a step at a time, because dropping pixels is
   cheaper and far less visible than dropping effects. It climbs back to full
   native as soon as the frame budget allows.
 - Effects quality is now only touched after resolution has already bottomed
   out, so a struggling phone keeps its blood and lighting and loses sharpness
   instead of the other way round.
 - Sharpness can never fall below 1.15x, so the worst case still matches the
   old build's best mobile case.
 - Fixed: the level-of-detail and particle-cap adaptation was dead on any
   frame slower than 250 ms, which is exactly when it was needed. It now works
   up to 700 ms.
 - Blood bursts are capped against the particle budget, so a pile of
   simultaneous kills can no longer spike the particle array.
 - Canvas texture filtering is now restored after every resize; it was being
   silently reset to low quality whenever the window changed size.

v152 - THE OPENING IS THE DARK, AND THE STORM IN IT
--------------------------------------------------------------------
 - Nothing is shown during the call. No faces, no boy, no van, no men. The
   voice-over plays over a dark, letterboxed frame and the storm carries it.
 - Rain falls in three parallax layers with slow gusts, so the dark is never
   still. Lightning strikes every few seconds - sometimes a double flicker -
   washing the frame blue-white and lighting the rain up as bright streaks.
   Low thunder and rain hiss sit under the dialogue at low gain, never over it.
 - It is one continuous take: no cuts, no camera moves beyond a slow drift.
 - The gunshot is its own beat: the muzzle flash whites out the frame, then
   blood hits the lens and runs down the screen in streaks. It holds through
   the black and fades as the world returns, so the scene underneath still
   reads.
 - Costs nothing: 36 fps under a 4x CPU slowdown, the same as the plain black
   screen it replaces.

v150 - CINEMATIC OPENING (title screen + intro), built mobile-first
--------------------------------------------------------------------
TITLE SCREEN
 - Portrait is now laid out as a hero scene over a fixed bottom "deck": the scene
   gets all the room above it, the deck gets the thumb zone. Sizes come from the
   real screen height, so it reflows on any phone.
 - Big glowing PLAY button with a shimmer sweep, CONTINUE below it (only with a
   save), and a row of five icon buttons: WARDROBE / HOW TO / AUDIO / SETTINGS /
   CREDITS. Blood balance shows as a chip in the top-left.
 - Logo entrance: GRANNY'S drops in, REVENGE slams up with a screen shake, blood
   burst and a low boom, then the tagline and the DEMO stamp. It replays every
   time you come back to the menu.
 - Weather and depth: three parallax skyline layers, rain in up to three layers,
   drifting fog, puddle splashes, a volumetric cone and wet reflection under the
   street lamp, lightning with thunder, and film grain. The scene parallaxes to
   device tilt, to the mouse on desktop, and drifts on its own on touch.

INTRO CUTSCENE
 - The phone call used to play over ~29 seconds of black screen. It is now
   staged as eight directed shots, cut to the existing voice-over:
   ringing phone in a dark house -> Granny answers (lit by the phone) -> inside
   the van with the boy -> her eye and the tear -> the phone is snatched ->
   the kidnapper -> the boy and a barrel rising -> the shot.
 - Letterboxed frame, camera push-ins, handheld shake, dip-to-black cuts, grain.
 - Subtitles moved into the lower bar with a speaker tag; the phrase being
   spoken right now is lit and the rest of the line stays dim.
 - The gunshot aftermath reads as blood thrown across the lens instead of a
   field of cartoon splats, and the splats behind the title and the info slides
   are dimmed so the text reads on a phone.
 - Bigger SKIP button (40px tall minimum) and gameplay off-screen markers no
   longer show through the cutscene.
 - Adaptive effect budget: frame time is measured every frame and the expensive
   full-screen passes (grain, vignette, fog, extra rain layers) are shed one
   step at a time on slow devices, then restored. The shot sequence itself runs
   at ~58 fps where the old black screen ran at 60.


v12: blood splatters (Granny, goons, kids), enemy souls float away, smaller characters, prettier Granny, fixed blank game-over reason.

v12 changes: blood splatter on Granny/enemy/kid deaths (lingering pools), enemy souls float away,
Granny redesigned (nicer dress, hair, flower, glasses), all characters ~18% smaller, fallen-Granny sprite.
v13: fixed draw layers (characters < cars < houses < trees), prettier ground/trees/houses, soft sunlight and drifting cloud shadows.
v14: Granny now has a ponytail (with scrunchie + flower) instead of a bun, and wears a long flowing gown with a lace hem, sash bow and pearl necklace (also on the title portrait and the fallen-Granny sprite).
v15: Granny redesigned from the reference picture: silver swept hair (ponytail), round glasses, rosy cheeks, smile lines, pearl earrings, pink floral gown with a pale pink collar. Updated in-game sprite, title portrait and fallen sprite.
v16: Granny's hair is now a silver bun on top (with purple scrunchie and pink flower) instead of a ponytail; in-game, title portrait and fallen sprite.
v17: the bun now sits at the back of Granny's head (not on top); in-game, title portrait and fallen sprite.
v18: Granny wears a plain, simple pink gown (no flower print, lace hem or bow); simple neckline.
v19: Granny looks ANGRY while fighting (swinging, shooting or enemies close: slanted brows, gritted teeth, red anger mark) and SMILES (happy closed eyes, open smile) while leading kids; border bushes are now upright depth-sorted sprites above the ground; street lights are drawn above tree canopies.
v22: edge vans hold kidnapped kids (Granny frees them, they run home safe; old run-to-the-edge escape removed offline); gentler start, difficulty grows with wave and Granny level; plus the v21 performance and level-growth work.

v23: SMART KIDNAPPERS. Goons always know where lost kids are and sprint straight for them (faster than normal), snatch them and carry them over the shoulder along the shortest real path to the best van (they avoid vans Granny is standing near and re-pick as she moves). If Granny comes to the rescue (or hurts a carrier), the carrier and every goon escorting him go ENRAGED: red aura + angry mark, +30% damage, faster attacks, no more combo limit, and they turn on Granny while still holding the kid. Goons guarding a kid that follows Granny fight her and snatch the kid when close. Enemy bullets no longer kill kids (goons capture them instead). Online: bot goons use the same AI and run to the nearest map edge.

v24: CLEARER + SMOOTHER. Every goon now shows a status bubble (RAGE!, HAS A KID!, ATTACK! warning just before a hit, GOING FOR KID, DAZED); carriers get a dashed red line and pulsing ring on the van they are heading to; vans holding kids show a blue "stand here to free" zone with a green progress ring and an off-screen lock arrow; screen edges flash red when Granny is hurt; floating warnings pop in larger; goon facing turns smoothly instead of snapping; canvas smoothing set to high quality.

v25: VAN COUNT ARROWS + SEARCHING GOONS. Every van holding kids now shows a bouncing arrow with "N KIDS INSIDE" above it, and an edge-of-screen arrow with the kid count and distance when the van is off-screen. Goons no longer know where lost kids are: they only notice kids they can see (or that are right next to them), otherwise they roam from spot to spot and stop to look around, heading to the last place they saw a kid. Once they notice or get hit by Granny they hunt her as before. Nothing is shown over their heads for searching (the "GOING FOR KID" bubble and the "!" pop-up when spotting a kid are gone).

v26: OFFLINE GOONS RUN STRAIGHT AT GRANNY. No more dodge-dashes, lunge-dashes or sidesteps for goons offline (online mode unchanged); melee goons no longer strafe, flank or back off, they just run at Granny at 1.25x speed (not while carrying a kid or searching).

v27: Granny starts with only the stick (guns come from level-ups; enemy gun drops only appear for guns Granny owns). Enemies now come in waves: wave 1 punchers, wave 2 pistols, wave 3 SMGs, wave 4 rocket goons (new), then mixed waves. BOMBS for Granny (press G, or the BOMB button on touch; earned from level-ups and 14% of kills) and for goons (red warning circle shows where theirs will land). The town now starts about 2x larger (it is pre-grown 6 steps) and keeps growing. Every van always shows its kid count with an arrow, on-screen and at the screen edge (0 kids too). Bombs are offline-only for now.

v28: FIXED rocket goons (their aim was NaN, which crashed the game loop on the first explosion so they froze in place); they now hunt Granny directly, close in to ~250px, and hit a bit softer. Waves spawn closer and faster on the bigger map. New town lots are laid out in a tidy repeating pattern (aligned houses, tree pairs, crate pairs) with wider gaps, so crates/trees no longer overlap houses; one original crate nudged off a house. Bomb counter moved above the weapon bar.

v29: Wave 1 = only punchers. From wave 2: punchers, pistol and SMG goons mixed (shotgun/sniper later from wave 7). Rocket goons appear from wave 4, never more than one alive at a time, and the next one can only show up ~9 seconds after the last one dies. Granny still starts with only the stick.

v30: The map starts at the original size (1800x1300) again and grows a step every wave as the enemy count rises (up to 4800x3900).

v31: Offline goons no longer get any speed boosts (no combo lunge speed-up, no chase/kid sprint, no rage speed-up, no 1.25x run); they just run at their normal speed. Online mode unchanged.

v32: Map is built once at the start (1.5x, 2700x2080) and never changes during play (no houses/trees/crates appearing or vanishing). Goon knockback capped and carriers no longer sprint offline. Offline goons always head for Granny (no roaming). Next wave starts as soon as 1 goon is left, spawning is faster, so there are no gaps between waves.

v33: FIXED the goon 'swiping across the screen': when a goon noticed a kid, the kid's map position was written into the goon's knockback velocity, flinging it across the map. Goons now keep their kid target for a few seconds (no flip-flopping between kid and Granny) and steer smoothly. New smooth cinematic camera: eased follow with gentle look-ahead in the direction Granny moves.

v34: Waves 1-2 are punchers only (more of them each wave), pistol goons join from wave 3, rocket goons from wave 4 (one at a time), shotgun goons from wave 6, snipers from wave 8. SMG goons removed offline. Shotgun, rocket and sniper goons now stop and show a red '!' warning bubble for about half a second before they fire.

v35: Punching goons now spawn in groups of 2-4 and make up most of every wave. Gun goons (pistol, shotgun, rocket, sniper) are limited to at most 2 alive at a time (rocket still max 1). The getaway-car ambush warning lasts 1 second (was 2.8) and only punching goons jump out of the car.

v36: FIXED the mobile freeze (the new BOMB touch button crashed the touch HUD every frame). DASH button now sits just under the minimap, with the BOMB button below it.

v37: Removed the RAGE! bubble above goons. Offline, at most 5-10 goons are on the map at once (5 at the start, +1 every 2 waves, max 10), which also fixes the lag from big crowds.

v38: Missile goon now appears inside the scene (about 220-310px from Granny, with a clear line of sight), stands still once he has a shot, shows a red dashed aiming line plus a MISSILE! warning bubble for about 1.1 seconds, then fires a straight (non-homing) missile along the locked line, so Granny can dodge by moving.

v39: Three moonlit ponds are placed on the map each run: dark wet shore, glowing moon reflected under rippling water, expanding ripples, glints, lily pads, a soft moon-glow on the surrounding ground, and they show on the minimap. Units can't walk through them; flowers don't float on them.

v40: Darker, shinier night (deep blue darkness with brighter lamp/window/safe-zone glow). The moonlit ponds now sit OUTSIDE the play area, behind the border hedge (not inside the arena); the camera can scroll a bit further past the edge so you can see them.

v48: Streetlights are drawn on the top layer: always above buildings, trees, goons and Granny.

v49: MOBILE PASS. Touch buttons (DASH / BOMB) now sit in the bottom corner on the aim-thumb side (mirrored when Left-Handed is on), no longer overlap the minimap, and lift above the weapon bar on narrow/portrait screens. HUD is a bit more compact on phones, the tip message sits clear of the HUD, the camera is zoomed in ~25% on touch devices, the render resolution budget is lower on phones (smoother frame rate), the quality auto-drop reacts faster, and 90+/120Hz screens are capped near 60fps for steadier play. Desktop is unchanged.

v50: DARKER + BLOSSOMY. Deeper, slightly violet night; half the trees are now pink cherry-blossom trees (the rest carry blossom clusters); a petal carpet and soft pink glow patches on the grass; many more drifting petals.

v51: LESSER BLOOMS. About 1 in 6 trees is a pink cherry-blossom tree (was 1 in 2), green trees carry only a few blossom dots, the petal carpet on the grass is about a quarter as dense and fainter, the pink glow patches are far fewer and softer, and far fewer petals drift through the air.

v53: MOBILE CONTROLS REVERTED. Move with the LEFT thumb on a FIXED joystick (always visible in the bottom-left corner, it no longer follows your thumb); hit with the RIGHT thumb (hold and swipe to aim and attack); the DASH and BOMB buttons now sit in the bottom-right corner. Left-Handed mode mirrors everything (stick on the right, hit + buttons on the left).

v54: BOSS-FIGHT AUDIO. The in-game music now has four intensity layers that fade in and out with the action: calm lo-fi (nobody near), tension (low string drone, war drums, chugging basses), battle (driving 16th-note strings, brass stabs, sub boom, double drums, cymbal swells, choir pad) and boss climax (heroic high-string melody, snare backbeat, fast hats; tempo still rises with the wave). Intensity comes from how many goons are close, elite/heavy/sniper/rocket goons, the getaway-car ambush, Granny's low health and the wave number. Weapon and impact sounds were rebuilt with a sharp crack, a deep thump and a hall-reverb tail (pistol, SMG, shotgun, sniper, missile, stick swing, hits, kills with a rising soul shimmer, bombs, car crash). The music ducks briefly on bombs, shotguns, missiles and when Granny is hurt. A new wave starts with a gong, deep drum and brass-chord stinger. The music keeps its place when you pause or open the shop, and recovers cleanly after frame stalls on phones.

v55: SOLID VANS + HOLLOW-KNIGHT LOOK.
- The enemy vans are now solid like the cars: Granny, goons, kids and bullets can't pass through them. Goons walk to the open sides of the van to load a kid, and Granny frees kids by standing next to the van. The two side vans sit a little further from the map edge so nobody gets stuck behind them.
- World mood: deep blue-teal night with a stronger vignette, a cool moonlit colour grade, faint moonbeams, drifting soul motes and dark foreground silhouettes (hanging vines, grass and ferns) that move with a little parallax.
- Ground details: glowing blue mushroom clusters and lilac lumabloom flowers (they light their surroundings), fern tufts and mossy cairns, placed around the town and kept clear of roads, houses, cars, vans and the safe zone.
- Houses: moss patches, cobwebs in the roof corners, hanging ivy and tiny glowing lichen.
- Granny: lilac knitted shawl with a glowing brooch, a cape that flutters behind her as she moves (and streams out when she dashes), ribbons on her bun, embroidered hem, moonlit rim on her hair and gown, and three soul wisps that orbit her (blue when calm, pink when happy, warm red when angry).
- Everything extra is cached or drawn cheaply and switches off on the lowest quality level.

v56: GRANNY REDRAW (gritty storybook look from the reference picture).
- Dark plum shawl draped over her shoulders with a streaming plum cape behind her, plum sleeves with brass cuffs, and a long worn gray-green dress with dirt stains, darker folds, and an embroidered brown hem band with little tan diamonds.
- Weathered tan skin, wrinkles, eye bags, heavy eyelids, round brass-framed glasses with a warm tint, stern furrowed brows and a flat frown when calm, a fierce scowl when enemies are close, and a small proud smile when leading kids to safety.
- Silver bun with a wooden hair stick and loose flyaway strands (the pink flower and ribbons are gone), a warm golden backlight rim on her hair and dress, dull brown boots, and warm dust motes floating around her instead of the cold blue wisps.
- Her stick is now a rough knotted wooden club with rope wraps on the grip; the fallen Granny sprite matches the new outfit.

v57: Granny's dress bottom is now plain: a simple solid brown hem band, with no diamond pattern, no dirt spots and no tear marks (as in the reference picture).


WARDROBE (v58)
- MAIN MENU > WARDROBE: buy and equip clothes and accessories with blood (litres). Four categories: Outfits, Shawls, Hats, Shoes (mix and match).
- Blood is banked automatically from every solo run (every litre you collect, plus a bonus for kids saved and waves cleared) and saved in the browser. An old coin balance carries over as blood.
- The preview shows Granny wearing the selected piece before you buy it. Keys: arrows to browse, 1-4 for tabs, Enter to buy/equip.

v59: removed the dark vine/grass/fern overlay that stayed on the screen edges; ground grass is now richer (colour patches, layered tufts, clover, dry-grass specks).

v60: van kid-count pointers are now drawn as the very last layer, above the HUD, buttons and weapon bar, with a white outer ring for visibility.

v61: the how-to-play guide (shown at the start of a new game and under HOW TO PLAY) now has 7 steps, including THE RULES, ARROWS AT THE SCREEN EDGE and MARKERS IN THE WORLD.

v62: fixed the last how-to-play step (BACK no longer covers the LET'S GO, GRANNY! button). The controls step, shop hint, music hint, wardrobe label and online lobby now show keyboard/mouse wording only on PC and touch wording only on phones and tablets.

v63: the ad-based REVIVE (AD) button on the game-over screen is switched off for now (flag REVIVE_ADS near the top of index.html; set it to true to bring it back). PLAY AGAIN, CONTINUE and MAIN MENU are unchanged.

v64: NEW LANDING SCREEN. The title screen is now a moonlit street (moon with drifting cloud streaks, gabled rooftops with flickering windows, mist, cobbles, a street lamp, drifting petals and warm motes) with the real in-game Granny standing in it (she wears whatever you equipped in the Wardrobe). New title lockup: spaced GRANNY’S over a red REVENGE with a stitched outline. The glossy purple buttons are replaced by a clean text menu with a stitched side rule and a gold marker on hover; emoji removed from WARDROBE and PLAY ONLINE, and PLAY ONLINE no longer pulses. Sub-screens (Options, Settings, Credits, How to play, Wardrobe) now sit on a dimmed version of the scene. Layout adapts to phone portrait and landscape.

v65: WHOLE-GAME LOOK MATCHES THE NEW LANDING SCREEN. Every panel, HUD box, button, the pause menu, shop, wardrobe, game-over screen, options/settings and the online lobby swap the purple-and-gloss look for deep moonlit teal with cream stitched borders, muted gold highlights and cream text. Buttons lose the glossy stripe and get a stitched inner line; panels have tighter corners and no shine.

v66: TITLE TEXT + KIDS. New title lockup: a brush-script Granny’s tucked over the top of a stitched red REVENGE, a diamond divider, an italic serif tagline and a spaced-out BEST line (Kaushan Script and Cormorant Garamond load from Google Fonts, with system fallbacks offline). The music hint is now a small dashed pill. Kids bring the title screen to life: two play tag back and forth along the street behind Granny, and two hop for joy beside her with little hearts floating up.

v67: HORROR TITLE + SERIOUS KIDS. The title is now rough brush lettering: cream GRANNY’S over a blood-red REVENGE (slanted, chipped dry-brush edges, wet highlights, blood specks) with blood that keeps dripping from the letters and falling away, an uneven flicker/blackout like a dying light (REVENGE flickers hardest and glitches sideways), a red glow behind it, and the tagline SHE TAKES THEM BACK. / NO MATTER WHAT. (Anton font from Google Fonts, Impact offline). The jumping and tag-playing kids are gone: two frightened kids now stay close to Granny, shivering, with worried faces and a tear now and then.

v68: Only Granny stands on the title screen (kids removed). The title no longer flickers, blacks out or glitches (the blood still drips). Menu screens now SLIDE: opening Options, Settings, How to play, Credits, Wardrobe or the new-game prompt slides the old screen out and the new one in (and back again), the title slides away while the scene dims smoothly, and clicks are ignored for the third of a second the slide takes.

v70: TITLE MATCHES ARTWORK. No glow or cream halo: flat cream GRANNY’S and flat red REVENGE with a dark outline, both fully readable (REVENGE no longer covers GRANNY’S), tagline tucked right under.
v70 (also): BACKGROUND SHADOWS. Dark silhouettes of kidnappers (some holding clubs) and two scared kids lurk behind Granny on the title screen; the kids shiver slightly.

v71: CLEAN GRANNY. New sprite: porcelain skin, soft silver hair with a side-swept fringe, tidy high bun with a scrunchie, thin round glasses, big shiny eyes, gentle smile (calm), happy and angry faces kept, cardigan over a cream blouse with peter-pan collar and pearls, lace-hem gown, little Mary-Jane shoes. Removed the wrinkle lines, heavy frames, side-bun antenna and the flat 'pedestal' feet. Wardrobe, hats, weapons and gameplay are unchanged.

v72: PICK-1-OF-3 LEVEL-UP PERKS (solo). Every level-up now freezes the game and offers 3 perks; Granny keeps one (keys 1/2/3, click, or tap a card then tap again). Gun unlocks and the +1 bomb still happen automatically, the picker comes on top. Several level-ups from one kill queue up one after another. The first card is always a lasting upgrade; the other two can also be one-time boosts. Lasting perks stack: Hard Knocks (+15% damage), Iron Hip (+30 max HP), Thick Cardigan (-10% damage taken), Quick Knees (+8% speed), Slippery Slippers (faster, longer dash), Nimble Fingers (+10% attack speed), Lucky Swing (+10% crit chance, 2.2x), Long Reach (+10% stick reach), Soul Sipper (heal 2 HP per kill), Cookie Jar (cookies heal +20, drop more), Bandolier (+50% ammo drops, instant refill; only offered with a gun), Bomb Squad (+2 bombs, wider blasts), Lucky Purse (shared with the shop upgrade). One-time boosts: Fresh Cookies (full heal, only offered when hurt), Rage Tonic, Knitted Shield, Zoom Sneakers, Rainy Day Fund. Maxed perks are never offered again. Perks are saved with the run and restored by CONTINUE. Online mode is unchanged (keeps the old random level-up reward).

v73: perk picker restyled to match the HUD (teal gradient cards, cream stitched borders, gold highlight, moonlit backdrop with drifting motes). Cards have accent-coloured medallions, a lift + shimmer on the selected card, a confirm animation with sparkles, and a "YOUR PERKS" pill. Active perks now also show as a small chip row in the HUD (under the message toast; capped at 8 chips on phones with a +N overflow). Input is locked briefly after the picker opens and between chained level-ups so a held attack button can't pick by accident.

v74: the HUD perk chips now sit directly to the right of the kids-in-van bar (same height), fitting as many chips as the space allows with a +N overflow, instead of floating under the message toast.

v75: Space bar no longer selects anything in the level-up perk picker or the shop (Enter or click/tap only), so the attack/dash key can't pick or buy a power-up by accident.

v76: BOSS FIGHT after wave 5. Wave 6 (and every 5th wave after: 11, 16, ...) brings THE KIDNAPPER KING, a huge purple kidnapper with a big health bar (bottom of the screen) and an off-screen skull arrow.
- He SNIPES KIDS directly: a pink dashed aim line and a "!" mark the kid for about a second, then a fast shot kills the kid. Granny's swing can swat the bullet away, or the kid can run out of the line.
- He SHELLS GRANNY'S HOME: he walks toward the house, red reticles appear on it, then 3-5 shells fall. The house shows cracks, fire and smoke and has its own HOME bar. If the home reaches 0 the game is lost. Hit the boss during the aiming moment (about 5% of his health) to STOP the barrage.
- He ATTACKS GRANNY: a 3-volley shotgun burst (dashed warning line) and a ground SLAM (red circle) when she gets close. Below half health he is ENRAGED (faster attacks and walking).
- Beating him repairs the home completely, drops cookies, and gushes a flood of blood (about 15 L), XP and score. Each later boss is tougher. A few goons still join the fight; the next wave only starts once the boss is down. Offline mode only.

v84: THE BOSS COMES BACK STRONGER. The Kidnapper King returns after every 5 waves (waves 6, 11, 16, 21, ...) and every visit is tougher than the one before. His tier now comes from the wave number, so it is also right after "Continue" (before, a continued game always brought back a first-tier boss).
Each tier adds (with caps so it stays fair): +900 base health, +15% damage, +6% walk speed, +8% attack speed, shorter warning times on his kid snipe and slam (never below a fair minimum), a bigger slam circle, longer shotgun bursts (every 2nd tier), up to +3 missiles per barrage, up to +3 goons per reinforcement drop (SMG goons from the 2nd boss, shotgun goons from the 4th; from the 2nd boss on his drops also never add a rocket goon while one is already alive), home-barrage shells that hit up to 25% harder (still 3-5 shells, so a single barrage can never wipe out the whole home), a home barrage that takes more damage to interrupt as his health grows (capped at 160 damage) and an earlier enrage (up to 66% health).
Each return also looks different: a new body colour, slightly bigger, a Roman numeral by his health bar (tinted to match his colour), "THE KIDNAPPER KING II / III / ..." on the boss bar and a "BOSS RETURNS - STRONGER!" banner. When you beat him, the message tells you which wave he comes back on. Offline mode only.

v85: on short screens (phones in landscape) the "BOSS INCOMING / BOSS RETURNS" banner now sits below the message pill instead of behind it, so the whole text stays readable.

DEMO UPDATE: the game starts on the small map with 2 vans. The town grows by one lot column and row every wave (up to 6 times), a 3rd van appears at growth step 2 and a 4th at step 4. Online is disabled (coming soon). Kill blood: enemies drop about 0.4-1.6 L, bosses about 15 L (see v138).
BOSS UPDATE: the boss now fires a fast machine-gun stream aimed right at Granny and sweeps a rotating laser (telegraphed first, blocked by buildings). While a boss is alive every goon (and the boss) goes only for Granny and ignores the kids; once the boss is down they go for kids and Granny again.

v97: BOSS WAVE TUNING. (1) Fewer goons once the boss wave starts (from the "BOSS INCOMING" banner until he is defeated): at most 2-4 regular goons alive at once (was up to 8) and a new one only every ~3.5 s (was every ~0.7 s); the boss's own reinforcement drops come less often (every 15-20 s) and never push the goon count above 5-6. (2) No new kidnappings during the boss wave: goons stop spawning with a kid in their arms and nobody grabs a kid until the boss is dead (a goon that was already carrying a kid when the boss arrived still runs for the van, so you can rescue him). (3) Every boss attack now has a warning: a beep, a pulsing "WARNING: <attack>!" bubble with a countdown bar over the boss, a "<attack> INCOMING" banner above the health bars (visible even when the boss is off-screen), plus a message line. Wind-ups: slam 0.7s+ (was 0.45s+), gun burst 0.85s (was 0.5s) with a red lane toward Granny, laser 1.05s, missiles 0.95s, reinforcements 1s. The home barrage keeps its existing "TO THE HOME!" / "HOME UNDER FIRE!" warnings.

v98: BOSS DAMAGE IS NOW A PERCENTAGE OF GRANNY'S MAX LIFE. Earthquake (slam) takes 50%, each laser hit takes 25% (at most one laser hit per second, so one sweep = one hit), and each machine-gun hit takes 10%. Dashing through still dodges all three; armor perks still shave a little off. The machine gun is now called "MACHINE GUN" and has a longer 1-second warning (beep, pulsing bubble over the boss, "MACHINE GUN INCOMING" banner and a red lane toward Granny); the warning messages for the earthquake and laser also tell you how much life they take.

v99: VAN RULE CHANGED FROM 5 TO 10. The game is now over when 10 kids are locked in the same van (was 5). Updated everywhere it is mentioned: the game-over text, the 'KIDS' HUD bar (now 10 icons and 'VAN n/10'), the van badge counter, the in-game help/tutorial lines and the intro text.

v100: NEW-GAME INTRO CINEMATIC. Starting a new game now opens a dark cinematic: black screen, a stuttering child whispers "Hello?", "Grandma, you there?" and "They're all around us here and they're gonna kill us", a sudden gunshot and silence. Then Granny stands crying in front of her house at night, the title slams in with dripping blood, and six bloody story cards explain the game (kidnappers, vans, Granny's weapons, rescuing kids, the Kidnapper King). Click/Enter advances, SKIP (or Esc) jumps to the old "I'M READY" screen. Voice uses the browser's speech synthesis (subtitles always shown); blood fonts load from Google Fonts online (Anton fallback offline). Granny now also STARTS the game standing right in front of her house.

v101: CUTSCENE FIXES. (1) FIXED THE FREEZE: the title slam played a sound with no size, which threw an error inside the game loop and froze the game; the cutscene now also catches any error and ends safely instead of freezing, and the story cards now start by themselves after the title. (2) Tap/Enter during the black-screen part jumps to the title. (3) New order: kid says hello and "grandma you there?", a distant gunshot, a gruff kidnapper says "Find more of them.", the kid says "They're all around us here... and they're gonna kill-" and a second gunshot cuts him off before "us". (4) Voices: real recordings in the voice/ folder are used when present (see voice/README.txt); otherwise the most natural voice the browser has is picked, with softer pitch and hesitations. (5) Lighter drawing (no blur glow, cached vignette, no invisible world render during the black screen).

v102: REALISTIC TEARS. Tears now well up at the lower lid, run down the cheek on a curved path leaving a wet shiny trail, gather at the chin and drip off with gravity; the eyes get wet red-rimmed lids and a glassy shine, the cheeks flush. The slow push-in on Granny's face is a little closer.

v103: REAL VOICE-OVERS IN THE INTRO. The opening now plays your three recordings (voice/kid1.mp3, goon.mp3, kid2.mp3) with subtitles timed to each phrase: the kid calls Granny ("Hello grandma? you there? ... I'm scared"), a heartbeat and footsteps close in, the kidnapper laughs "Got one boss!! ... wait, are you on a call?", the kid whispers "Please... no...", silence, then the gunshot, Granny crying at her house, the title and the story cards. The old computer-voice lines and the extra distant gunshot were removed.

v104: CUTSCENE COMPLETED + REALISTIC TEARS.
(1) FIXED the intro ending by itself about 5 seconds into Granny's crying: the v102 tear code threw an error (negative radius), the safety net ended the cutscene, and the title, story cards and hand-off never played. They now play every time, and a drawing glitch can no longer cut the cutscene short.
(2) New tears: wet red lids with a glossy tear film, a bead that swells on the lower lid, spills over her glasses and runs down the cheek in stop-start bursts leaving a wet streak, gathers and stretches at the jaw, then falls and leaves a tiny splash and a dark wet spot on her cardigan. Sobs add bigger tears.
(3) Granny has a crying face during the scene (sad brows, heavy lids, flushed cheeks, trembling frown) and the camera slowly pushes in to a real close-up of her face; each sob gives the frame a little nod.
(4) Voice-overs: the three clips are unlocked for phones/tablets when the game starts, and the intro briefly waits for the first clip to load so voice and subtitles stay together.
Flow: black screen + 3 voice clips with subtitles -> gunshot -> Granny crying at her house (push-in) -> title -> 6 story cards -> I'M READY -> how-to -> game.

v105: INTRO VOICES ARE ALWAYS YOUR MP3 FILES.
(1) The browser's built-in computer voice is gone from the game completely. Before, whenever the voice/ folder could not be reached (index.html opened on its own, a phone, a web host without the folder) the intro quietly fell back to that computer voice.
(2) voice/kid1.mp3, goon.mp3 and kid2.mp3 are now built into index.html byte-for-byte (verified identical to the files) and played from memory through the game's own audio engine, so the intro speaks with your recordings everywhere: double-clicked file, local server, phone, any web host, with or without the voice folder.
(3) The clips start exactly on their subtitle cues, follow the Volume setting (full level at the default), obey Mute (M) and the Sound effects option, and stop at once when the intro is skipped. If a clip ever cannot be decoded it stays silent and the subtitles still show.
(4) The heartbeat, wind, footsteps and gunshot around the voices are still generated by the game; only the spoken lines come from the mp3 files.
To change a recording: replace the file in voice/ and re-embed it (the three <script id="cn-mp3-..."> blocks at the top of index.html hold the base64 of each file).

v114: NEW SOUNDTRACK - "BLOOD DEBT" (all music and SFX rebuilt for a dark, brutal REVENGE feel; nothing blossomy left).
(1) In-game BGM: a heavy D-phrygian revenge theme at 146-166 BPM (the tempo creeps up with each wave): heartbeat kick + war drums, distorted palm-muted chugs, dissonant tremolo strings (semitone + tritone stacks), a screaming lead, brass stabs, a siren wail and wet gore percussion. Four layers fade in with the danger around Granny (calm base -> attack -> frenzy -> bloodlust for bosses / heavy pressure) and it is always intense, never calm.
(2) It starts ONLY when Granny starts fighting: her first swing / shot, a hit she lands, or a hit she takes. It slams in on the downbeat of bar 1 (crash + brass cluster + sub drop), keeps playing for the whole run (pause / shop fade it and it comes back), and a new run waits silently for the next first strike. Enemy-only noises near her do not trigger it.
(3) Default MUSIC volume is 40%. New "Music Vol" row in Options (- / + in 5% steps, saved), independent of the master Volume. B still toggles music, M mutes everything.
(4) Every SFX is tuned to the soundtrack: all pitches come from the same key (D phrygian), every thump / boom / shot falls onto the root D like the drums, and impacts carry gore layers (wet squelch, bone crack, bubbling blood). Musical SFX (pickup, level-up, chime, wave horn + drum roll, siren, honk, car alarm) are locked to the BGM's 16th-note grid so they land ON the beat, and every kill / explosion / level-up fires an in-key brass stab on the next 16th. Explosions still duck the music.
(5) The front-page theme is now a slow, ominous revenge lament (black drone, heartbeat, tolling bell, twisted music-box melody, war drum); it follows the Music Vol setting too.
(6) On Medium / Low graphics (or when AUTO quality drops) the BGM drops a few extra layers (16th hats, wet slaps, 3rd string, high lead double) so phones stay smooth.
Where to tweak: sound code sits between "// ---------- MUSICAL KEY" and "// ---------- CAR DAMAGE" in index.html (kf() = note table, RT / RFP / LDP = chord roots, riffs and lead line, bgInt() = how fast the layers rise, musK() = music volume mapping).

v119: NEW GAMEPLAY SOUNDTRACK - dark cinematic score, built from the sound of the intro cutscene when the camera pushes in on Granny's face.
(1) The old in-game BGM (fast metal riff, screaming lead, siren wail, brass stabs, hi-hats) is gone. It clashed with the rest of the game and grated on the ears.
(2) The new "BLOOD DEBT" is made from the same ingredients as that cutscene moment: a black sub drone that slowly bends upward, the lub-dub heartbeat (it is the pulse of the whole song), distant wind, the deep boom that slams in when GRANNY'S REVENGE appears, and a low tolling bell. Everything sits in the low / low-mid range, so nothing is shrill (tempo 100-122 BPM, creeping up with each wave).
(3) It still grows with the action: calm = drone + heartbeat + wind; fight = war drums + slow dissonant strings (semitone + tritone stacks) + a rising wind into every boom; frenzy = growling bass pulse + a haunting ghost voice with a dark echo; boss / heavy pressure = double-time taiko, extra booms and a choir cluster.
(4) Unchanged: it starts ONLY when Granny starts fighting (slamming in on bar 1 with boom + bell + heartbeat), default MUSIC volume 40%, the Music Vol option, B toggles music, M mutes everything, the key is still D phrygian so every SFX stays in tune, and kills / explosions still get an answering hit from the music (now a deep thump + low groan instead of a brass stab).
(5) Lighter on phones: about half as many audio nodes per second as before, and on Medium / Low graphics it also drops the whisper breath, wet slaps, the 3rd string and the high ghost double.
Where to tweak: bgDrone / bgHB / bgBoom / bgBell are the cutscene-style instruments, RT / RFP / LDP = chord roots, bass riffs and ghost melody, bgInt() = how fast the layers rise, musK() = music volume mapping (all inside the "IN-GAME BGM" block of index.html).

v120: GRANNY NEVER SMILES. Removed every smile from her face everywhere (gameplay, wardrobe preview, landing screen, intro, online). Calm and leading-kids faces are now stern: straight brows with lower inner ends and a flat pressed mouth. The happy open-smile face and the happy ^ ^ eyes are gone, and blinking is a flat line instead of a smiling curve. Angry and grieving faces are unchanged.

v121: LAG-FREE PASS. Same game, same look, far less work per frame, and the cost can no longer run away as the scene fills up.
(1) Goons are now drawn from cached sprites (legs / torso / head / mohawk / weapon) instead of ~180 vector calls each. Only the arms + weapon are still drawn live, so aiming stays exact. All walk / aim poses are pre-rendered in the first second of a run, so the first wave never meets a cold cache, and a per-frame cap on new sprites means a cache miss can never cause a hitch.
(2) Adaptive crowd detail: the goons closest to Granny always keep full detail; when a frame runs long the game quietly simplifies the farthest ones (weapon sprite, no arms, no full-HP bar) and trims particles, then restores them as soon as there is headroom. Elites, kid-carriers, raging goons and bosses are never simplified.
(3) Goon-vs-goon pushing was N x N (every goon checked every other goon). It now uses a grid, so 400 goons cost about what 40 used to. Bullet-vs-goon hits skip far goons with a bounding-box test. Per-frame temporary arrays were removed (less garbage collection = fewer micro-stutters).
(4) Text (HUD numbers, labels, floating damage, van badges) is rendered once into tiny sprites instead of being outlined + filled every frame; speech bubbles, HP bar frames, HUD panels, tree trunks, barrels, weapons and the minimap background are cached the same way. Text sizes that used to animate (rage icon, combo text) are snapped so they cannot flood the cache.
(5) Full-screen effects are cheaper: the colour grade + vignette + sun tint are baked into small sprites, and all light halos, flora glow and the moonbeams are accumulated in a low-res glow layer and added to the screen in ONE blit instead of dozens of big additive draws.
(6) Path-finding flood fills (the flow fields goons follow) are ~2x faster, give identical results, and are spread over two frames so the periodic refresh no longer lands as one hitch.
(7) Offscreen barrels and particles are no longer drawn.
Measured in a CPU-only test browser (the worst case for drawing): update() with 400 goons went from 36 ms to 4 ms; one goon costs ~0.12 ms to draw (was ~0.21 ms), ~0.08 ms when simplified; a 300-goon stress scene runs ~2.5x faster; a normal scene is ~2.4x faster. On a normal GPU browser the gain from fewer / cheaper draw calls is larger.
Where to tweak: LODN (full-detail goon count, starts 44, governor keeps it 6-60) and PCAP (particle cap) in the "PERF v121" block just above the ENEMIES section; perf() is the frame-time governor; enp() is the sprite cache (ENPMAX / ENBMAX = cache size / new sprites per frame); txDraw() is the text cache.

v127: THREE ENEMY DEATH TYPES. (1) Default: the goon is knocked flat, sprays blood the way the hit came from, leaves drops along the ground and lies in a blood pool before fading. (2) Blood explosion: the body pops into a huge cloud of blood, flying gibs and a wide stain (bombs, rockets, big overkill hits and bosses always burst). (3) Skeleton: an x-ray flash turns the goon into a skeleton that collapses into a pile of bones (no blood). With Blood switched OFF in Options, bursts are replaced by skeletons / clean drops. Works the same online (clients build the effect from the synced death type).

v128: BLOOD SPRAY (Total Overdose style). One in three normal kills now shoots pulsing jets of blood out of the body: the corpse lies there twitching while 3 jets spurt every 0.15s (strong at first, fading over ~2 seconds), the drops fly as streaks and land as little stains on the ground. Bombs/rockets/bosses still use the blood explosion or skeleton, and nothing sprays when Blood is OFF in Options. Works online too (each player builds the spray from the synced death type).

v129: VIBRATION ONLY FOR COMBAT. Phone vibration now happens only when Granny kills an enemy (clear buzz: short for goons, longer for heavies/elites, triple pulse for bosses) and as a very faint 9 ms tick on each hit she lands on an enemy (at most one tick every 70 ms, so rapid hits feel like a light tremble). Removed the old vibrations for taking damage, lost kids, level-ups, weapon switching and shop/wardrobe purchases. The Vibration ON/OFF option still works (turning it on gives one test buzz). Screen shake is unchanged.

v130: SCREEN SHAKE ONLY ON KILLS. Granny no longer shakes the screen while she beats enemies: removed the shake from every swing, every hit that lands (including combo finishers), gun/shotgun recoil and rocket launch. The screen now shakes when she KILLS an enemy (small for goons, bigger for heavies/elites, biggest for blood explosions; bosses keep their own big shake). Explosions, taking damage, getaway cars and boss events still shake as before.

v131: THE BOSS IS NOW A HUMAN. The purple monster (THE KIDNAPPER KING) is gone. Wave 6 (and every 5th wave after: 11, 16, ...) brings THE BUTCHER: a big man in a blood-soaked long coat with a shaved scarred head, bloody headband, gritted teeth with a gold tooth, a bandolier of shotgun shells, bloody gloves and a soaked hem. He leaves bloody footprints, drips blood and bleeds more the more he is hurt (all of it follows the Gore setting; with Gore off he is a clean gunman). He walks straight at Granny and starts killing her: no more shelling the home, no pods, no slam, no laser (the home only shows a bar if something damages it).
(1) A DIFFERENT GUN EVERY TIME SPAN. He keeps one gun for ~8-9 seconds, then swaps to another (short no-fire pause with a "<GUN> INCOMING" banner, a bubble over his head and a message). The order is shuffled, the same gun never comes twice in a row and he never opens with a wind-up gun. A bar under his health bar shows the gun in his hands and how much time is left on it.
   PISTOLS - one in each hand, quick aimed pairs.   SMG - sprays 9 bullets.   SHOTGUN - 7 pellets, he charges in close.   ASSAULT RIFLE - accurate 3-round bursts from far away.
   SNIPER - a red laser tracks Granny, then LOCKS for 0.34 s, then one huge bullet (30% of her life). Step out of the line when it locks.   MINIGUN - 0.9 s spin-up (warning lane), then a 3 s stream that sweeps slowly after her. Strafe across it.   ROCKETS - a volley of 3+ rockets that land on red circles.
(2) FAIR. Every bullet takes a % of Granny's max life (so it scales with her level), his shots only lead her a little (strafing still works), a stick swing swats his bullets out of the air, a dash dodges everything, and the 0.3 s of invulnerability after every hit still applies. Below half health he is ENRAGED (faster fire, faster walking, shorter spans, red glowing eyes).
(3) HE STILL COMES BACK STRONGER every 5 waves (+900 health, +15% damage, +6% walk speed, +8% fire rate, +1 rocket per volley, capped), with a new coat colour, a Roman numeral and "THE BUTCHER II / III / ..." on the boss bar. Beating him gushes a flood of blood (about 15 L), XP and score. Offline mode only.
(4) Where to tweak: the "v131 BOSS" block in index.html. BOSS_NAME = his name (HUD, banners, intro slide). BOSS_DMG = damage multiplier (0.7 easier, 1.3 harder). BOSS_SPAN = how long each gun lasts (0.5 = swaps twice as often). The BG table holds every gun (span, preferred distance, fire rate, spread, bullet speed, damage as a share of Granny's life). drawBoss() is his sprite; BPAL holds the coat colour of each return.

v132: THE BUTCHER GOES CINEMATIC (Hollow-Knight style) AND GETS 6 MORE GUNS.
(1) ENTRANCE CINEMATIC. When a boss wave starts the world freezes, black bars slide in, the HUD fades and the music drops. The camera pans to him, he walks out of the dark with his head bowed under a shaft of light (dust motes, ground fog, embers), stops, a heartbeat, he looks up, racks his guns and his eyes ignite, a bell tolls and the TITLE CARD falls: "THE BUTCHER - Butcher of the Night" (new subtitle on every return). The camera glides back to Granny, the bars slide out, his ornate boss bar fills up and the fight starts. About 5.6 s the first time, 4 s when he returns. Press Space / Enter / click / tap after 1 s to skip it.
(2) RAGE CINEMATIC (below half health): hit-stop freeze, camera punch-in on him, red flash and shock ring, he throws his head back and roars, "He stops holding back", then he swaps to a new gun.
(3) DEATH CINEMATIC (the killing blow): freeze + white flash + a ringing in the ears, slow motion and near black-and-white with black bars, the music cuts out, he drops his guns, kneels and bleeds, topples with a thud, dissolves into embers, and a gold "FELLED - He will be back on wave N" card. Rewards (blood, XP, score) and the level-up perk screen come after the scene.
(4) 13 GUNS (6 new): REVOLVER (slow heavy shots that lead you), TOMMY GUN (a fan of bullets sweeps across an arc drawn on the ground), SAWED-OFF (two point-blank barrels), GRENADE LAUNCHER (lobbed grenades into red circles), FLAMETHROWER (a river of fire with a tank on his back, he advances), FLARE GUN = AIRSTRIKE (a flare goes up, then shells fall one after another along a red lane across Granny). Plus the 7 from v131. Each one has its own sprite, sound, warning and way to dodge.
(5) HOLLOW-KNIGHT-STYLE BOSS BAR at the bottom: name in letter-spaced capitals, thin bone-coloured frame with diamond ends, a pale "ghost" of the damage you just did, and the gun he is holding with the time left on it.
(6) A MORE BEAUTIFUL BOSS: a flowing scarf that streams behind him, a butcher's cleaver and meat hooks that swing on his belt, glowing eyes, breathing, dark mist crawling around his feet, a flapping coat hem, a flamethrower tank on his back when he uses it. He now appears on open ground (never behind a tree).
(7) Tweaks: nothing opens (shop, bombs) during a scene; the screen-shake option still applies; the title card uses the Cinzel font (falls back to Georgia / Times offline).
Where to tweak: "v132 CINEMATICS" block in index.html (CIN holds every timing; BOSS_TITLES = the subtitle of each visit; the D arrays in bcIntro are the intro durations) and the "v132 BOSS" block (BOSS_NAME, BOSS_DMG, BOSS_SPAN, and the BG table with every gun).
(8) BUG FIX: the boss's hit-flash timer never counted down (since v131), so after the first hit he stayed white. Fixed.
(9) Gun tuning: the tommy gun now wipes its fan back and forth (windshield-wiper) and hits harder, the flamethrower and airstrike hit harder, the revolver is a little less accurate against a strafing Granny. The boss scarf now streams behind him even when he stands still.

v133: BOSS UNSTICK. When the boss gets wedged against a collider (house, car, tree, fence...) for about a second he now shows a BOMBS warning, steps a little back, and throws 2 grenades at Granny (3 when enraged), then goes back to his current gun and flips his strafe side to get around the obstacle. 4.5 s cooldown so it never spams; it never interrupts a sniper/minigun/rocket/flame attack in progress.

v135: THE BUTCHER'S ROAD. When the boss appears, a NEW PATH OPENS through the town from Granny to him. The game finds the cheapest walkable route between Granny and the spot where he walks in (houses, vans, barrels and cars are never touched, the route prefers gaps that are already open), then every crate and tree that stands in that route crumbles away with dust and splinters (a thud for the first few), starting next to Granny and running out to the boss. A dirt road with red arrows running toward him is painted on the ground, a dashed red line shows it on the minimap, and "A NEW PATH OPENS" pops up over Granny when it starts. The entrance cinematic plays first; the road unrolls right after it, so you see it open. The road stays while he is alive and fades out after he falls; the crates and trees it removed stay gone until you start a new game (then everything comes back). Every boss visit (waves 6, 11, 16, ...) opens a fresh road from wherever Granny stands. Offline only, like the boss.
Where to tweak: "v135 THE BUTCHER'S ROAD" block in index.html, just above spawnBoss(): BR_W = half width of the lane that gets cleared (46), BR_SOFT = how much the route dislikes cutting through a crate/tree (8; higher = it walks around more and clears fewer), BR_SHOW = how fast the road unrolls in px per second (950).

v136: STRONGER + CINEMATIC BOSS WEAPONS, TOUCH DAMAGE. (1) All his guns hit harder: BOSS_DMG is 1.3 (was 1) and most guns also got more bullets per burst, faster/harder bullets, bigger pellet counts (shotgun 11, sawed-off 14), a faster minigun / tommy gun / flamethrower, 4-round rocket and grenade volleys, a 10-shell airstrike and bigger blast radii (rocket 76, grenade 92, airstrike 80). (2) Cinematic look: every shot throws a muzzle flash, a brass casing and a recoil kick (heavy guns shake the screen); his bullets are hot glowing tracers that leave embers and light the ground; wind-up guns (minigun, flamethrower, tommy gun, rockets, grenades) show a pulsing charge orb at the muzzle; the sniper shows a lock-on crosshair on Granny and fires a railgun-style beam; every rocket / grenade / airstrike blast has a flash, a double shockwave ring and flying embers; every gun swap sends out a coloured shockwave; the flamethrower is a thicker, hotter fire stream. (3) TOUCH DAMAGE: when Granny's body touches the boss he loses health (TOUCH! = 1.2% of his max health, a dash through him = CRUSH! 3.5%), once every 0.35 s, with a flash, a ring and screen shake.
Where to tweak: "v136" block in index.html (just above drawBossFx): BOSS_DMG, BOSS_TOUCH, BOSS_TOUCH_DASH, BOSS_TOUCH_CD at the top of the boss block, and every gun number in the BG table.

v137: TOUCH HURTS GRANNY (not the boss) + HURT ANIMATION. (1) Changed from v136: the boss no longer loses health when Granny touches him. Instead, when Granny's body touches the boss SHE loses 10% of her max health (a bit more on later visits), is shoved back 30 px, and a "TOO CLOSE!" tag pops up; once per 0.8 s, and a dash passes through him safely (like it dodges his bullets). Her stick still reaches him from just outside touching range. (2) New HURT ANIMATION for every hit Granny takes (bullets, blasts, flames, touch, goons): she staggers (squash + recoil away from the hit + jitter), flashes white then red, an impact star and a red shock ring pop on her, blood and sparks fly in the direction of the hit, an OUCH! / OW! / URGH! shout rises, and the screen edges pulse red; the screen shake and the whole effect scale with the size of the hit.
Where to tweak: BOSS_TOUCH_PC and BOSS_TOUCH_CD at the top of the boss block; hurtFx() and drawHurtFx() in the "v136" block above drawBossFx (0.5 = how long the stagger lasts).

v138: THE BLOOD SYSTEM (replaces the coin / cash system completely)
- There are no coins, cash or $ anywhere any more. The currency is BLOOD, measured in LITRES (shown as e.g. 12.5 L).
- Every foe spills blood when it dies: punks ~0.4 L, thugs ~0.7 L, gunmen ~0.8 L, snipers ~1 L, rocket guys ~1.2 L, heavies ~1.6 L, elites double, and the boss gushes about 15 L in a big spray of drops.
  Granny collects it by walking over it; drops within a short distance are drawn to her. Drops fade after 30 seconds (they blink when about to vanish).
  The Blood Flask upgrade / perk gives +20% blood per level. The blood counter is on the wave panel (top right), under Foes.
- GRANNY'S BLOOD MARKET (shop, E or the cart button) now has two tabs: SUPPLIES (cookies, ammo, vitamins, sharp stick, tonics, shield, sneakers, Blood Flask)
  and WEAPONS (Pistol 15 L, SMG 30 L, Shotgun 45 L, Rifle 60 L, Rocket Launcher 90 L). Buying a gun unlocks it early with a full magazine; once you own it the card
  refills that gun's ammo for a quarter of the price. Switch tabs by clicking them or with keys 1 / 2.
- WARDROBE (main menu) = the accessories shop: outfits, shawls, hats, shoes and canes are paid in litres from your Blood Bank. Every litre you collect in a solo run is
  banked, plus 1.2 L per kid saved and 2.5 L per wave cleared. Saved games and the wardrobe keep working (old coin balances and old saves are converted automatically).
- Online: the host spawns the blood drops and the clients see and collect them like everything else; blood is per Granny.
- Removed: the +cash reward for freeing a kid from a van (kids still give score and bank bonus blood).

v139: BLOOD COUNTER FEEDBACK + MORE RELIABLE PICKUP
- Whenever Granny collects blood the blood counter (wave panel, top right) glows red, its drop icon pulses, the number rolls up to the new total and a "+X L" tag floats under the panel.
  Spending blood does not glow. Works the same offline, as the online host and as an online client.
- Blood is easier to collect: bigger pickup radius, a stronger pull toward Granny (150 px) and drops now last 40 seconds instead of 30.

v140: VACUUM CLEANER - Granny vacuums ALL the blood off the ground
- Press V (PC) or tap the new VAC button (phone: right side, above DASH) and Granny drags out a vacuum cleaner (red canister on wheels, hose, wand and nozzle).
  For 3.4 seconds a suction field sweeps out from her nozzle across the whole screen: every blood drop on the ground is pulled in and collected as litres,
  and every blood pool and splatter is dragged to the nozzle, shrinks and is wiped off the ground. Blood that lands while she is vacuuming is cleaned too.
- While vacuuming Granny walks a bit slower and cannot swing or shoot (she has both hands on the vacuum). Cooldown 6 seconds; the VAC button and the [V] hint show the timer.
- Own sounds (motor spin-up, running hum, spin-down). Solo play only: online rooms are unchanged. Help screens mention V / VAC.

v141: BLOOD FLOWS TO GRANNY LIKE LIQUID
- Blood drops are now drawn as glossy, wobbling puddles (no more floating drop icons). When one is drawn to Granny it stretches into a wavy stream with a tapering tail and
  little droplets breaking off, then splashes into her when collected. The vacuum (V / VAC) pulls the same streams, only much faster.
- The pool a drop came from drains as the liquid flows away (it shrinks to about half size, it never vanishes). Pickup range, values and online sync are unchanged
  (online clients see the same streams from the drop speed the host sends).

v142: WEDGED BOSS = BOMBS + HOMING MISSILES. When the boss is wedged against a house / barrier he steps back, shows a BOMBS + MISSILES warning and alternates bomb, homing missile, bomb, homing missile (4 throws, 6 when enraged). The missiles really steer after Granny, ignore walls for their first half second so they clear the obstacle he is stuck on, are slower than her own rockets, and a dash makes you immune as they pass.

v143: BARRIER IN FRONT = BOMBS. The boss no longer waits to be stuck: as soon as anything solid is right in front of him toward Granny (house, her home, car, van, crate, tree, barrel...) or stands between them (he cannot see her although she is within about 700 px), and it lasts for 0.3 s, he stops, shows a BOMBS warning and simply drops 3 bombs on her (4 when enraged), flying over everything. Bombs only (the homing missiles stay for the wedged case). 3.4 s cooldown so it never spams; it never interrupts a sniper/minigun/rocket/flame/burst attack in progress.

v144: ACTION CINEMATICS - SLOW MOTION + FLYING BODY PARTS
- A BIG MOMENT is a blast (barrel / rocket / bomb; one kill is enough for a big blast, two for a small one) or 5+ goons killed within 1.6 s.
  The world hit-stops, then drops to slow motion (speed ramps down in 0.1 s, holds, eases back, about 2-3 real seconds), black bars slide in, the picture vignettes and tints
  (orange for blasts, blood red for kill streaks), the camera punches in, the music ducks, a sub-boom + heartbeat play and a banner shows the count
  (RAMPAGE / CARNAGE / MASSACRE for streaks, BLOWN APART / OVERKILL for blasts). There is a short cooldown so it never spams.
- The goons killed in that moment (and the last few before it) burst into a head, two arms, two legs and a torso (bones and a skull for skeleton deaths) that tumble through the air
  trailing blood, bounce, leave stains and lie around for about 25 s. They only appear when Gore is on in the options. The boss keeps his own death cinematic.
- The whole game also gets a faint permanent filmic vignette.
- Offline only (online rooms are unchanged). Boss cinematics always win: if one starts, the slow motion ends at once.
Where to tweak: the "v144" block in index.html (just above "the three scenes"): kill counts / durations / slow-motion speed in sloKill() and sloGo(), how far the parts fly in sloGib().

v145: NO BANNERS - CLOSE-UP CAMERA INSTEAD
- The RAMPAGE / CARNAGE / MASSACRE / BLOWN APART / OVERKILL banners are gone. During the slow motion the camera now does a CLOSE-UP instead: it pushes in hard on the blast
  (or on the middle of the goons that just died) while the flying parts tumble, drifts slowly closer, thumps in on every heartbeat, then glides back to Granny and the normal zoom as time speeds up again.
  Granny is kept in frame (the camera never wanders further than about a third of the screen away from her). Bars, tint, vignette, music duck, sounds and body parts are unchanged.
Where to tweak: the "CLOSE-UP" block in sloTick() (zoom 1.55 / 1.85 = normal / big moments, camera speed, heartbeat thump size) and sloFocus().

v146: BLOOD IS SHOWN WITH THE DROP ICON, NOT "L"
- The unit "L" is gone everywhere. The HUD blood counter, the shop and wardrobe balances and the wardrobe price tags now show the number followed by the game's glossy blood-drop icon
  (the HUD icon still pulses and glows on every pickup). Everywhere else (floating +blood pickups, BUY / NEED / REROLL buttons, ad rewards, the menu) the number is followed by a blood-drop emoji.
Where to tweak: fN() / fL() near the top of index.html (number format), bloodNum() above bloodIcon() (the drawn icon after a number).

v147: BLOOD STAYS 5 MINUTES + GRANNY AND THE KIDS BLEED TOO
- Everything the goons bleed now stays on the ground for 5 minutes (300 s) instead of 40-90 s: the collectible blood drops (they still blink for their last 5 s), the big ground stains and the small spray splats.
  The caps were raised so old blood is not pushed out early (stains 320 / splats 1000, about half of that on low quality). If more than 420 collectible drops pile up, the oldest drop is merged into its nearest
  neighbour instead of being deleted, so no litres are lost.
- Granny now bleeds on EVERY hit (it used to be a 60% chance of a small stain); harder hits leave bigger stains. The kids now bleed every time a goon hits them (before, only when they died).
  Their blood is ground stains + spray (like Granny's own). It is not collectible, so it cannot be farmed. Gore must be on in the options.
Where to tweak: spillBlood() (drop lifetime 300 / cap), blood() (stain lifetime and cap), updSpray() (splat lifetime / cap), dmgP() (Granny's stain size).


v148: DARK HOUSES + GOONS THAT COME OUT OF THE HOUSES
- House lights: every house now has a fixed light pattern. Your own home stays fully lit; roughly 45% of the other houses are completely dark (dark windows, almost no warm glow on the ground),
  about 25% are half lit (some windows lit, some dark) and the rest are fully lit. The pattern comes from the house position, so it is the same every run and the same for everybody online.
- Goons now walk out of the front doors: about half of the new goons (offline) appear at a house door (never your home, never closer than 300 px to a Granny). The door swings open and spills warm light.
  They come out alone, in a punk pack, or already dragging a kid (the chance of a kid is higher at a door). They then run the normal AI: grab kids, carry them to a van, fight Granny.
- Window gunmen (wave 2+, offline): a masked goon appears in a DARK window of a house (max 1 at wave 2-3, 2 at wave 4-7, 3 at wave 8+) when a Granny is south of the house, 230-470 px away and in the open.
  He shoots out of the window (pistol, or an SMG burst from wave 5), muzzle flash lights the wall. He is a real enemy: hit him with bullets / stick from the front, he drops dead like any goon.
  If nobody kills him within 13-19 s (or Granny gets right under him, or he has no shot for 5 s) he climbs out of the window and joins the fight as a normal goon.
- Online mode: the dark / lit houses are shown online too; door goons and window gunmen are offline only (online kidnappers are players and bots).
Where to tweak: bMode() thresholds (how many houses are dark), spawn() (0.5 door chance, 0.22 window chance), wndSpawn() (distances, gunman types), wndAI() (fire rate, lifetime), houseDoor() (min distance 300).

v149: LAG FIX (blood)
- The lag came from the 5-minute blood (v147): every blood stain re-drew ~25 ellipses EVERY frame, so 300 stains in view = ~8000 canvas fills per frame, and 1000 splats + 400 drops on top.
  The blood still stays 5 minutes and looks the same, it is just drawn much cheaper now:
  * a settled stain (older than 6 s, not fading, not being vacuumed) is painted once into its own small canvas and then drawn with ONE drawImage (stainSpr()). Main-thread cost of the blood layer: ~8.5 ms -> ~1 ms per frame with 320 stains.
  * settled ground splatters are drawn with one fill per colour instead of one fill per splat.
  * when more than 140 blood drops lie on the ground they are drawn as the simple glossy blob (no halo / highlight); a drop streaming toward Granny keeps the full wavy-stream look.
  Low-quality mode (Q>1) draws the stain sprites at 1x to save memory.
