/* ===== r133 · A|dc|PUE efficiency — templates only (blue) ===== */
MOTIONS.r133={topic:'dc',quiz:'dc-4',voice:'af_bella',theme:'blue',audio:'r133',dur:[4.9, 5.98, 8.35, 8.57, 5.28, 9.55],scenes:[
{"title": "What is PUE", "say": "Data centres are often compared by power usage effectiveness, or P U E.", "tpl": "card", "big": "PUE", "body": "Power usage effectiveness"},
{"title": "The ratio", "say": "Take all the energy the facility uses, and divide it by the energy that reaches the computing equipment.", "tpl": "steps", "steps": [["Total facility energy", "Everything on site"], ["Divide by IT energy", "Servers, storage, network"], ["The result is PUE", "Lower is better"]]},
{"title": "An example", "say": "Suppose a site uses fifteen hundred units of energy and its computers use one thousand. The P U E is one point five.", "tpl": "number", "value": 1.5, "dec": 1, "label": "1,500 ÷ 1,000", "note": "Made-up example figures"},
{"title": "Where the rest goes", "say": "The extra goes mainly to cooling, and also to power conversion losses and lighting. Rooftop equipment like this is part of that overhead.", "tpl": "photo", "img": "r133-roof", "caption": "A data centre roof, seen from above"},
{"title": "The ideal", "say": "A value of one would mean every bit of energy went to computing. Real sites sit above it.", "tpl": "card", "big": "1.0", "body": "The theoretical floor"},
{"title": "What it misses", "say": "P U E does not say whether the computers do useful work, how much water is used, or how clean the power is. Compare it over similar periods.", "tpl": "card", "big": "Not the whole story", "body": "Useful work, water, power source"}
]};
