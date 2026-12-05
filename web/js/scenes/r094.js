/* ===== r094 · A|emath|Series resistance sums — templates only (light) ===== */
MOTIONS.r094={topic:'emath',quiz:'emath-2',voice:'af_bella',theme:'light',audio:'r094',dur:[4.54, 5.26, 5.62, 6.84, 6.39, 4.73],scenes:[
{"title": "Just add them", "say": "For resistors in series, the total resistance is simply the sum of each one.", "tpl": "card", "big": "R = R1 + R2 + R3", "body": "Series resistors only"},
{"title": "Three resistors", "say": "Here are example values: one hundred, two hundred twenty, and three hundred thirty ohms.", "tpl": "bars", "items": [["R1", 100, "100 Ω"], ["R2", 220, "220 Ω"], ["R3", 330, "330 Ω"]], "note": "Example values"},
{"title": "The total", "say": "Add them, and the total is six hundred and fifty ohms. It is bigger than any single resistor.", "tpl": "number", "value": 650, "suffix": " Ω", "label": "Total resistance", "sub": "100 + 220 + 330"},
{"title": "Find the current", "say": "Now connect thirteen volts. Current is voltage divided by total resistance: point zero two amps.", "tpl": "steps", "steps": [["Total resistance", "650 Ω"], ["Divide the voltage", "13 V ÷ 650 Ω"], ["Current", "0.02 A, or 20 mA"]], "caption": "Ideal 13 V source"},
{"title": "Voltage on each", "say": "Multiply that current by each resistance. You get two volts, four point four, and six point six.", "tpl": "table", "cols": ["Resistor", "I × R", "Voltage"], "rows": [["100 Ω", "0.02 × 100", "2.0 V"], ["220 Ω", "0.02 × 220", "4.4 V"], ["330 Ω", "0.02 × 330", "6.6 V"]]},
{"title": "Check your work", "say": "The three voltages add back to thirteen. If they do not, look for a mistake.", "tpl": "number", "value": 13, "dec": 1, "suffix": " V", "label": "2.0 + 4.4 + 6.6", "sub": "Matches the source"}
]};
