/* ===== r043 · A|emath|Ohm's law calculations — templates only (neon) ===== */
MOTIONS.r043={topic:'emath',quiz:'emath-1',voice:'af_bella',theme:'neon',audio:'r043',dur:[9.19, 11.35, 6.46, 11.67, 9.53, 8.52, 11.23],scenes:[
{title:"One equation",say:"Ohm's law links three things. Voltage equals current times resistance. Voltage is in volts, current in amps, and resistance in ohms.",
 tpl:"card",big:"V = I × R",body:"Voltage (volts) = current (amps) × resistance (ohms)",note:"Holds for resistors at steady temperature"},
{title:"Three forms",say:"Cover whichever one you want. For voltage, multiply current by resistance. For current, divide voltage by resistance. For resistance, divide voltage by current.",
 tpl:"table",cols:["To find", "Use"],rows:[["Voltage V", "I × R"], ["Current I", "V ÷ R"], ["Resistance R", "V ÷ I"]],caption:"Rearranging the law"},
{title:"Find the current",say:"Put twelve volts across a four ohm resistor. Current is twelve divided by four, which is three amps.",
 tpl:"steps",steps:[["Known", "V = 12 V, R = 4 Ω"], ["Formula", "I = V ÷ R"], ["Answer", "I = 12 ÷ 4 = 3 A"]],caption:"Worked example 1"},
{title:"Mind the units",say:"A resistor carries twenty milliamps and has five volts across it. First turn milliamps into amps: nought point nought two. Then five divided by that gives two hundred and fifty ohms.",
 tpl:"steps",steps:[["Known", "V = 5 V, I = 20 mA"], ["Convert", "20 mA = 0.02 A"], ["Answer", "R = 5 ÷ 0.02 = 250 Ω"]],caption:"Worked example 2"},
{title:"The parts",say:"These small parts are resistors. Their coloured bands are a code for the resistance value. A bigger resistance lets less current through at the same voltage.",
 tpl:"photo",img:"r043-resistors",caption:"Resistors with colour bands"},
{title:"Same voltage",say:"Keep twelve volts and change the resistor. At two ohms you get six amps. At four ohms, three amps. At twelve ohms, just one amp.",
 tpl:"bars",items:[["2 Ω", 6, "6 A"], ["4 Ω", 3, "3 A"], ["12 Ω", 1, "1 A"]],caption:"Current from a 12 V supply",note:"Ideal supply and resistors"},
{title:"Know its limits",say:"Not everything obeys it. A diode, for example, does not keep voltage and current in proportion. And always check power, voltage times current, so a resistor doesn't overheat.",
 tpl:"beforeafter",before:{"label": "Fits well", "lines": ["Resistor at steady temperature", "Current proportional to voltage"]},after:{"label": "Does not fit", "lines": ["Diodes and LEDs", "Check power too: P = V × I"]},caption:"When to use it"}
]};
