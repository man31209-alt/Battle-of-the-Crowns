#!/bin/bash
# v126 paintings: Robotic-age units and the three great war machines (front and back)
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no water, no cast shadow, no text, no border."
u(){ n=$1; d=$2; k=$3
 [ -f raw/$n.png ] || python3 -I gen.py $n "$U$d$T$F$E$k$G" >/dev/null 2>&1
 [ -f raw/${n}_b.png ] || python3 -I gen.py ${n}_b "$U$d$T$Bk$E$k$G" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; python3 -I proc.py raw/${n}_b.png ${n}_b u >/dev/null 2>&1; echo "ok $n"; }
u u_robot "a near-future humanoid COMBAT ROBOT soldier standing upright: a man-sized two-legged military robot with matte grey armour plates, exposed black joints and cables, a small sensor head with one camera lens, holding an assault rifle in both hands. The whole robot," " Team colour: bright royal blue shoulder plates and a bright royal blue chest panel." &
u u_robodog "a near-future military ROBOT DOG standing square on all four legs: a four-legged quadruped robot the size of a large dog with a flat matte grey boxy body, black jointed mechanical legs, a small camera cluster at the front and a light machine gun on a mount on its back. The whole robot," " Team colour: a wide bright royal blue band painted along the body side." &
u u_ugv "a near-future unmanned ROBOT TANK: a low compact tracked combat vehicle with no crew hatches and no windows, angular matte olive-grey armour, a small remote-controlled turret with a medium cannon, and sensor masts and cameras on top. The whole vehicle," " Team colour: a wide bright royal blue band painted across the hull side and turret." &
wait
u u_ucav "a modern armed COMBAT DRONE in flight: a slim grey unmanned aircraft with long straight narrow wings, a bulbous windowless nose, a V-shaped tail, a rear pusher propeller and two missiles under the wings. The whole aircraft," " Team colour: bright royal blue wing tips and a bright royal blue tail." &
u u_stealth "a modern STEALTH BOMBER in flight: a dark charcoal-grey flying-wing aircraft with no tail and no fuselage, a smooth boomerang shape with a sawtooth trailing edge and a small cockpit bump. The whole aircraft," " Team colour: a bright royal blue chevron stripe painted across the top of each wing." &
u u_juggernaut "a huge medieval WAR JUGGERNAUT: an enormous armoured wooden siege wagon three storeys tall on six great iron-rimmed wheels, plated with iron bands and wet hides, a battlemented fighting deck on top, large crossbow bolt-throwers sticking out of ports on the sides and front. No horses, no people. The whole machine," " Team colour: large bright royal blue banners and shields hanging on the sides." &
wait
u u_landship "an enormous First World War LAND BATTLESHIP super-heavy tank: a riveted steel monster the size of a house on very long caterpillar tracks, with one big main gun turret on top, two smaller gun turrets on the front corners and machine-gun sponsons on the sides, exhaust stacks at the rear. The whole vehicle," " Team colour: a wide bright royal blue band painted along the hull side and on the main turret." &
u u_titan "a towering near-future TITAN WALKER war machine: a huge two-legged armoured walking vehicle with thick reverse-jointed mechanical legs, a boxy armoured body with no head, a heavy cannon on one side, a missile pod on the other and sensor masts on top, matte grey armour plates. The whole machine," " Team colour: bright royal blue armour panels on the shoulders and upper legs." &
wait
echo ALLDONE
