/* ===== r334 · jwood Mortise and tenon — templates only (wood) ===== */
MOTIONS.r334={topic:'jwood',quiz:'jwood-6',voice:'bf_emma',theme:'wood',audio:'r334',dur:[4.87, 3.72, 4.78, 5.33, 5.59, 3.29],scenes:[
{"title": "Two halves", "say": "A mortise is a hole. A tenon is a tongue cut on the end of another piece to fit it.", "tpl": "photo", "img": "r334-joint", "caption": "Mortise (left) and tenon (right)"},
{"title": "Mark first", "say": "Mark both parts from the same reference faces, so they meet flush.", "tpl": "steps", "steps": [["Face", "Choose reference faces"], ["Gauge", "Scribe mortise and tenon widths"], ["Waste", "Shade what will be removed"]]},
{"title": "Cut the mortise", "say": "A common order is to cut the mortise first, since a tenon is easier to trim to fit.", "tpl": "steps", "steps": [["Mortise", "Chisel or drill and pare"], ["Tenon", "Saw cheeks and shoulders"], ["Fit", "Pare a little at a time"]]},
{"title": "Shoulders", "say": "The shoulders seat against the mortised piece. They hide the hole's edges and help resist racking.", "tpl": "diagram", "shapes": [{"box": [10, 15, 28, 70], "fill": true}, {"box": [38, 38, 56, 24], "fill": true}, {"box": [18, 43, 20, 14], "col": "acc"}, {"text": [24, 8, "Mortised piece"]}, {"text": [70, 30, "Rail"]}, {"text": [55, 76, "Tenon inside"]}], "note": "Simplified side view"},
{"title": "Through or stopped", "say": "A through tenon passes right out the far side. A stopped, or blind, tenon stays hidden inside.", "tpl": "table", "cols": ["Type", "Tenon end"], "rows": [["Through", "Visible on far side"], ["Stopped", "Hidden inside"]]},
{"title": "Hold it", "say": "Glue is common. Pegs or wedges can also lock the joint.", "tpl": "card", "big": "Glue, peg or wedge", "body": "A snug fit does much of the work"}
]};
