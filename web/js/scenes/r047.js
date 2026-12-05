/* ===== r047 · A|ww2|The magnetron that won the war — templates only (radar) ===== */
MOTIONS.r047={topic:'ww2',quiz:'ww2-1',voice:'bm_george',theme:'radar',audio:'r047',dur:[9.72, 12.36, 7.51, 12.89, 11.28, 12.96],scenes:[
{title:"Radar's size problem",say:"Early British radar worked, but it used long radio waves that needed huge aerials on tall masts. Aircraft had no room for anything like that.",
 tpl:"photo",img:"r047-tower",caption:"A surviving Chain Home radar mast, Stenigot"},
{title:"Birmingham, 1940",say:"In 1940, John Randall and Harry Boot, at the University of Birmingham, built the resonant cavity magnetron. It made powerful microwaves from a device you could hold.",
 tpl:"photo",img:"r047-magnetron",caption:"Randall and Boot's cavity magnetron"},
{title:"Inside",say:"In the middle is a hot cathode that gives off electrons. Around it is a copper block with a ring of hollow cavities.",
 tpl:"diagram",shapes:[{"circle": [50, 48, 36]}, {"circle": [50, 48, 17]}, {"circle": [50, 48, 5], "col": "acc", "fill": "acc"}, {"circle": [50.0, 24.2, 7]}, {"line": [50.0, 32.2, 50.0, 30.8]}, {"circle": [72.4, 36.1, 7]}, {"line": [64.8, 40.1, 66.2, 39.4]}, {"circle": [72.4, 59.9, 7]}, {"line": [64.8, 55.9, 66.2, 56.6]}, {"circle": [50.0, 71.8, 7]}, {"line": [50.0, 63.8, 50.0, 65.2]}, {"circle": [27.6, 59.9, 7]}, {"line": [35.2, 55.9, 33.8, 56.6]}, {"circle": [27.6, 36.1, 7]}, {"line": [35.2, 40.1, 33.8, 39.4]}],labels:[[50,48,"Cathode",50,93],[50,24.2,"Cavities",50,4]],caption:"Cross-section",note:"Simplified sketch, not to scale"},
{title:"How it sings",say:"A magnetic field bends the electrons so they swirl around the cathode. As they sweep past the cavity openings, the cavities ring, a bit like blowing across bottles. The ringing is microwaves.",
 tpl:"steps",steps:[["Electrons leave", "From the hot cathode"], ["Magnet bends them", "They swirl around"], ["Cavities ring", "At microwave frequency"], ["Power out", "Taken to the antenna"]],caption:"Simplified"},
{title:"Why short waves matter",say:"Waves around ten centimetres long let radar use small antennas and pick out finer detail. Now it could fit in aircraft and ships, and help find surfaced submarines.",
 tpl:"beforeafter",before:{"label": "Long waves", "lines": ["Wavelength in metres", "Huge aerials"]},after:{"label": "Microwaves", "lines": ["About 10 cm", "Compact antennas"]},caption:"Smaller waves, smaller radar"},
{title:"Across the Atlantic",say:"Later in 1940, a British mission carried a cavity magnetron to the United States, where it fed a major radar effort. It did not win the war alone, but it was a big advantage.",
 tpl:"timeline",events:[["Early 1940", "Cavity magnetron works in Birmingham"], ["Late 1940", "Tizard Mission takes one to the US"], ["After", "MIT Radiation Laboratory develops microwave radar"], ["Today", "Magnetrons power microwave ovens"]],caption:"From war to kitchen"}
]};
