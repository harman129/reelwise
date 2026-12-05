/* ===== r039 · B|nego|BATNA — templates only (news) ===== */
MOTIONS.r039={topic:'nego',quiz:'nego-1',voice:'am_michael',theme:'news',audio:'r039',dur:[12.55, 8.38, 11.19, 14.4, 11.59],scenes:[
{title:"Your walk-away",say:"BATNA stands for best alternative to a negotiated agreement. In plain words: what will you do if this deal falls through? Roger Fisher and William Ury named it in their book, Getting to Yes.",
 tpl:"card",big:"Your best other option",body:"BATNA = Best Alternative To a Negotiated Agreement: your best move if there's no deal",note:"Term from Getting to Yes (Fisher and Ury, 1981)"},
{title:"Find it",say:"To find it, list what you could do without this deal. Develop the most promising options. Then pick the best one. That is your BATNA.",
 tpl:"steps",steps:[["List", "Everything you could do with no deal"], ["Improve", "Work on the most promising options"], ["Choose", "The best one is your BATNA"]],caption:"Do this before you talk"},
{title:"An example",say:"Say you're selling a bike, and a shop will already pay you two hundred dollars. A new buyer offers one hundred and seventy. You can say no calmly, because you have something better.",
 tpl:"bars",items:[["Shop's offer (your BATNA)", 200, "$200"], ["New buyer's offer", 170, "$170"]],hi:0,caption:"Selling a used bike",note:"Made-up example"},
{title:"The zone",say:"Now suppose the buyer would go as high as two hundred and sixty. Any price between your two hundred and their two hundred and sixty leaves you both better off than walking away. That range is the zone of possible agreement.",
 tpl:"diagram",shapes:[{"line": [6, 50, 94, 50], "col": "mut"}, {"box": [30, 40, 40, 20], "label": "Deal zone", "col": "acc", "fill": true}, {"text": [30, 32, "$200"], "size": 18}, {"text": [70, 32, "$260"], "size": 18}, {"text": [30, 72, "Your lowest"], "size": 14, "maxW": 34}, {"text": [70, 72, "Buyer's highest"], "size": 14, "maxW": 34}],caption:"Zone of possible agreement",note:"Made-up example; no costs or other terms",at:[0, 1.5, 3, 3, 4, 4]},
{title:"Strong or weak",say:"A strong BATNA lets you push for more and walk away if needed. A weak one leaves you exposed, so improve it before you sit down. And remember that the other side has one too.",
 tpl:"beforeafter",before:{"label": "Weak BATNA", "lines": ["No other options", "Pressure to accept"]},after:{"label": "Strong BATNA", "lines": ["A real alternative ready", "Free to say no"]},caption:"Power comes from options"}
]};
