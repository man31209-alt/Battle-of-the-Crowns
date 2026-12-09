# Battle of the Crowns, version 133 — how it plays

Played and read on 8 December 2026, after the jump from v124 to v133. Nothing in the game was changed. This is a player’s report: how a match feels, what I tried, what is still rough, and what I would do next.

## How it plays

You start as a village on a painted map. The town centre is a real building for your people (an English manor, later a modern block), your villagers wear your colour, and the first line on the screen is the right one: tap a villager, then a tree or an animal. Deer and sheep are on the meadow. The edge of the map fades into fog. It already feels like a game you would hand someone.

From there it is a full real-time strategy game on a phone. You gather wood, food, gold and stone, raise houses, train soldiers, and walk an age ladder that runs Village, Town, City, Kingdom, Renaissance, Imperial, Industrial, Great War, World War, Modern, Robotic. Old units and buildings change into the next age’s versions as you go. Walls, gates, ships, trains, aircraft, spies and heroes are all in the same match.

The home screen is the right shape for a phone: New game is the gold button, and beside it are Tutorial, Training ground, Quick battle, Campaign, Conquest, Daily challenge, Missions, Watch a battle, Kids sandbox, Soldier designer, Map editor and Your kingdom. Sound, music, How to play, Achievements, Settings, Encyclopedia and the tech tree sit underneath. I started a normal game from that screen. It came up unpaused, on Mainland, medium size (216 tiles), Village age, 8 people in a cap of 20, at 1.5× speed. No errors on the page.

What has been added since the last time I played is most of a second game on top of the first:

- **A town that runs itself.** School (villagers trained after it work faster for life), Bakery (farms yield more), University (research 30% faster, and a building can research while it trains), Palace (one per kingdom, extra people and a gold income that grows with the age), Treasury Vault (you lose less gold when a town falls), Embassy (built in an ally’s town). A mayor on your town centre keeps villagers working.
- **War away from the castle.** Sally ports in your own walls, siege camps that your soldiers pitch and that heal the army, watchmen who catch spies, spy planes, forged orders, wiretaps and heists. You can offer a peace treaty, a non-aggression pact, or your protection, and you can pay for a coup in a rival’s second town.
- **The sky and the sea, properly.** Formations, pilots who bail out, tank riders, decoys, a recovery vehicle, sappers, an army screen, helipads, a C-17, medical helicopters, hovercraft, air tankers. Idle aircraft circle the town.
- **Space, if you turn it on.** From the Modern age the Moon is added to the map, the same size as Earth. Mars opens in the Robotic age. Rockets fly while both worlds keep playing. Colonies have their own people, power, Helium-3 and ice.
- **The land.** Thirty-seven maps, including a volcano that throws burning rock, a wetland that floods in spring, and herds of deer and boar that walk south in autumn. Three switches change how rich, wet or wooded any map is.

The size of it, counted in the running game: 19 civilisations, 156 unit types, 101 buildings, 107 technologies, 37 maps, four story campaigns (17 chapters) plus a stealth pair, 15 missions, and 17 training lessons.

## What I tried

All of this was in the live game, not only in the source.

- A real New game from the home screen, on a phone-sized window.
- Chapter 1 of the campaign. Wiping out the rival does **not** win the chapter any more. The match kept going, and the victory screen stayed hidden. That bug from the earlier pass is fixed.
- The volcano. It warned, then erupted, and burning rocks were in the air. No page error.
- A palace in the Kingdom age. It paid gold at the promised rate (about 0.66 a second at that age). A second palace was refused: “you already have a palace.”
- Wetland in spring. The shallows flooded, the warning appeared once, and it did not repeat every second.
- Space switched on, starting in the Modern age, on a small map. The map grew from 96 tiles to 220, with the Moon and Mars each the size of that Earth. The game said to build a Launch Pad. No page error.
- The seventeen formations are really in the match, from shield wall and pike square through to a line of battle for ships and a V for aircraft.

I did not play a match all the way to a winner, and I did not fly a colony through a whole evening. The checks above are the new machinery, started and run, not a full campaign playthrough.

## Bugs and rough edges

I did not find a new crash, a stuck timer, or a button that does nothing. The six timers that used to be dead (bazaar gold, computer upgrades, miracles, ransoms, spies, the adviser) were fixed in v125, and the campaign no longer hands you the next chapter for simply killing the rival. I rechecked that one.

What is still rough:

1. **The computer walks back onto the volcano.** While the mountain is rumbling or throwing rock, computer villagers are ordered out. Between eruptions (five to nine minutes) nothing keeps them out, so they go back to the gold and stone at the foot and get hit by the next fall. The warning is 30 seconds, which is enough for a player who is watching and not enough for villagers already standing on the deposits. `volTick` in `dev/src/p10zv_v133.js`.

2. **Treaties are only between you and a computer.** Two computer kingdoms never sign a peace, a pact or a protectorate with each other. In a four-kingdom match the diplomacy you just gained does not happen on the other side of the map. Noted in the code on purpose, and it still plays that way.

3. **The mayor is only yours.** He trains villagers, sends idle ones to whatever you are shortest of, and sends someone to repair. Computer towns do not get one. They have their own economy, so this is not a hole, but a mayor you switch on and a rival who never has one will feel uneven once you lean on him.

4. **Drop pods still only fall on Earth, and a Landing Beacon cannot help them.** You tap the spot, and the pods come down there. A beacon does not choose that spot the way it does for a rocket. The anti-air roll would be halved if a friendly beacon stood within five tiles, but a beacon can only be built on the Moon or Mars, pods only land on Earth, and those worlds are 24 tiles apart. So the protection never reaches a pod. `spDrop` and `spFlakHit` in `dev/src/p10zt_space2.js`, `spLand` in `dev/src/p10zs_space.js`.

5. **Aircraft hardly ever need fuel.** Every plane now carries 4,050 seconds of fuel, drones and the tanker 8,100. At the normal 1.5× speed that is about 45 minutes in the air, 90 for a drone. They also patrol on their own when idle. So the tanker, the “land all” button, and the flight home to refuel almost never come up in a sitting. The system works. It just rarely matters.

6. **A few older gaps are still open.** Groups still take their own paths around water, so a formation loosens on a river map. Campaign chapter 1 is still “build a town before the clock,” which is a hard first chapter. Two browser tabs can still write over the same save. A single soldier standing on the exact corner of a wall or a moat can still shuffle in place.

None of these stopped a game from starting or a new system from running.

## How I find the game

It is the rare phone strategy game that trusts you. It does not stop to explain every building, and it does not look like a menu with a battle glued on. The first minute is gather, build, hold the line, and the pictures carry it: the manor, the deer, the fog, your colour on the coats.

It has also become a very large game. A new player who only wants “a town and a fight” is one tap from that, because Start stays on screen while the setup list scrolls. That list is about five phone screens: 19 civilisations, 37 maps, size, rivals, riches, water, forest, allies, difficulty, ceasefire, victory, resources, population, colour, roofs, seasons, nomad, eleven starting ages, explored or not, fog, and space. The Training ground is the right answer to “what is all this,” and it now has 17 lessons. That is a lot of homework before the joy.

The best new things are the ones that change a decision, not the ones that add a button. The palace and the vault change what it costs to lose a town. The volcano changes where you put the town. The embassy changes whether you trust an ally. Space changes the shape of the map, but only if you turn it on and live long enough to reach the Modern age. Formations change a battle if you can find Form among everything else a soldier can do.

I would rather play this than most phone strategy games. I would also not add another age, another unit line, or another diplomacy verb until the ones already here are easy to meet.

## What I would improve

1. **A short setup for the first game.** Keep Start where it is. Fold everything under the map size into “More options,” so the first screen is civilisation, map, size, and Start. Put “Play in space” next to Quick battle: Modern age, space on, a small map. The pieces for that already exist. People should see the Moon without knowing to scroll to Starting age.

2. **Bring fuel back into the hour you actually play.** Ten to fifteen minutes of air time, not forty-five, would make the airfield, the tanker and “land all” part of a battle. Patrols can stay. They are good. They should end because the tank is low, not because you got bored.

3. **Teach the volcano once, then have everyone remember.** After the first eruption, mark the ring of ground that was hit and keep computer villagers and your own idle ones from mining inside it until the next rumble is over. A player who saw the warning can still send people in on purpose.

4. **Let the training ground pick a first lesson.** Seventeen lessons is a library. Open it on three: gathering and building, a first fight, and one new thing (the mayor, or the Moon). The rest can stay in a list.

5. **Stop adding systems for a version or two.** The game already goes from a burned hall to a colony on Mars, with treaties, coups, formations and a volcano in between. The next visible win is a first evening that a new player finishes: one map, one rival, a clear goal, and a victory that arrives before the phone gets hot. The computer already plays. The campaigns already have endings. What is missing is a path that uses a tenth of the toys and still feels complete.

6. **Small debts worth paying when you next touch those files.** Computer kingdoms should be able to sign the same treaties with each other that they sign with you. Drop pods should be able to come down on the Moon and Mars, beside a Landing Beacon, the way rockets already do. A save written in two tabs at once can still lose one of them.
