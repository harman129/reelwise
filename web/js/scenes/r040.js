/* ===== r040 · D|mfg|Lathe — templates only (blue) ===== */
MOTIONS.r040={topic:'mfg',quiz:'mfg-2',voice:'af_heart',theme:'blue',audio:'r040',dur:[10.2, 13.25, 11.35, 9.0, 11.71, 11.28],scenes:[
{title:"Spin the work",say:"A lathe shapes material by spinning it, while a cutting tool is pressed against it. The work turns; the tool moves in a controlled path. It's ideal for round parts.",
 tpl:"photo",img:"r040-lathe",caption:"A small metalworking lathe"},
{title:"The main parts",say:"The headstock drives the spindle, which holds a chuck that grips the work. The tool sits in a tool post on a carriage that slides along the bed. At the far end, the tailstock supports long pieces or holds a drill.",
 tpl:"photo",img:"r040-lathe",callouts:[[0.16, 0.36, "Headstock"], [0.37, 0.36, "Chuck"], [0.65, 0.42, "Tool post"], [0.93, 0.38, "Tailstock"], [0.56, 0.71, "Carriage handwheel"]],caption:"Parts of a lathe",at:[0.4, 3, 6, 10, 7.5]},
{title:"Basic cuts",say:"Turning moves the tool along the work, to reduce its diameter. Facing moves it across the end, to make it flat. Drilling makes a hole along the centre. And threading cuts a screw thread.",
 tpl:"table",cols:["Operation", "What it does"],rows:[["Turning", "Reduces the diameter"], ["Facing", "Flattens the end"], ["Drilling", "Makes a hole along the centre"], ["Threading", "Cuts a screw thread"]],caption:"Four common operations"},
{title:"Up close",say:"Here, a three-jaw chuck grips a threaded part, with a drill bit beside its end. The curls of metal are chips, the material that has been cut away.",
 tpl:"photo",img:"r040-drill",callouts:[[0.17, 0.2, "Chuck"], [0.5, 0.5, "Threaded part"], [0.8, 0.74, "Drill bit"]],caption:"At the cutting end"},
{title:"Speed and size",say:"Cutting speed is about how fast the surface passes the tool. At the same revolutions per minute, a wider part's surface moves faster. So larger diameters usually need a slower spindle.",
 tpl:"bars",items:[["20 mm part", 1, "1× surface speed"], ["40 mm part", 2, "2×"], ["80 mm part", 4, "4×"]],caption:"Same spindle speed",note:"Surface speed is proportional to diameter"},
{title:"Stay safe",say:"Lathes grab fast. Never leave the chuck key in the chuck. No gloves or loose sleeves near spinning parts, tie back long hair, wear eye protection, and never pull chips away with your hand.",
 tpl:"steps",steps:[["Chuck key out", "Never leave it in the chuck"], ["Nothing loose", "No gloves or loose sleeves; hair tied back"], ["Eyes protected", "Wear safety glasses"], ["Chips", "Never pull them with your hand"]],caption:"Before you press start"}
]};
