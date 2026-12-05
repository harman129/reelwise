/* ===== r042 · A|hyd|Pascal's law — templates only (tile) ===== */
MOTIONS.r042={topic:'hyd',quiz:'hyd-1',voice:'am_michael',theme:'tile',audio:'r042',dur:[10.75, 9.94, 9.6, 12.79, 10.99, 12.51],scenes:[
{title:"Push a fluid",say:"Pascal's law says that a change in pressure applied to an enclosed fluid is passed on, undiminished, to every part of the fluid and to the walls of its container.",
 tpl:"card",big:"Pressure travels everywhere",body:"A pressure change in an enclosed fluid is transmitted undiminished throughout it",note:"Pascal's law, for fluid at rest"},
{title:"Who it's named for",say:"It's named after Blaise Pascal, a French mathematician and physicist of the seventeenth century. The SI unit of pressure, the pascal, honours him too.",
 tpl:"photo",img:"r042-pascal",caption:"Blaise Pascal (1623–1662)"},
{title:"Two pistons",say:"Join a small piston and a large piston with trapped oil. Push down on the small one. The extra pressure reaches the large one, and pushes it up.",
 tpl:"diagram",shapes:[{"line": [14, 20, 14, 80, 86, 80, 86, 20], "col": "ink"}, {"line": [34, 20, 34, 62, 52, 62, 52, 20], "col": "ink"}, {"box": [14, 40, 20, 6], "col": "acc", "fill": true}, {"box": [52, 40, 34, 6], "col": "acc", "fill": true}, {"arrow": [24, 16, 24, 39], "col": "acc"}, {"arrow": [69, 39, 69, 10], "col": "acc"}, {"text": [24, 12, "Small push"], "size": 15, "maxW": 30}, {"text": [69, 6, "Big lift"], "size": 15, "maxW": 30}, {"text": [50, 73, "Trapped oil"], "size": 15}],caption:"A simple hydraulic press",note:"Sketch, not to scale"},
{title:"Force grows",say:"Pressure is force divided by area. The same pressure on ten times the area gives ten times the force. So one hundred newtons on the small piston can hold one thousand on the large one.",
 tpl:"bars",items:[["Force in (area 10 cm²)", 100, "100 N"], ["Force out (area 100 cm²)", 1000, "1000 N"]],hi:1,caption:"Same pressure, bigger area",note:"Worked example, ignoring friction and piston weight"},
{title:"No free lunch",say:"You don't get extra energy. To raise the large piston by one centimetre, the small one must travel ten centimetres, because the same volume of oil has to move.",
 tpl:"table",cols:["Piston", "Force", "Distance"],rows:[["Small", "100 N", "10 cm"], ["Large", "1000 N", "1 cm"]],caption:"Work in equals work out",note:"Ideal case: 100 N × 10 cm = 1000 N × 1 cm"},
{title:"Where you meet it",say:"Car brakes use it to carry your foot's push to the wheels. Hydraulic jacks lift cars. And excavators move their arms with pressurised oil. Air bubbles spoil it, because gas squashes.",
 tpl:"steps",steps:[["Car brakes", "Pedal pressure reaches the wheels"], ["Hydraulic jacks", "Small pump strokes lift a heavy load"], ["Excavators", "Oil pressure drives the arm"], ["Watch for air", "Bubbles compress and make it spongy"]],caption:"Pascal's law at work"}
]};
