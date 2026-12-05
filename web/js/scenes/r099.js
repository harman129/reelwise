/* ===== r099 · B|comp|Memory and storage — templates only (graph) ===== */
MOTIONS.r099={topic:'comp',quiz:'comp-2',voice:'bm_george',theme:'graph',audio:'r099',dur:[7.78, 7.68, 7.9, 7.25, 7.47, 6.87],scenes:[
{"title": "Two kinds of holding", "say": "A computer holds information in two main ways. Memory is for what it is working on. Storage is for what it keeps.", "tpl": "beforeafter", "before": {"label": "Memory", "lines": ["Working space", "Fast"]}, "after": {"label": "Storage", "lines": ["Long-term keeping", "Roomier"]}},
{"title": "RAM", "say": "RAM is the working memory. Open programs and files are loaded here so the processor can reach them quickly.", "tpl": "photo", "img": "r099-ram", "caption": "A RAM module"},
{"title": "Power off", "say": "Ordinary RAM is volatile. Cut the power and its contents are lost, which is why unsaved work can vanish.", "tpl": "card", "big": "No power, no RAM contents", "body": "Saving copies your work into storage"},
{"title": "Hard drive", "say": "A hard drive stores data magnetically on spinning platters, read and written by heads on a moving arm.", "tpl": "photo", "img": "r099-hdd", "caption": "An opened hard disk drive"},
{"title": "Solid state", "say": "A solid state drive uses flash memory chips instead. It has no moving parts, and keeps data without power.", "tpl": "table", "cols": ["", "Moves?", "Keeps data off?"], "rows": [["RAM", "No", "No"], ["Hard drive", "Yes", "Yes"], ["SSD", "No", "Yes"]]},
{"title": "Opening a file", "say": "When you open a file, it is copied from storage into memory. When you save, changes go back to storage.", "tpl": "steps", "steps": [["Open", "Storage to RAM"], ["Edit", "Changes held in RAM"], ["Save", "RAM to storage"]]}
]};
