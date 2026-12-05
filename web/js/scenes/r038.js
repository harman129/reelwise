/* ===== r038 · B|psych|Memory — templates only (chalk) ===== */
MOTIONS.r038={topic:'psych',quiz:'psych-2',voice:'bf_emma',theme:'chalk',audio:'r038',dur:[8.35, 9.31, 12.31, 5.86, 8.93, 7.51],scenes:[
{title:"Three jobs",say:"Memory does three jobs. Encoding takes information in. Storage keeps it. Retrieval gets it back out. Forgetting can happen at any of the three.",
 tpl:"steps",steps:[["Encoding", "Taking information in"], ["Storage", "Keeping it over time"], ["Retrieval", "Getting it back out"]],caption:"How memory works"},
{title:"Short and long",say:"Working memory holds what you're using right now, and it only manages a few things at once. Long-term memory has a far larger capacity, and can last for years.",
 tpl:"beforeafter",before:{"label": "Working memory", "lines": ["What you're using right now", "Only a few items", "Fades quickly without attention"]},after:{"label": "Long-term memory", "lines": ["Facts, skills, life events", "Very large capacity", "Can last for years"]},caption:"Two kinds of holding"},
{title:"Ebbinghaus",say:"In 1885, the German psychologist Hermann Ebbinghaus published experiments on his own memory. He learned lists of meaningless syllables, then measured how much effort it took to relearn them later.",
 tpl:"photo",img:"r038-ebbinghaus",crop:[0.1, 0.05, 0.9, 0.82],caption:"Hermann Ebbinghaus",sub:"Pioneer of memory experiments"},
{title:"The forgetting curve",say:"He found that forgetting is steep at first, then slows down. Much of what slips away goes soon after learning.",
 tpl:"diagram",shapes:[{"line": [10, 8, 10, 82, 96, 82], "col": "mut"}, {"line": [10, 12, 16, 36, 24, 52, 36, 61, 52, 67, 72, 71, 94, 73], "col": "acc", "lw": 4}, {"text": [24, 6, "Remembered"], "size": 14, "col": "mut"}, {"text": [55, 90, "Time since learning"], "size": 14, "col": "mut"}, {"text": [55, 42, "Steep first, then flatter"], "size": 16, "maxW": 70}],caption:"Fast loss, then slower",note:"Sketch of the shape, not measured data"},
{title:"Not a video recording",say:"Remembering isn't like replaying a video. We rebuild memories, and later information can slip into them. A memory can feel vivid and certain, and still be wrong.",
 tpl:"card",big:"Memory rebuilds. It doesn't replay.",body:"Confidence alone doesn't prove a memory is accurate."},
{title:"What helps",say:"Two habits help a lot. Test yourself instead of only rereading. And spread study over several sessions, instead of cramming it into one.",
 tpl:"beforeafter",before:{"label": "Weaker", "lines": ["Rereading again and again", "One long cram session"]},after:{"label": "Stronger", "lines": ["Testing yourself from memory", "Spaced sessions over days"]},caption:"Study so it sticks"}
]};
