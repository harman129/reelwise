/* ===== r035 · B|phys|Newton's laws — templates only (chart) ===== */
MOTIONS.r035={topic:'phys',quiz:'phys-1',voice:'am_michael',theme:'chart',audio:'r035',dur:[12.0, 15.48, 13.78, 13.47, 9.67],scenes:[
{title:"Three laws, 1687",say:"In 1687, Isaac Newton published three laws of motion in his book, the Principia. They still explain how everything from a shopping cart to a rocket moves.",
 tpl:'photo',img:'r035-newton',caption:"Isaac Newton",sub:"Painted by Godfrey Kneller in 1689"},
{title:"Law 1: keep going",say:"The first law: an object keeps doing what it's doing. At rest, it stays at rest. Moving, it keeps going in a straight line at the same speed, unless a net force acts on it. A real puck slows down because friction and air push on it.",
 tpl:'diagram',shapes:[{text:[50,5,'No net force'],size:17,col:'acc'},
  {line:[4,32,96,32],col:'mut'},{circle:[22,27,5],fill:'ink',col:'ink'},{text:[64,24,'At rest: stays at rest'],size:15,maxW:58},
  {line:[4,64,96,64],col:'mut'},{flow:[6,59,94,59],col:'acc'},{circle:[40,59,5],fill:'acc',col:'acc'},{arrow:[50,50,80,50],col:'acc'},{text:[50,73,'Moving: same speed, same direction'],size:15},
  {text:[50,88,'Real pucks slow down: friction and air are forces'],size:13.5,col:'mut'}],
 caption:"Law 1: inertia",at:[0]},
{title:"Law 2: F = m × a",say:"The second law: force equals mass times acceleration. Push a one kilogram cart with ten newtons, and it gains ten metres per second, every second. Twice the mass gives half the acceleration.",
 tpl:'bars',items:[["1 kg cart",10,"10 m/s²"],["2 kg cart",5,"5 m/s²"],["5 kg cart",2,"2 m/s²"]],hi:0,caption:"The same 10 N push",note:"acceleration = force ÷ mass",at:[3,7.5,9.5]},
{title:"Law 3: forces in pairs",say:"The third law: forces come in pairs. A rocket engine pushes hot gas down, and the gas pushes the rocket up, just as hard. That's why rockets work even in space, with no air to push against.",
 tpl:'photo',img:'r035-delta',callouts:[[.47,.2,'Gas pushes the rocket up'],[.55,.78,'Rocket pushes the gas down']],caption:"Equal and opposite",sub:"Delta II launch, 2009",at:[6,3.8]},
{title:"All three",say:"So: things keep their motion until a force acts. Force equals mass times acceleration. And every force has an equal and opposite partner.",
 tpl:'table',cols:["Law","In short","Example"],rows:[["1","Motion only changes when a net force acts","A puck glides until friction stops it"],["2","Force = mass × acceleration","Twice the mass, half the acceleration"],["3","Forces come in equal, opposite pairs","Rocket pushes gas down, gas pushes rocket up"]],at:[1,4,7]}
]};
