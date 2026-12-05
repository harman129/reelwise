/* ===== r052 · A|elecf|Voltage current resistance — templates only (chalk) ===== */
MOTIONS.r052={topic:'elecf',quiz:'elecf-1',voice:'bm_george',theme:'chalk',audio:'r052',dur:[6.07, 7.99, 6.84, 9.27, 10.59, 10.95],scenes:[
{title:"Three ideas",say:"Most basic circuits can be understood with three ideas: voltage, current and resistance.",
 tpl:"table",cols:["Quantity", "Unit", "Symbol"],rows:[["Voltage", "volt", "V"], ["Current", "ampere", "A"], ["Resistance", "ohm", "\u03a9"]],caption:"Names and units"},
{title:"Voltage",say:"Voltage is the energy given to each bit of charge between two points. Think of it as the push that can drive a current.",
 tpl:"card",big:"Voltage: the push",body:"Energy per unit of charge, measured between two points",note:"One volt is one joule per coulomb"},
{title:"Current",say:"Current is how much charge flows past a point each second. One ampere means one coulomb per second.",
 tpl:"number",value:1,suffix:" A",label:"One coulomb of charge each second",sub:"Current is a rate of flow"},
{title:"Holding it back",say:"Resistance is how strongly a part opposes the current. For a wire of one material, longer means more resistance, and thicker means less.",
 tpl:"table",cols:["Change to a wire", "Resistance"],rows:[["Longer", "Goes up"], ["Thicker", "Goes down"]],caption:"Same material, same temperature"},
{title:"Water picture",say:"A water pipe is a useful picture. Pressure difference is like voltage, flow is like current, and a narrow section is like resistance. It is only an analogy.",
 tpl:"table",cols:["Water", "Electricity"],rows:[["Pressure difference", "Voltage"], ["Flow rate", "Current"], ["Narrow pipe", "Resistance"]],note:"An analogy, with limits",caption:"Pipes and circuits"},
{title:"Tied together",say:"For many conductors, Ohm's law links them: current equals voltage divided by resistance. Double the voltage and the current doubles. Double the resistance and it halves.",
 tpl:"card",big:"I = V \u00f7 R",body:"Current = voltage \u00f7 resistance",note:"Holds for ohmic parts at steady temperature"}
]};
