/* ===== r155 · B|comp|Binary — templates only (tile) ===== */
MOTIONS.r155={topic:'comp',quiz:'comp-3',voice:'bf_emma',theme:'tile',audio:'r155',dur:[3.48, 5.21, 3.99, 4.15, 3.82, 5.71],scenes:[
{"title": "Two symbols", "say": "Binary writes numbers using only two digits, zero and one.", "tpl": "card", "big": "0 and 1", "body": "Each one is called a bit"},
{"title": "Why two?", "say": "Electronic circuits can reliably tell two states apart, such as a low or high voltage.", "tpl": "table", "cols": ["Digit", "Typical signal"], "rows": [["0", "Low voltage"], ["1", "High voltage"]], "caption": "A common convention"},
{"title": "Place values", "say": "Each place is worth double the one to its right: one, two, four, eight.", "tpl": "table", "cols": ["8", "4", "2", "1"], "rows": [["1", "0", "1", "1"]], "caption": "The number 1011"},
{"title": "Add them up", "say": "Add the places that hold a one. Eight plus two plus one makes eleven.", "tpl": "number", "value": 11, "label": "1011 in binary", "sub": "8 + 2 + 1"},
{"title": "Counting up", "say": "Counting works like decimal, but you carry as soon as a place passes one.", "tpl": "table", "cols": ["Base ten", "Base two"], "rows": [["1", "001"], ["2", "010"], ["3", "011"], ["4", "100"]]},
{"title": "Bytes and letters", "say": "Eight bits make a byte, with two hundred and fifty six patterns. In ASCII, capital A is sixty five.", "tpl": "card", "big": "01000001", "body": "The letter A in ASCII"}
]};
