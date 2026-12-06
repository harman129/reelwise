/* ===== r372 · codes — templates only (parch) ===== */
MOTIONS.r372={topic:'codes',quiz:'codes-2',voice:'bm_george',theme:'parch',audio:'r372',dur:[6.75, 5.95, 6.67, 8.02, 10.92, 11.71],scenes:[
{"title": "A keyword cipher", "say": "The Vigenère cipher hides a message by shifting letters. A keyword decides how far each one moves.", "tpl": "photo", "img": "r372-square", "caption": "Blaise de Vigenère", "sub": "The cipher carries his name"},
{"title": "Letters as shifts", "say": "Think of A as a shift of zero, B as one, C as two, and so on. Each key letter is a shift.", "tpl": "table", "cols": ["Key letter", "Shift"], "rows": [["L", "11"], ["E", "4"], ["M", "12"], ["O", "14"], ["N", "13"]], "note": "A = 0, B = 1 ... Z = 25"},
{"title": "Encrypt a message", "say": "Repeat the keyword lemon under the message attack at dawn. Shift each letter by the key letter below it.", "tpl": "table", "cols": ["", "Letters"], "rows": [["Message", "ATTACKATDAWN"], ["Key", "LEMONLEMONLE"], ["Cipher", "LXFOPVEFRNHR"]]},
{"title": "Same letter, new face", "say": "The two Ts in attack become different letters, X and F. That blurs the letter counts that break simple shift ciphers.", "tpl": "card", "big": "T → X, then F", "body": "One letter, different results."},
{"title": "The weak spot", "say": "The key repeats. Repeated chunks in the ciphertext can hint at the key's length. Friedrich Kasiski published this method in 1863.", "tpl": "card", "big": "Repetition leaks", "body": "Find the length, then solve each shift."},
{"title": "Whose idea?", "say": "Giovan Battista Bellaso described the keyword method in 1553. It was later credited to Vigenère. Today it is a puzzle, not real protection.", "tpl": "card", "big": "Misnamed", "body": "Do not use it for secrets."}
]};
