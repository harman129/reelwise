/* ===== r324 · chem pH — templates only (light) ===== */
MOTIONS.r324={topic:'chem',quiz:'chem-8',voice:'bf_emma',theme:'light',audio:'r324',dur:[6.31, 5.16, 4.78, 5.83, 5.43, 4.56],scenes:[
{"title": "Acid or base", "say": "pH describes how acidic or basic a water solution is. Indicator dyes change colour to reveal it.", "tpl": "photo", "img": "r324-tubes", "caption": "Bottles of pH indicator dyes"},
{"title": "The scale", "say": "At twenty five degrees Celsius, seven is neutral. Lower is acidic and higher is basic.", "tpl": "table", "cols": ["Value", "Meaning"], "rows": [["Below 7", "Acidic"], ["7", "Neutral"], ["Above 7", "Basic"]], "note": "At 25 °C"},
{"title": "Everyday examples", "say": "Lemon juice is around two, pure water seven, and household ammonia around eleven.", "tpl": "bars", "items": [["Lemon juice", 2, "about 2"], ["Pure water", 7, "7"], ["Ammonia cleaner", 11, "about 11"]], "note": "Typical values vary"},
{"title": "Steps of ten", "say": "The scale is logarithmic. One step down means about ten times more hydrogen ion concentration.", "tpl": "steps", "steps": [["pH 5", "1× (reference)"], ["pH 4", "10× the hydrogen ions"], ["pH 3", "100× the hydrogen ions"]]},
{"title": "Measuring it", "say": "Paper strips give a quick estimate by colour. A calibrated pH meter gives a finer reading.", "tpl": "beforeafter", "before": {"label": "Paper strip", "lines": ["Match the colour", "Quick estimate"]}, "after": {"label": "pH meter", "lines": ["Calibrate first", "Finer reading"]}},
{"title": "Handle with care", "say": "Strong acids and strong bases can both burn skin. Never taste to test.", "tpl": "card", "big": "Both ends can burn", "body": "Protect your eyes and skin"}
]};
