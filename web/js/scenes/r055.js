/* ===== r055 · A|ocirc|What an open circuit is — templates only (graph) ===== */
MOTIONS.r055={topic:'ocirc',quiz:'ocirc-1',voice:'af_bella',theme:'graph',audio:'r055',dur:[6.77, 6.84, 7.71, 10.87, 8.64, 8.74],scenes:[
{title:"A complete loop",say:"A steady current needs a complete conducting path, from one side of the source, through the load, and back again.",
 tpl:"diagram",shapes:[{"line": [15, 35, 15, 20, 85, 20, 85, 80, 15, 80, 15, 65]}, {"box": [6, 35, 18, 30], "label": "Cell", "fill": true}, {"circle": [85, 50, 9], "label": "Lamp"}, {"flow": [15, 35, 15, 20, 85, 20, 85, 41], "col": "acc"}, {"flow": [85, 59, 85, 80, 15, 80, 15, 65], "col": "acc"}],caption:"Closed circuit: the lamp lights",note:"Simplified diagram"},
{title:"A break",say:"An open circuit is a path with a gap in it. With the loop broken, the steady current stops and the lamp goes out.",
 tpl:"diagram",shapes:[{"line": [15, 35, 15, 20, 40, 20]}, {"line": [40, 20, 58, 6], "col": "acc"}, {"line": [62, 20, 85, 20, 85, 80, 15, 80, 15, 65]}, {"box": [6, 35, 18, 30], "label": "Cell", "fill": true}, {"circle": [85, 50, 9], "label": "Lamp"}],labels:[[50, 13, "Gap", 35, 5]],caption:"Open circuit: no current",note:"Simplified diagram"},
{title:"On purpose or not",say:"A switch makes an open circuit on purpose. A broken wire, a loose terminal or a blown fuse can make one by accident.",
 tpl:"table",cols:["Cause", "Intended?"],rows:[["Switch turned off", "Yes"], ["Broken wire", "No"], ["Loose terminal", "No"], ["Blown fuse", "A protective break"]],caption:"Ways a path opens"},
{title:"Voltage is still there",say:"No current does not mean no voltage. Across the gap in an otherwise healthy circuit, you can still find the full supply voltage. So never assume an open circuit is safe.",
 tpl:"card",big:"No current \u2260 no voltage",body:"The supply voltage can appear across the break",note:"Treat circuits as live until proven dead"},
{title:"Not a short",say:"A short circuit is the opposite problem: an unwanted path with very little resistance, which can let a dangerously large current flow.",
 tpl:"beforeafter",before:{"label": "Open", "lines": ["Path is broken", "No steady current"]},after:{"label": "Short", "lines": ["Unwanted easy path", "Current can be very large"]},caption:"Two different faults"},
{title:"Finding a break",say:"With the power off and confirmed off, a multimeter's continuity test can check a wire. A beep means a path. No beep suggests a break.",
 tpl:"steps",steps:[["Power off", "And confirm it is off"], ["Isolate the part", "So other paths do not mislead"], ["Test continuity", "Probe both ends"], ["Read it", "No beep suggests a break"]],caption:"A basic check"}
]};
