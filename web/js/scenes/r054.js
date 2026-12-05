/* ===== r054 · B|comp|What a CPU does — templates only (cipher) ===== */
MOTIONS.r054={topic:'comp',quiz:'comp-1',voice:'am_michael',theme:'cipher',audio:'r054',dur:[11.55, 7.08, 9.03, 7.83, 9.63, 8.52],scenes:[
{title:"The processor",say:"The central processing unit, or CPU, is the chip that carries out a program's instructions. This is the silicon die of an older Intel 486.",
 tpl:"photo",img:"r054-die",caption:"An Intel 80486 die"},
{title:"The cycle",say:"At heart it repeats a simple cycle: fetch an instruction from memory, decode what it means, then execute it.",
 tpl:"steps",steps:[["Fetch", "Get the next instruction"], ["Decode", "Work out what it asks"], ["Execute", "Do it, and save the result"]],caption:"Then repeat"},
{title:"The parts",say:"A control unit directs the steps, the arithmetic logic unit does maths and comparisons, and registers hold the values being worked on.",
 tpl:"table",cols:["Part", "Job"],rows:[["Control unit", "Directs the work"], ["ALU", "Maths and logic"], ["Registers", "Tiny, very fast storage"]],caption:"A simplified view"},
{title:"Adding two numbers",say:"To add two numbers, the CPU might load each one into a register, add them, then store the answer back in memory.",
 tpl:"steps",steps:[["Load", "First number into a register"], ["Load", "Second number into another"], ["Add", "The ALU sums them"], ["Store", "Write the answer to memory"]],caption:"A simplified example"},
{title:"The clock",say:"A clock signal paces the work. Modern processors tick billions of times a second, though one instruction does not always take exactly one tick.",
 tpl:"card",big:"Gigahertz",body:"One gigahertz is a billion clock cycles per second",note:"Clock speed alone does not set performance"},
{title:"Going faster",say:"Designers also use cache, a small fast memory close by, and several cores that can run different tasks at the same time.",
 tpl:"table",cols:["Feature", "Why it helps"],rows:[["Cache", "Less waiting for data"], ["Several cores", "Work done side by side"]],caption:"Beyond clock speed"}
]};
