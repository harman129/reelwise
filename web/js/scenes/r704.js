/* ===== r704 · pelec · Debugging a circuit — templates only (chart) ===== */
MOTIONS.r704={topic:'pelec',quiz:'pelec-14',voice:'bm_george',theme:'chart',audio:'r704',dur:[6.34, 8.04, 8.28, 7.59, 6.87, 7.47],scenes:[
{title:"Do not guess",say:"When a circuit does not work, measure instead of guessing. Each reading tells you something about where to look.",tpl:"card",big:"Measure, don't guess",body:"Readings point the way.",note:"Big idea"},
{title:"Start simple",say:"Start with the easy things. Is the power supply on, is it the right voltage, and are all the connections where the schematic says?",tpl:"steps",steps:[["Power","Is it on?"],["Voltage","Is it right?"],["Wiring","Matches schematic?"]],caption:"First checks"},
{title:"Split the problem",say:"Divide the circuit into sections. Check the signal in the middle. If it is fine there, the fault is later, and if not, it is earlier.",tpl:"steps",steps:[["Pick a middle point","Measure there"],["Good?","Fault is after it"],["Bad?","Fault is before it"]],caption:"Halve the search"},
{title:"Expected against real",say:"Work out what you expect a reading to be, then compare it with what you measure. A difference marks the place to investigate.",tpl:"beforeafter",before:{label:"Expected",lines:["From the design"]},after:{label:"Measured",lines:["From the meter"]},caption:"Compare the two"},
{title:"One change at a time",say:"Change only one thing at a time and test again. Otherwise you will not know which change made the difference.",tpl:"card",big:"One change",body:"Then test again.",note:"Method"},
{title:"Remember",say:"Be systematic: check basics, split the circuit, compare expected with measured, and change one thing at a time.",tpl:"card",big:"Be systematic",body:"Basics, split, compare.",note:"Takeaway"}
]};
