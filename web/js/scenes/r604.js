/* ===== r604 · math — templates only (transit) ===== */
MOTIONS.r604={topic:'math',quiz:'math-11',voice:'bm_george',theme:'transit',audio:'r604',dur:[10.25, 7.2, 4.18, 6.75, 6.65, 8.64],scenes:[
{"title": "Repeated multiplication", "say": "An exponent says how many times to multiply a number by itself. So two to the power of four means two times two times two times two, which is sixteen.", "tpl": "number", "value": 16, "from": 0, "dec": 0, "label": "2 × 2 × 2 × 2", "sub": "written 2⁴", "note": "Base 2, exponent 4"},
{"title": "Multiplying powers", "say": "When you multiply powers with the same base, add the exponents. Two squared times two cubed is two to the fifth.", "tpl": "card", "big": "a^m × a^n = a^(m+n)", "body": "So 2² × 2³ = 2⁵.", "note": "Rule 1"},
{"title": "Dividing powers", "say": "When you divide powers with the same base, subtract the exponents.", "tpl": "card", "big": "a^m ÷ a^n = a^(m−n)", "body": "So 2⁵ ÷ 2² = 2³.", "note": "Rule 2"},
{"title": "Power of a power", "say": "Raising a power to another power multiplies the exponents. Two squared, cubed, is two to the sixth.", "tpl": "card", "big": "(a^m)^n = a^(mn)", "body": "So (2²)³ = 2⁶.", "note": "Rule 3"},
{"title": "Zero and negatives", "say": "Any non-zero number to the power of zero is one. A negative exponent means take the reciprocal.", "tpl": "table", "cols": ["", "Rule", "Example"], "rows": [["Zero", "a⁰ = 1", "5⁰ = 1"], ["Negative", "a⁻ⁿ = 1/aⁿ", "2⁻¹ = 1/2"]], "caption": "Special cases"},
{"title": "Takeaway", "say": "Most exponent rules come from counting how many times a number is multiplied. Keep the base the same, and work with the exponents.", "tpl": "card", "big": "Same base, work the powers", "body": "Count the factors.", "note": "In short"}
]};
