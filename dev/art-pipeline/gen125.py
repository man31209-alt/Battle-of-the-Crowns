#!/usr/bin/env python3
# v125 paintings: the upgraded medieval buildings in each civilisation's own style
import subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor
H="Isometric building sprite for a realistic medieval real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. At least one bright royal blue flag or banner. No people, no animals, no vehicles. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
STY={'east':"in medieval EAST ASIAN architecture (sweeping curved grey-tiled roofs with upturned eaves, red lacquered timber posts, white plaster walls, a cut-stone podium)",
'mid':"in medieval MIDDLE EASTERN architecture (pale sandstone and plaster walls, pointed and horseshoe arches, small domes, flat crenellated roofs, bands of glazed tile)",
'norse':"in medieval NORSE and northern architecture (heavy dark log and plank walls, steep wooden-shingle or turf roofs, carved dragon-head gable ends, drystone footings)"}
CIV={'french':"medieval FRENCH (pale limestone, blue-grey slate conical turret roofs, tall dormers)",'germans':"medieval GERMAN (dark half-timbering, steep red-tile roofs, stepped gables)",'castilians':"medieval SPANISH Castilian (tawny sandstone, terracotta roofs, Mudejar brick arches)",'poles':"medieval POLISH (red brick Gothic, steep tiled roofs, timber galleries)",
'byzantines':"BYZANTINE (banded red brick and pale stone, shallow tiled domes, round arches)",'saracens':"medieval ARAB Saracen (golden sandstone, pointed arches, carved stucco, a small dome)",'ottomans':"OTTOMAN (grey ashlar stone, lead-covered domes, wide timber eaves, slender turrets)",'persians':"medieval PERSIAN (mud-brick and turquoise glazed tile, tall iwan arch, a blue dome)",'malians':"medieval MALIAN Sudano-Sahelian (smooth adobe mud-brick with rows of projecting timber beams, tapering buttresses and pinnacles)",'ethiopians':"medieval ETHIOPIAN (layered stone and timber walls with round beam ends, round corner towers, conical thatch)",
'vikings':"VIKING Norse (stave timber walls, carved dragon-head gables, turf and shingle roofs)",'celts':"CELTIC (round drystone walls, tall conical thatched roofs, carved timber posts, wattle fencing)",'scots':"medieval SCOTTISH (grey rubble-stone tower house, crow-stepped gables, slate roofs)",'rus':"medieval RUS (massive log walls, wooden-shingled onion domes and tent roofs, carved window frames)",
'japanese':"medieval JAPANESE (white plaster walls on a sloping dry-stone base, sweeping grey-tile roofs with curved gables)",'chinese':"medieval CHINESE (red pillars, green and yellow glazed-tile hip roofs with upturned eaves, a stone terrace)",'mongols':"MONGOL (white felt ger tents with painted doors beside timber halls with pagoda roofs, horsetail banners)",'koreans':"medieval KOREAN (stone walls, curved grey-tile hanok roofs, eaves painted green and red)"}
BLD={'sentry':"a FORTIFIED WATCHTOWER: a tall narrow watchtower on a mortared stone base with a roofed fighting platform, overhanging hoardings, round shields hung on the rails and a ring of sharpened stakes around its foot",
'tower':"a FORTIFIED stone defensive TOWER: a tall narrow tower with a wide overhanging crenellated top, arrow slits, a roof cap and a splayed buttressed base",
'storehouse':"a GUILD HALL warehouse: a grand two-storey hall with a hoist beam over a loft door and neat stacks of barrels, crates, sawn timber and cut stone in front",
'farmstead':"a GRANARY GUILD: a very large barn with big double doors, a small raised granary beside it, piles of grain sacks and sheaves of wheat",
'barracks':"a barracks with a DRILL YARD: a long barracks hall and in front a low-walled sanded training yard holding wooden practice dummies, weapon racks with swords and spears, and a row of shields",
'range':"an ARCHERY RANGE with a drill yard: a long hall with an open roofed shooting gallery, a fenced sanded yard with a row of round straw archery targets on stands, racks of bows and barrels of arrows",
'stable':"a large STABLE block with a drill yard: an L-shaped stable with a hay loft and open stall doors, and a fenced sanded riding arena with a tilting post, water troughs and hay bales (no horses)",
'market':"a GRAND BAZAAR: a large covered market hall with arcades and a small bell turret, ringed by many stalls with colourful striped awnings (several bright royal blue), tables of cloth, pottery, fruit and spices"}
TC="a fortified KEEP, the seat of a town: a tall strong great tower with battlements, corner turrets and a heavy door reached by a stair, standing inside a low curtain wall with a small paved yard and a lean-to against the wall"
HO="a rich MANOR HOUSE: a large two-storey lord's house with a fine roof, chimneys or smoke vents, good windows, a porch and a small low-walled front garden"
jobs=[]
for b,d in BLD.items():
    for s,sd in STY.items(): jobs.append((f"b_{b}_up_{s}",H+d+", built "+sd+"."+BP))
for c,cd in CIV.items():
    jobs.append((f"b_tc_up_{c}",H+TC+", built in "+cd+" style."+BP));jobs.append((f"b_house_up_{c}",H+HO+", built in "+cd+" style."+BP))
def run(j):
    n,p=j
    if not os.path.exists(f"raw/{n}.png"):
        r=subprocess.run(['python3','-I','gen.py',n,p],capture_output=True,text=True)
        if not os.path.exists(f"raw/{n}.png"): print('FAIL',n,r.stderr[-200:],flush=True);return
        open('ledger125.txt','a').write(n+'\n')
    subprocess.run(['python3','-I','proc.py',f'raw/{n}.png',n,'b'],capture_output=True)
    print('ok',n,flush=True)
print(len(jobs),'jobs',flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(run,jobs))
print('ALLDONE',flush=True)
