# Moo Heist v1.1

Pilot a UFO across ten timed 3D raids. Steal cows, dodge patrol drones and clear the final farm in 26 seconds without taking a hit.

![Moo Heist on the farm](preview.png)

Open **index.html** in a WebGL 2 browser. This build works offline.

## Personal records

Each level begins with a three-second countdown. The timer starts at GO. Finish to earn a star, avoid all hits for another, and keep at least 20% of the starting time for the third. Your highest rating and quickest winning run are saved separately for each farm in this browser. The stopwatch counts active flight time. Collision penalties affect the remaining level timer.

## Music and effects

Use the Music and Sound FX checkboxes before starting or while paused. The original Web Audio score accelerates in the last ten seconds. The menu remembers both settings. Capture progress appears above the craft. Reduced motion disables the boost trail, beam particles, screen shake and warning pulse.

## Controls

| Action | Phone or tablet | Desktop |
| --- | --- | --- |
| Fly | Drag the left stick or the playfield | Arrow keys, WASD or mouse drag |
| Boost | Tap BOOST while steering | Space |
| Pause | Tap Pause | Escape |
| Fullscreen | Tap the top-right icon | Click the top-right icon |

Boost lasts 0.8 seconds and recharges five seconds after activation. The ring shows when it is ready again. Fullscreen and vibration depend on browser and device support.

## Flying

Move with WASD, arrow keys or a drag on the playfield. Release to brake. Keep a cow inside the glowing ring until it lifts off. The yellow arrow points toward the nearest cow when the herd is far away. Hitting a patrol drone or windmill tower costs time or ends the final raid and knocks the ship back. Press Escape or tap Pause to take a break.

## Development

Run `npm ci` and then `node build.cjs` with Node.js 22. Edit the scene and simulation in **game.js**, the synthesizer in **sound.js** and the interface in **shell.html**. The build bundles Three.js into **index.html**. Rebuild after edits and commit the updated HTML to serve it directly from the repository root on GitHub Pages.

The farm is built from procedural meshes. Repeated scenery uses instanced rendering. Cows steer away from nearby players and the beam pulls them toward the ship over multiple simulation steps. The camera switches from a low farm view to an overhead chase view during play.

Three.js is distributed under the MIT license. See THREE-LICENSE.txt.

## Campaign

| Level | Cows | Seconds | Patrols | Hit penalty |
|---|---:|---:|---:|---|
| First Flight | 6 | 48 | 0 | 2s |
| Green Acres | 8 | 46 | 1 | 2s |
| Barn Patrol | 9 | 44 | 2 | 2s |
| Violet Valley | 11 | 43 | 2 | 2s |
| Midnight Raid | 12 | 42 | 3 | 2s |
| Crossfire | 12 | 40 | 4 | 3s |
| Rush Hour | 13 | 40 | 4 | 3s |
| Red Alert | 13 | 38 | 5 | 4s |
| Blackout | 14 | 37 | 5 | 5s |
| Zero Margin | 14 | 26 | 6 | Run ends |

Win to unlock the next farm. The selector lets you retry unlocked levels. Progress is local to this browser and origin. Opening a new offline filename may start a fresh save.

From level 6, the entire herd starts outside the beam. Levels 6 and 7 have crossing patrol lanes. In levels 8–10, drones start in random sectors around the farm and change speed and heading as they select new destinations. Retrying generates a fresh patrol layout. Zero Margin requires a perfect run. Start moving while a cow is lifting to save time.

## Browser regression test

Run `node smoke.cjs` and open test.html in a fresh browser profile. Run `testCampaign()` in the developer console. Expect the string "10". This writes a completed campaign to the test profile. The test samples twelve starts per level, checks cow clearance and patrol variation, and verifies collisions including instant failure on level 10. It isolates progression by disabling drones during scripted captures. Keep test.html out of the published build.
