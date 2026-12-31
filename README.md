# Moo Heist v1.9.0 · Flight Practice

Choose **Practice** on the home screen to rehearse any regular world. Bosses unlock for practice when you reach their level in Campaign. Clear levels 4, 9, 14 and 19 to unlock the respective bosses. Assisted doubles the timer and removes collision time penalties. Standard keeps campaign rules. Review captures, hits and flight time after each attempt. Restart repeats the drill. Home restores your campaign selection. Practice never pays rewards or changes records, missions or unlocks.

Fly 20 timed raids, capture the herd and break the Overseer’s defenses. Try every environment immediately in Endless Survival.

![Moo Heist on the farm](preview.png)

Open **index.html** in a WebGL 2 browser. This build works offline.

## Frontier worlds

If you cleared Area 51 in v1.7, open the same site in the same browser to unlock Cinder Rift. Old scores, progression and skin IDs are preserved. The new campaign starts with a gentler timer to introduce the new mechanics.

Four bosses guard levels 5, 10, 15 and 20. Capture three quarters of the target herd to disable their weapons, then finish the raid. The Ice Warden targets an icy arena. Area 51 keeps its one-hit rule. Storm Queen attacks a line of three targets. The Overseer adds a second axis at 40% progress. Escape diagonally. In Survival bosses stay active.

| World | Flight hazard |
|---|---|
| Cinder Rift | Volcanic vents erupt inside orange rings |
| Kelp Station | Underwater currents pull north and south |
| Prism City | Pink transit lanes jam boost |
| Dust Meridian | Sandstorms reduce visibility and push west |
| Tempest Spire | Storm Queen · Dodge lightning locks |
| Spore Moon | Gravity pulls you toward the central well |
| Orbit Yard | Meteor showers target your flight path |
| Glacier Nine | A frozen belt cuts braking across the centre |
| Flux Harbor | Alternating crosswinds and EMP tides |
| Eclipse Core | The Overseer · Break its shield by capturing the herd |

### Field guide

- Sniper marks a delayed hit. Blink jumps to the marked location. EMP drains boost within a wide pulse. Swarm has two side units and a wider collision radius.
- On the new maps, collect the two floating crystals. Purple cloaks you from drones for five seconds. Blue freezes patrol movement and hazard timing for four seconds while your raid timer continues. Pink increases beam reach for seven seconds. Green blocks collisions and strikes for five seconds.
- One rare cow appears per new run on these maps. Gold gives 500 points, radioactive green freezes threats for four seconds and alien purple adds three seconds.
- Daily flights keep the original map rotation. New campaign levels pay 34–52 base coins. The renderer keeps up to four map scenes cached and releases old instanced batches.

## Missions and daily flights

Open **Missions** from the lobby. Claim a daily check-in of 2, 3, 4, 5, 6, 7 or 10 coins. The cycle repeats after seven consecutive days. Missing a day resets the cycle. A check-in is optional and never required to fly.

Three daily missions award 3, 4 and 5 coins. Three weekly challenges pay 15, 15 and 20. Finish runs to bank progress. Only campaign wins count for raid goals. Survival time and captures accumulate across completed Survival runs. Daily flights count toward general points and capture goals. Daily goals refresh at local midnight and weekly goals refresh on Monday. Rewards are credited once per objective.

**Daily flight** sets a map, target of 6–8 cows and a 32–38 second clock. Two drones patrol the map. Hits cost four seconds. Captures add no time and no tokens spawn. The first clear each day pays 8 coins. Finish before midnight to qualify. Replay for practice without changing campaign unlocks or Survival records.

**Tidal** unlocks after victories on three different daily flights. **Sunburst** unlocks at pilot level 10. Each level above 1 awards 3 coins once. Returning pilots get credit for existing levels after their first finished run. Equip these finishes in Inventory. Neither changes case odds. Stats opens the medal cabinet.

All progress uses local browser storage and the device clock. Use the same browser and site for continuity. A downloaded HTML file can have a separate save from GitHub Pages.

## Pilot profile and inventory

Open the level badge to set your call sign and view career goals. XP comes from your existing local statistics. Each capture earns 5 XP, each campaign victory adds 30 XP, a clean win adds another 15 XP, and each achievement adds 50 XP. Every 200 XP earns a level up to level 50. Spending coins never affects your rank.

Use Inventory to rotate a ship by dragging, inspect duplicate counts and equip an owned finish. Unequip returns to Crimson. Visit Garage for upgrades, paint purchases and Cosmic Cases.

Settings apply after a restart. Auto selects Halloween in October and Classic otherwise. Farm colours affect Sunny Farm and Harvest Road. Battery saver overrides graphics, particles, shadows and frame limit while enabled. FPS limits are targets and depend on hardware.

Your saves stay in the current browser and site. Keep using the same GitHub Pages address to carry your progress forward. Opening a downloaded copy may create a separate save.

## Build the browser game

Run these commands from the project root with Node.js and npm installed.

```sh
npm ci
npm test
npm run build
```

The build embeds the game and Three.js in index.html. Publish the repository root with GitHub Pages. No server or app installation is required.

## Skin cases

Choose Cosmic, Volcanic or Abyssal in Garage → Cases. Each contains five skins with the same probability distribution. Volcanic offers Ashfall, Cinder, Pyrite, Magma and Solar Flare. Abyssal offers Sea Glass, Reef, Manta, Siren and Leviathan. Solar Flare and Leviathan each have a 1% chance in their respective cases. Finishing one collection leaves the other cases available.

### Cosmic Case

Open Garage → Cases and spend 150 earned coins for one exclusive skin. Each opening has independent odds. Mint Chip 50%, Blue Comet 30%, Dragonfruit 15%, Supernova 4%, Holy Cow 1%. Holy Cow adds a gold halo. A scrolling reel reveals the saved reward. Skip to reveal immediately. Duplicate copies stack in the Paint shop with no refund. Cases close once you own all five. Equip your prize immediately or later in the Paint shop.

## Garage and coins

Campaign pays on victory. Levels 1–9 pay 14, 16, 18, 20, 22, 24, 26, 28 and 30 coins. Area 51 pays 40. Add 5 for a clean run and 3 for finishing with more than ten seconds left.

Survival accrues 8 coins per five captures. Each map has five single-use tokens worth 2 extra coins each. Tokens count toward the next completed wave or campaign win. Survival pays completed waves only when the timer expires. Capture points and combo multipliers only affect scores.

Open **Garage** before launch to improve cruising speed, tractor lift, beam radius and boost recovery. A shield cancels the first time penalty each round, even on level 10. The hit still breaks your combo and counts against a clean run. All 22 paint schemes are cosmetic.

Classic is the default. Buying a part activates Upgraded mode. Switch back to Classic in the garage anytime to use the original stats. Both modes share unlocks and coins, with separate level records and Survival map scores. Progress stays in this browser on this site.

## Evasive flying

The competitive modes and enemy AI ship together in this build. Both run offline.

| First appearance | Beacon | Countermove |
| --- | --- | --- |
| Level 4 or Survival wave 1 | Red hunter | Save boost for the chase and open a gap. |
| Level 5 or wave 2 | Purple interceptor | Change direction after the drone commits to your projected path. |
| Level 6 or wave 3 | Teal guardian | Draw it away from the cow, then double back. |
| Level 7 or wave 4 | Coordinated pair | Turn away from the flanker before it closes the escape lane. |

A beacon turns yellow for 0.62 seconds before pursuit and white while chasing. After a short pursuit or loss of contact the drone backs off for 2.8 seconds. Up to two drones can engage at once. Ordinary orange patrols can still collide with you. Smart drones steer away from windmills and nearby teammates.

Run `node ai.test.mjs` to test the enemy state transitions, prediction, guard response and flanking logic. The steering code lives in `enemies.mjs`.

## Competitive play

Catch a cow for 100 points. Catch again within four seconds and the multiplier climbs by one, up to 5×. The gold strip under the score shows the remaining combo window. Hits reset it. Campaign clears earn 10 points per full second remaining plus 250 for a clean run. Only successful raids set campaign high scores.

Select **Endless Survival** to start a separate run with 30 seconds. Each cow returns elsewhere and adds three seconds at first, with a 45-second cap. Hits cost four seconds. Every five captures, cows speed up, the time reward drops by 0.25 seconds to a minimum of one, and another patrol joins until there are six. Play until the timer expires to register a completed run. Leaving through the pause menu abandons the run.

Open **Stats** for the flight log and six achievements. Lifetime counters start with v1.2 and count captures even on failed attempts. Previous level unlocks, stars and times continue on the same browser and site. No account or remote leaderboard is involved.

## Personal records

Each level begins with a three-second countdown. The timer starts at GO. Finish to earn a star, avoid all hits for another, and keep at least 20% of the starting time for the third. Your highest rating and quickest winning run are saved separately for each farm in this browser. The stopwatch counts active flight time. Collision penalties affect the remaining level timer.

## Music and effects

Use the Music and Sound FX checkboxes before starting. The original Web Audio score accelerates in the last ten seconds. The menu remembers both settings. Capture progress appears above the craft. Reduced motion disables the boost trail, beam particles, screen shake and warning pulse.

## Controls

| Action | Phone or tablet | Desktop |
| --- | --- | --- |
| Fly | Drag the left stick or the playfield | Arrow keys, WASD or mouse drag |
| Boost | Tap BOOST while steering | Space |
| Pause | Tap Pause | Escape |
| Fullscreen | Tap the top-right icon | Click the top-right icon |

Press Escape or tap Pause during gameplay or the countdown. Resume continues the current attempt. Restart begins a fresh attempt in the same mode. Home returns to the main menu. Both Restart and Home discard all rewards, XP, mission progress and records from the current attempt, including completed Survival waves. Earlier earnings stay safe.

Boost lasts 0.8 seconds and recharges five seconds after activation. The ring shows when it is ready again. Fullscreen and vibration depend on browser and device support.

## Flying

Move with WASD, arrow keys or a drag on the playfield. Release to brake. Keep a cow inside the glowing ring until it lifts off. The yellow arrow points toward the nearest cow when the herd is far away. Hitting a patrol drone or marked obstacle costs time or ends the final raid and knocks the ship back. Press Escape or tap Pause to take a break.

## Development

Run `npm ci` and then `node build.cjs` with Node.js 22. Edit the scene and simulation in **game.js**, records and achievements in **competition.js**, the synthesizer in **sound.js** and the interface in **shell.html**. The build bundles Three.js into **index.html**. Rebuild after edits and commit the updated HTML to serve it directly from the repository root on GitHub Pages.

The farm is built from procedural meshes. Repeated scenery uses instanced rendering. Cows steer away from nearby players and the beam pulls them toward the ship over multiple simulation steps. The camera switches from a low farm view to an overhead chase view during play.

Three.js is distributed under the MIT license. See THREE-LICENSE.txt.

## Campaign

Each raid has its own terrain. Red rings mark collision boundaries. The gold ring in Sunny Farm grants a one-time three-second bonus. On Harvest Road and in Ironworks, watch for moving vehicles. Pine Hollow has rolling fog. Dust Basin has eastward gusts. Brake early on Frost Peak and compensate for changing crosswinds in Beacon Bay.

Radar Ridge searchlights drain boost. Night Watch lights improve visibility instead. In Area 51, the mothership locks a red target on your current position. Leave the circle within 1.65 seconds. The strike repeats every 5.5 seconds. In campaign it powers down after 11 captures.

Run `npm test` after `npm ci` to verify enemy and environment rules. Edit `worlds.mjs` to adjust the maps. Survival offers all 20 environments regardless of campaign progress. Use the arrows or the map dropdown to preview a location before starting or after a run. The first map is labeled Sunny Farm. A retry keeps the same map, and the last choice is saved in the current browser. Weather, vehicles, searchlights and the Area 51 strike remain active. Hits including strikes cost four seconds. The gold time ring remains campaign-only. Each map has a separate best score from this update onward, while Stats retains your overall Survival best.


| Level | Cows | Seconds | Patrols | Hit penalty |
|---|---:|---:|---:|---|
| Sunny Farm | 6 | 48 | 0 | 2s |
| Harvest Road | 8 | 46 | 1 | 2s |
| Pine Hollow | 9 | 44 | 2 | 2s |
| Dust Basin | 11 | 43 | 2 | 2s |
| Frost Peak | 12 | 42 | 3 | 2s |
| Beacon Bay | 12 | 40 | 4 | 3s |
| Radar Ridge | 13 | 40 | 4 | 3s |
| Ironworks | 13 | 38 | 5 | 4s |
| Night Watch | 14 | 37 | 5 | 5s |
| Area 51 | 14 | 26 | 6 | Run ends |
| Cinder Rift | 11 | 44 | 4 | 3s |
| Kelp Station | 12 | 43 | 4 | 3s |
| Prism City | 12 | 42 | 5 | 3s |
| Dust Meridian | 13 | 42 | 5 | 3s |
| Tempest Spire | 13 | 41 | 5 | 4s |
| Spore Moon | 13 | 40 | 5 | 4s |
| Orbit Yard | 14 | 40 | 5 | 4s |
| Glacier Nine | 14 | 39 | 6 | 4s |
| Flux Harbor | 14 | 38 | 6 | 5s |
| Eclipse Core | 14 | 35 | 6 | 6s |

Win to unlock the next farm. The selector lets you retry unlocked levels. Progress is local to this browser and origin. Opening a new offline filename may start a fresh save.

From level 6, the entire herd starts outside the beam. Levels 6 and 7 have crossing patrol lanes. In levels 8–20, drones start in random sectors around the farm and change speed and heading as they select new destinations. Retrying generates a fresh patrol layout. Area 51 requires a perfect run. Start moving while a cow is lifting to save time.

## Browser regression test

Run `node smoke.cjs` and open test.html in a fresh browser profile. Run `testCampaign()` in the developer console. Expect the string "20". This writes a completed campaign to the test profile. The test samples twelve starts per level, checks cow clearance and patrol variation, and verifies collisions including instant failure on level 10. It isolates progression by disabling drones during scripted captures. It also checks combos, wave progression, respawns, collision resets, Survival scoring and retries. Keep test.html out of the published build.

## Rendering performance

Version 1.8.1 batches moving models and skips offscreen scenery across all 20 environments. Only active map objects participate in scene updates. The four-map cache retains recently visited maps. Menus run at up to 30 FPS and paused screens and dialog backgrounds at up to 10 FPS. Gameplay keeps your chosen 30 or 60 FPS target.

In a software WebGL comparison at 480 × 270, the average submitted triangles per frame across nine matching camera positions changed as follows. These are rendering workload measurements, not hardware frame rates.

| Map | v1.8.0 | v1.8.1 |
|---|---:|---:|
| Sunny Farm | 9,100 | 9,100 |
| Cinder Rift | 10,981 | 6,731 |
| Prism City | 12,182 | 7,004 |
| Spore Moon | 50,525 | 9,707 |
| Eclipse Core | 11,639 | 7,484 |

For slower devices try Medium quality, Light particles and dynamic resolution with the 60 FPS target. Use 30 FPS if frame delivery remains uneven.

The drawing buffer has a pixel budget and steps down under sustained load, while the interface remains at native resolution. Reload to reset the automatic resolution scale. Simulation updates are split into short steps and discard time beyond 100 ms in a single stalled frame to limit sudden jumps. On very slow devices this can slow the game clock.

Run `npm test` after installing dependencies to check enemy logic, environment rules and visibility when the camera moves.
