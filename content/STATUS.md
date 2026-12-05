# Build status

Updated 2026-12-05.

## Part 1: layout engine (done, pushed e8c6d32)
All 56 videos pass `node tools/review.mjs` at iPhone 13 size. False positives checked by eye are listed in `tools/review-allow.json`.

## Part 2: template kit (done, approved)
Test reels, built from templates only. Each has passed `check_reel.py` and the overlap check.
- r033 A|sikh|Ranjit Singh's modernised army: 6 scenes, 74 s, bf_emma, parch theme.
- r034 D|safe|PPE: 6 scenes, 84 s, af_heart, graph theme. Added quiz safe-2.
- r035 B|phys|Newton's laws: 5 scenes, 70 s, am_michael, chart theme.

## Part 3: rest of the queue
In progress.
Queue line N is reel r(N-1).
- r036 done: B|philo|Socrates: 6 scenes, bm_george, book theme, 2 pictures (David painting, Louvre bust; public domain), added quiz philo-2.
- r037 done: B|chain|What a blockchain is: 6 scenes, af_bella, cipher theme, no pictures, fingerprints labelled made-up, quiz chain-1.
- r038 done: B|psych|Memory: 6 scenes, bf_emma, chalk theme, 1 picture (Ebbinghaus, CC BY 4.0, credit shortened to Wellcome Collection), curve labelled as sketch, added quiz psych-2.
- r039 done: B|nego|BATNA: 5 scenes, am_michael, news theme, no pictures, bike prices labelled made-up, quiz nego-1.
- r040 done: D|mfg|Lathe: 6 scenes, af_heart, blue theme, 2 pictures (CC BY-SA 4.0), added quiz mfg-2.
- r041 done: C|bio|Cells: 6 scenes, bf_emma, nature theme, 1 picture (onion skin, CC BY 2.0), quiz bio-1.
- r042 done: A|hyd|Pascal's law: 6 scenes, am_michael, tile theme, 1 picture (Pascal portrait, public domain, credit shortened), press labelled sketch, example numbers labelled, quiz hyd-1.
- r043 done: A|emath|Ohm's law calculations: 7 scenes, af_bella, neon theme, 1 picture (resistors, public domain), worked examples, quiz emath-1.
- r044 done: A|ai|What machine learning is: 6 scenes, bm_george, transit theme, no pictures, scores labelled made-up, quiz ai-1.
- r045 done: B|agri|Soil: 6 scenes, af_heart, wood theme, 1 picture (soil profile, CC0), added quiz agri-2.
- r046 done: B|food|Preservation: 6 scenes, am_michael, collage theme, 1 picture (canned pears, CC0), quiz food-1.
- r047 done: A|ww2|Magnetron: 6 scenes, bm_george, radar theme, 2 pictures (CC BY-SA), cavity cross-section labelled simplified sketch, quiz ww2-1.
- r048 done: P|natp|Fibonacci in flowers: 6 scenes, af_bella, mosaic theme, 1 picture (computer model, CC BY-SA 4.0, labelled as model), quiz natp-1.
- r049 done: A|pinv|Kapany and fibre optics: 6 scenes, bf_emma, night theme, 1 picture (reflection in acrylic, CC BY-SA 3.0), fibre diagram labelled sketch, no portrait found, quiz pinv-1.
- r050 done: B|mgmt|What managers do: 6 scenes, am_michael, ink theme, no pictures, goal example labelled invented, quiz mgmt-1.
- r051 done: A|drone|How a quadcopter flies: 6 scenes, af_heart, chart theme, 1 picture (quadcopter, CC BY-SA 4.0), force diagram labelled sketch, quiz drone-1.
- r052 done: A|elecf|Voltage current resistance: 6 scenes, bm_george, chalk theme, no pictures, water analogy labelled, quiz elecf-1.
- r053 done: D|fail|Tacoma Narrows: 6 scenes, bf_emma, news theme, 1 picture (collapse, public domain), twist diagram labelled sketch, 1 title fix, quiz fail-1.
- r054 done: B|comp|What a CPU does: 6 scenes, am_michael, cipher theme, 1 picture (486 die, public domain), quiz comp-1.
- r055 done: A|ocirc|What an open circuit is: 6 scenes, af_bella, graph theme, no pictures (the one tried was a hand sketch, dropped), simplified diagrams, quiz ocirc-1.
- r056 done: C|nutr|Calories: 6 scenes, af_heart, light theme, 1 picture (FDA sample label, public domain), quiz nutr-1.
- r057 done: B|econ|Supply and demand: 6 scenes, bm_george, chart theme, no pictures, curves labelled sketches, quiz econ-1.
- r058 done: B|groc|Store layout: 6 scenes, am_michael, mosaic theme, 1 picture (supermarket aisle, CC BY-SA 4.0), floor plan labelled simplified, quiz groc-1.
- r059 done: B|deep|What deep work is: 6 scenes, bf_emma, night theme, no pictures, 1 title fix, quiz deep-1.
- r060 done: A|mech|Levers explained: 6 scenes, af_bella, blue theme, 1 picture (wheelbarrows, CC BY 4.0), example values, added quiz mech-2.
- r061 done: D|geo|Continents: 6 scenes, bm_george, parch theme, 1 picture (continents map, CC BY-SA 3.0, author not given), added quiz geo-2.
- r062 done: A|elecf|Ohm's law: 6 scenes, af_heart, neon theme, no pictures, example values, 1 table-header fix, added quiz elecf-2.
- r063 done: D|metal|Steel vs iron: 6 scenes, bf_emma, tin theme, 2 pictures (public domain, CC BY-SA 4.0), carbon ranges labelled approximate, added quiz metal-2.
- r064 done: D|comm|Clear sentences: 6 scenes, am_michael, book theme, no pictures, quiz comm-1.
- r065 done: D|fin|Compound interest: 6 scenes, af_bella, gold theme, no pictures, example values, added quiz fin-2.
- r066 done: A|dc|Racks and servers: 6 scenes, bm_george, blue theme, 2 pictures (CC BY 2.0, CC0), airflow diagram labelled simplified, added quiz dc-2.
- r067 done: R|pattern|Pattern breather 2: 6 scenes, bf_emma, nature theme, 3 pictures (CC BY-SA 2.0, CC BY 2.0, public domain false colour), Sierpinski drawn as data, added quiz natp-2.
- r068 done: A|emath|Power formula: 6 scenes, af_heart, chalk theme, no pictures, example values, quiz emath-1.
- r069 done: A|pinv|Why light stays in glass: 6 scenes, am_michael, radar theme, 1 picture (CC BY 4.0), ray diagrams labelled sketches, index values labelled examples, added quiz pinv-2.
- r070 done: A|chem|Periodic table logic: 6 scenes, af_bella, tile theme, 1 picture (sodium in oil, CC BY-SA 2.5, Commons gave no author), added quiz chem-2.
- r071 done: A|sikh|Cannons on camels: 6 scenes, bm_george, parch theme, 2 pictures (public domain; 1811 artwork labelled as Persian), added quiz sikh-2.
- r072 done: A|mech|Wheel and axle: 6 scenes, bf_emma, wood theme, 1 picture (CC BY-SA 4.0), example values on an ideal wheel, added quiz mech-3.
- r073 done: A|ww1|Trench design and drainage: 6 scenes, am_michael, ink theme, 2 pictures (public domain), trench diagrams labelled sketches, added quiz ww1-2.
- r074 done: A|hyd|Why oil not air: 6 scenes, af_heart, blue theme, 1 picture (public domain), squeeze diagram labelled not to scale, added quiz hyd-2.
- r075 done: A|electr|Reading a panel: 6 scenes, af_bella, graph theme, 1 picture (public domain), North American values stated as typical, added quiz electr-2.
- r076 done: A|eng|Two-stroke engines: 6 scenes, bm_george, tin theme, 1 picture (CC BY 3.0), port diagram labelled simplified sketch, added quiz eng-3.
- r077 done: A|drone|Brushless motors: 6 scenes, af_heart, neon theme, 1 picture (CC BY 3.0), floppy spindle motor used as the example; two titles renamed after overlap check, added quiz drone-2.
- r078 done: A|ocirc|Finding a break with a meter: 6 scenes, am_michael, chalk theme, 1 picture (CC0), power-off safety scene, added quiz ocirc-2.
- r079 done: A|ai|Neurons and weights: 6 scenes, bf_emma, night theme, 1 picture (public domain), arithmetic example labelled made-up, added quiz ai-2.
- r080 done: A|punjab|The five rivers: 6 scenes, af_bella, mosaic theme, 1 picture (public domain), 1859 map, river junctions as a labelled schematic, added quiz punjab-2.
- r081 done: B|car|Dealerships: 6 scenes, af_heart, gold theme, 1 picture (CC BY-SA 2.0), payment example labelled made-up, added quiz car-3.
- r082 done: A|ww2|How radar works: 6 scenes, bm_george, radar theme, 1 picture (CC BY-SA 2.0), pulse diagram labelled schematic, added quiz ww2-2.
- r083 done: B|phone|Supply chain: 6 scenes, af_bella, transit theme, 1 picture (CC BY-SA 4.0), added quiz phone-2.
- r084 done: A|pelec|Breadboard basics: 6 scenes, am_michael, tile theme, 1 picture (CC BY-SA 2.0), added quiz pelec-2.
- r085 done: B|space|Plate tectonics: 6 scenes, bf_emma, nature theme, 1 picture (public domain, USGS map), added quiz space-3.
- r086 done: B|plumb|P-traps: 6 scenes, am_michael, blue theme, 1 picture (CC BY 2.0), seal diagram labelled schematic, added quiz plumb-2.
- r087 done: B|deep|Shallow work: 6 scenes, af_heart, night theme, 1 picture (public domain), Newport ideas in own words, added quiz deep-2.
- r088 done: B|psych|Habits: 6 scenes, bm_george, collage theme, 1 picture (CC0), habit loop labelled simplified model, added quiz psych-3.
- r089 done: B|econ|Opportunity cost: 6 scenes, af_bella, chart theme, 1 picture (CC BY-SA 2.0), money example labelled made-up, one label fixed after overlap check, added quiz econ-2.
- r090 done: A|dc|Cooling systems: 6 scenes, bm_george, neon theme, 1 picture (CC0), loop diagram labelled schematic, added quiz dc-3.
- r091 done: A|elecf|Series circuits: 6 scenes, af_heart, graph theme, no pictures, schematic and example values, added quiz elecf-3.
- r092 done: B|jwood|Kanna plane: 6 scenes, am_michael, wood theme, 1 picture (CC BY-SA 4.0), added quiz jwood-2.
- r093 done: R|pattern|Pattern breather 3: 6 scenes, bf_emma, mosaic theme, 2 pictures (CC BY-SA), unclear beach photo dropped, hexagons drawn as data, added quiz natp-3.
- r094 done: A|emath|Series resistance sums: 6 scenes, af_bella, light theme, no pictures, example values, added quiz emath-2.
- r095 done: B|phys|Gravity: 6 scenes, bm_george, night theme, 1 picture (public domain), diagram labelled not to scale, added quiz phys-2.
- r096 done: B|hvac|Compressor: 6 scenes, am_michael, tin theme, 1 picture (CC BY-SA 4.0), added quiz hvac-2; one step label fixed after review.
- r097 done: B|math|Prime numbers: 6 scenes, bf_emma, chalk theme, 1 picture (CC BY 2.0), cicada explanation labelled hypothesis, added quiz math-3.
- r098 done: A|mech|Pulleys and mechanical advantage: 6 scenes, af_heart, transit theme, 1 picture (CC BY-SA 4.0), schematic and example values, added quiz mech-4.
- r099 done: B|comp|Memory and storage: 6 scenes, bm_george, graph theme, 2 pictures (CC BY-SA 4.0, public domain), added quiz comp-2.
- r100 done: A|chem|Electrons and shells: 7 scenes, af_bella, neon theme, 2 pictures (CC BY 4.0), shells labelled simplified model, added quiz chem-3.
- r101 done: A|ww2|Enigma and the bombes: 7 scenes, am_michael, cipher theme, 2 pictures (CC BY 4.0, CC BY-SA 4.0), added quiz ww2-3.
- r102 done: B|house|Site drainage: 7 scenes, bf_emma, nature theme, 1 picture (CC BY-SA 2.0), schematic diagrams, local-code caveat, added quiz house-3.
- r103 done: B|nego|ZOPA: 7 scenes, af_heart, chart theme, no pictures, example values, added quiz nego-2.
- r104 done: A|punjab|Indus Valley roots: 7 scenes, bm_george, parch theme, 2 pictures (CC BY-SA 3.0, CC BY-SA 4.0), uncertainties stated, added quiz punjab-3.
- r105 done: B|watch|The mainspring: 6 scenes, af_bella, gold theme, 2 pictures (CC BY-SA 3.0), added quiz watch-2.
- r106 done: B|food|Canning: 7 scenes, am_michael, tin theme, 1 picture (government poster, public domain, credit shortened to Unknown author), added quiz food-2.
- r107 done: A|sikh|Lahore fort engineering: 6 scenes, bm_george, mosaic theme, 2 pictures (CC BY 2.0, CC BY-SA 4.0), stair diagram labelled sketch, added quiz sikh-3.
- r108 done: B|philo|Plato's cave: 7 scenes, bf_emma, ink theme, 1 picture (1604 engraving, public domain), cave diagram labelled sketch, added quiz philo-3.
- r109 done: A|drone|Propeller pitch: 6 scenes, af_heart, blue theme, 1 picture (FAA twist drawing, public domain), added quiz drone-3.
- r110 done: A|pelec|Using a multimeter: 7 scenes, af_bella, graph theme, 1 picture (CC0), schematic diagram, safety caveats, added quiz pelec-3.
- r111 done: B|pol|Republics: 6 scenes, bm_george, parch theme, 1 picture (Maccari painting, public domain), added quiz pol-3.
- r112 done: A|hyd|Hydraulic jack: 6 scenes, am_michael, tin theme, 1 picture (CC BY-SA 4.0), sketch labelled simplified, added quiz hyd-2.
- r113 done: B|chain|Hashes explained: 6 scenes, bf_emma, cipher theme, no pictures, SHA-256 examples computed locally, added quiz chain-2.
- r114 done: B|mgmt|Delegation: 6 scenes, af_heart, chart theme, no pictures, added quiz mgmt-2.
- r115 done: A|eng|Diesel vs petrol: 6 scenes, bm_george, neon theme, 1 picture (CC BY-SA 2.0), compression ratios given as rough ranges, added quiz eng-3.
- r116 done: B|agri|Fertiliser: 6 scenes, af_bella, nature theme, 1 picture (CC BY-SA 4.0), no drawing code, added quiz agri-3.
- r117 done: A|pinv|Punjabi inventors overview: 6 scenes, am_michael, collage theme, 1 picture (public domain); four people only, no portraits for the others, added quiz pinv-3.
- r118 done: A|ai|Training and loss: 6 scenes, bf_emma, night theme, no pictures; loss curves labelled as typical shapes, not data, added quiz ai-3.
- r119 done: A|eng|Crankshaft and pistons: 6 scenes, af_heart, blue theme, 1 picture (CC BY-SA 4.0), schematic slider-crank diagrams, added quiz eng-5.
- r120 done: A|ww1|Barbed wire and wire cutters: 6 scenes, bm_george, news theme, 1 picture (public domain, cropped from archive card), added quiz ww1-3.
- r121 done: A|electr|Breakers and GFCI: 7 scenes, af_bella, tin theme, 1 picture (CC BY-SA 4.0), schematic GFCI diagrams, added quiz electr-3.
- r122 done: A|punjab|Harappa's cities: 6 scenes, bf_emma, parch theme, 1 picture (CC BY-SA 4.0, Dholavira), dockyard noted as debated, added quiz punjab-4.
- r123 done: A|elecf|Parallel circuits: 6 scenes, am_michael, neon theme, no pictures, schematic diagrams with example values, added quiz elecf-4.
- r124 done: A|ocirc|Continuity testing: 6 scenes, af_heart, graph theme, 1 picture (CC0), added quiz ocirc-3.
- r125 done: A|pinv|Har Gobind Khorana and the genetic code: 7 scenes, bm_george, mosaic theme, 1 picture (public domain), added quiz pinv-4.
- r126 done: A|ww2|Colossus the codebreaker: 6 scenes, af_bella, cipher theme, 1 picture (public domain), added quiz ww2-4.
- r127 done: A|emath|Parallel resistance: 6 scenes, am_michael, chart theme, 0 pictures, added quiz emath-3.
- r128 done: B|groc|Why milk is at the back: 6 scenes, bf_emma, news theme, 1 picture (CC BY 4.0), added quiz groc-2.
- r129 done: A|drone|Flight controllers: 6 scenes, bm_george, night theme, 1 picture (CC BY-SA 4.0), added quiz drone-4.
- r130 done: B|whist|Ancient Egypt: 6 scenes, af_heart, parch theme, 1 picture (CC BY-SA 2.0), added quiz whist-3.
- r131 done: C|sport|Marathon physiology: 6 scenes, am_michael, neon theme, 2 pictures (CC BY-SA 2.0, CC BY 2.0), added quiz sport-2, one fix to a card that repeated its title.
- r132 done: R|pattern|Pattern breather 4: 6 scenes, bf_emma, collage theme, 2 pictures (CC BY-SA), Fibonacci drawn as data, added quiz natp-4.
- r133 done: A|dc|PUE efficiency: 6 scenes, af_bella, blue theme, 1 picture (CC0), example figures labelled as made up, added quiz dc-4.
- r134 done: A|electr|Wire colours and sizes: 6 scenes, bm_george, graph theme, 1 picture (CC0), added quiz electr-4.
- r135 done: A|mech|Gears and gear ratios: 6 scenes, af_heart, wood theme, 1 picture (CC BY-SA 4.0, not viewed; title states tooth counts), added quiz mech-5.
- r136 done: A|hyd|Excavator arm: 6 scenes, am_michael, tin theme, 1 picture (CC BY-SA 4.0), added quiz hyd-3.
- r137 done: B|philo|Aristotle: 6 scenes, bm_george, parch theme, 1 picture (public domain, not viewed), added quiz philo-2; one fix (caption repeated title).
- r138 done: A|ww1|Haber-Bosch at war: 6 scenes, bf_emma, news theme, 1 picture (CC BY-SA 4.0, not viewed), added quiz ww1-3.
- r139 done: A|ocirc|Blown fuse as open circuit: 6 scenes, af_bella, chalk theme, 1 picture (CC BY 4.0), added quiz ocirc-3.
- r140 done: A|pelec|Soldering well: 6 scenes, am_michael, nature theme, 1 picture (CC BY-SA 2.0), added quiz pelec-3.
- r141 done: C|wild|Honey never spoils: 6 scenes, af_heart, wood theme, 1 picture(s) (CC BY-SA 4.0), added quiz wild-3; check_reel + overlap check passed; audio not listened to.
- r142 done: C|nutr|Macros: 6 scenes, bm_george, light theme, 1 picture(s) (CC BY-SA 4.0), added quiz nutr-2; check_reel + overlap check passed; audio not listened to.
- r143 done: C|lift|Muscle growth: 6 scenes, af_bella, transit theme, 1 picture(s) (CC0), added quiz lift-2; check_reel + overlap check passed; audio not listened to.
- r144 done: B|mgmt|One-on-ones: 6 scenes, bf_emma, blue theme, 0 picture(s), added quiz mgmt-3; check_reel + overlap check passed; audio not listened to.
- r145 done: A|chem|Ionic bonds: 6 scenes, am_michael, graph theme, 2 picture(s) (public domain), added quiz chem-4; check_reel + overlap check passed; audio not listened to.
- r146 done: B|chain|Blocks and chains: 6 scenes, af_bella, mosaic theme, 0 picture(s), added quiz chain-3; check_reel + overlap check passed; audio not listened to.
- r147 done: C|long|Sleep: 6 scenes, bm_george, night theme, 1 picture(s) (CC BY-SA 3.0), added quiz long-2; check_reel + overlap check passed; audio not listened to. Hypnogram labels may be small on a phone.
- r148 done: B|food|Pasteurisation: 6 scenes, af_heart, tin theme, 1 picture(s) (public domain), added quiz food-3; check_reel + overlap check passed; audio not listened to.
- r149 done: C|bio|DNA: 6 scenes, am_michael, nature theme, 1 picture(s) (public domain), added quiz bio-2; check_reel + overlap check passed; audio not listened to. One fix round (step label matched title).
- r150 done: B|space|Weather: 6 scenes, bf_emma, radar theme, 1 picture(s) (public domain), added quiz space-4; check_reel + overlap check passed; audio not listened to. One fix round (table cell matched title).
- r151 done: A|ai|Gradient descent: 6 scenes, am_michael, chalk theme, 1 picture(s) (public domain), added quiz ai-4; check_reel + overlap check passed; audio not listened to.
- r152 done: B|nego|Anchoring: 6 scenes, af_heart, collage theme, 0 picture(s), added quiz nego-3; check_reel + overlap check passed; audio not listened to.
- r153 done: A|sikh|Khalsa army drill: 6 scenes, bm_george, book theme, 1 picture(s) (public domain), added quiz sikh-4; check_reel + overlap check passed; audio not listened to.
- r154 done: B|whist|Bronze Age collapse: 6 scenes, af_bella, gold theme, 1 picture(s) (public domain), added quiz whist-4; check_reel + overlap check passed; audio not listened to.
- r155 done: B|comp|Binary: 6 scenes, bf_emma, tile theme, 0 picture(s), added quiz comp-3; check_reel + overlap check passed; audio not listened to. One fix round (table header matched title).
- r156 done: B|hvac|Evaporator and condenser: 6 scenes, am_michael, blue theme, 1 picture (CC BY 4.0), added quiz hvac-3; check_reel + overlap check passed; audio not listened to. One fix round (card text repeated title).
- r157 done: B|plumb|Water pressure: 6 scenes, af_bella, light theme, 1 picture (CC BY-SA 4.0), added quiz plumb-3; check_reel + overlap check passed; audio not listened to.
- r158 done: B|watch|Escapement: 6 scenes, bm_george, wood theme, 1 picture (CC BY-SA 3.0, demonstration model), added quiz watch-3; check_reel + overlap check passed; audio not listened to. One fix round (table cell matched title).
- r159 done: B|econ|Inflation: 6 scenes, af_heart, news theme, 1 picture (public domain), added quiz econ-3; check_reel + overlap check passed; audio not listened to. One fix round (scene text matched title).
- r160 done: B|deep|Rituals: 6 scenes, bf_emma, ink theme, 0 pictures, added quiz deep-3; check_reel + overlap check passed; audio not listened to.
- r161 done: B|jwood|Nomi chisels: 6 scenes, am_michael, parch theme, 1 picture (CC BY 2.0), added quiz jwood-3; check_reel + overlap check passed; audio not listened to.
- r162 done: B|groc|Margins: 6 scenes, af_bella, chart theme, 1 picture (CC BY-SA 4.0), added quiz groc-3; check_reel + overlap check passed; audio not listened to.
- r163 done: A|elecf|Power in watts: 6 scenes, bm_george, graph theme, 1 picture (CC0), added quiz elecf-5; check_reel + overlap check passed; audio not listened to.
- r164 done: A|hyd|Hydraulic pumps: 6 scenes, af_heart, tin theme, 1 picture (CC BY 2.5), added quiz hyd-5; check_reel + overlap check passed; audio not listened to.
- r165 done: B|agri|Crop rotation: 6 scenes, bf_emma, nature theme, 1 picture (public domain), added quiz agri-4; check_reel + overlap check passed; audio not listened to.
- r166 done: B|phys|Energy conservation: 6 scenes, am_michael, chalk theme, 1 picture (CC BY 2.0), added quiz phys-3; check_reel + overlap check passed; audio not listened to.
- r167 done: B|car|Platform sharing: 6 scenes, af_bella, transit theme, 1 picture (CC BY-SA 3.0 DE), added quiz car-4; check_reel + overlap check passed; audio not listened to.
- r168 done: A|emath|Voltage divider math: 6 scenes, bm_george, neon theme, 1 picture (CC BY 2.5), added quiz emath-4; check_reel + overlap check passed; audio not listened to.
- r169 done: A|eng|Camshaft and valves: 6 scenes, af_heart, blue theme, 1 picture (CC BY-SA 3.0), added quiz eng-6; check_reel + overlap check passed; audio not listened to.
- r170 done: B|psych|Motivation: 6 scenes, am_michael, collage theme, 0 pictures, added quiz psych-4; check_reel + overlap check passed; audio not listened to.
- r171 done: A|pinv|Sikh engineers in history: 6 scenes, bm_george, parch theme, 1 picture (CC BY-SA 4.0), added quiz pinv-5; check_reel + overlap check passed; audio not listened to.
- r172 done: B|phone|Screens: 6 scenes, af_bella, neon theme, 1 picture (public domain), added quiz phone-3; check_reel + overlap check passed (after one title fix); audio not listened to.
- r173 done: A|ww2|Mulberry floating harbours: 6 scenes, am_michael, radar theme, 2 pictures (public domain), added quiz ww2-5; check_reel + overlap check passed; audio not listened to.
- r174 done: B|chem|Covalent bonds: 6 scenes, bf_emma, light theme, 0 pictures, added quiz chem-5; check_reel + overlap check passed; audio not listened to.
- r175 done: B|math|Fractions: 6 scenes, af_heart, chalk theme, 0 pictures, added quiz math-4; check_reel + overlap check passed; audio not listened to.
- r176 done: B|pol|Parliament vs presidential: 6 scenes, bm_george, book theme, 1 picture (CC BY 3.0), added quiz pol-2; check_reel + overlap check passed; audio not listened to.
- r177 done: A|drone|LiPo batteries: 6 scenes, af_bella, graph theme, 1 picture (public domain), added quiz drone-4; check_reel + overlap check passed; audio not listened to.
- r178 done: B|house|Foundations types: 6 scenes, am_michael, wood theme, 1 picture (CC BY-SA 3.0), added quiz house-2; check_reel + overlap check passed; audio not listened to.
- r179 done: A|ocirc|Switches are controlled opens: 6 scenes, bf_emma, night theme, 1 picture (CC BY-SA 3.0), added quiz ocirc-4; check_reel + overlap check passed; audio not listened to.
- r180 done: A|sikh|Foundry of Lahore guns: 6 scenes, af_heart, gold theme, 1 picture (public domain), added quiz sikh-4; check_reel + overlap check passed; audio not listened to.
- r181 done: A|pelec|LEDs and resistors: 6 scenes, am_michael, neon theme, 1 picture (CC BY-SA 2.0), added quiz pelec-5; check_reel + overlap check passed; audio not listened to.
- r182 done: A|electr|Conduit bending: 6 scenes, bm_george, blue theme, 1 picture (CC BY-SA 3.0), added quiz electr-5; check_reel + overlap check passed; audio not listened to.
- r183 done: A|ww1|Zeppelins and early bombing: 6 scenes, af_bella, news theme, 1 picture (public domain), added quiz ww1-5; check_reel + overlap check passed; audio not listened to.
- r184 done: A|punjab|Alexander in Punjab: 6 scenes, bf_emma, parch theme, 1 picture (public domain), added quiz punjab-5; check_reel + overlap check passed; audio not listened to.
- r185 done: A|ai|Overfitting: 6 scenes, am_michael, chalk theme, no pictures, labelled illustrative diagrams, added quiz ai-5; check_reel + overlap check passed; audio not listened to.
- r186 done: A|pelec|Capacitors in practice: 6 scenes, af_heart, tile theme, 1 picture (CC BY 4.0), waveform labelled illustrative, added quiz pelec-6; check_reel + overlap check passed; audio not listened to.
- r187 done: A|mech|Inclined plane: 6 scenes, bm_george, wood theme, 1 picture (CC BY 4.0), example values labelled, added quiz mech-6; check_reel + overlap check passed; audio not listened to.
- r188 done: D|weld|TIG basics: 6 scenes, af_bella, night theme, 1 picture (CC0), torch diagram labelled sketch, added quiz weld-2; check_reel + overlap check passed; audio not listened to.
- r189 done: A|emath|Kirchhoff in numbers: 6 scenes, bf_emma, graph theme, no pictures, example values labelled, added quiz emath-5; check_reel + overlap check passed; audio not listened to.
- r190 done: A|dc|Backup power and UPS: 6 scenes, am_michael, transit theme, 1 picture (CC0), simplified diagram, added quiz dc-5; check_reel + overlap check passed; audio not listened to.

Next: queue line 192 (r191).

## Skipped
(none yet)
