/* ===== r100 · A|chem|Electrons and shells — templates only (neon) ===== */
MOTIONS.r100={topic:'chem',quiz:'chem-3',voice:'af_bella',theme:'neon',audio:'r100',dur:[7.51, 6.58, 5.91, 6.99, 4.15, 6.72, 6.17],scenes:[
{"title": "Around the nucleus", "say": "An atom has a small central nucleus, with electrons around it. A neutral atom has as many electrons as protons.", "tpl": "card", "big": "Electrons = protons", "body": "In a neutral atom"},
{"title": "Shells", "say": "A useful simple model groups electrons into shells. Lower shells fill first, for the lightest elements.", "tpl": "table", "cols": ["Shell", "Holds up to"], "rows": [["First", "2"], ["Second", "8"], ["Third", "18"]], "note": "Simplified model: real electrons occupy orbitals"},
{"title": "Sodium", "say": "Sodium has eleven electrons: two, then eight, then one lone electron on the outside.", "tpl": "bars", "items": [["Shell 1", 2, "2"], ["Shell 2", 8, "8"], ["Shell 3", 1, "1"]], "note": "Sodium, 11 electrons"},
{"title": "Outer electrons", "say": "The outer electrons largely decide how an atom reacts. Lithium, sodium and potassium each have one.", "tpl": "table", "cols": ["Element", "Shells"], "rows": [["Lithium", "2, 1"], ["Sodium", "2, 8, 1"], ["Potassium", "2, 8, 8, 1"]]},
{"title": "A full outer shell", "say": "Neon has a full outer shell, two and eight. It is very unreactive.", "tpl": "number", "value": 8, "label": "Outer electrons in neon", "sub": "A full second shell"},
{"title": "Lithium's red", "say": "Heat can push electrons to higher energy levels. As they fall back, they give off light. Lithium glows red.", "tpl": "photo", "img": "r100-lithium", "caption": "Lithium flame test"},
{"title": "Potassium's lilac", "say": "Each element has its own set of energy levels, so its own colours. Potassium gives a lilac flame.", "tpl": "photo", "img": "r100-potassium", "caption": "Potassium flame test"}
]};
