/* ===== r034 · D|safe|PPE — templates only (graph) ===== */
MOTIONS.r034={topic:'safe',quiz:'safe-2',voice:'af_heart',theme:'graph',audio:'r034',dur:[12.91, 15.34, 14.09, 14.23, 12.05, 7.99],scenes:[
{title:"What PPE means",say:"PPE stands for personal protective equipment: hard hats, safety glasses, hearing protection, boots, gloves and respirators. Blue signs like these are the international symbols for gear you must wear.",
 tpl:'diagram',shapes:[{img:'r034-m-head',rect:[4,4,26,21],frame:false},{text:[17,30,'Head'],size:15},{img:'r034-m-eye',rect:[37,4,26,21],frame:false},{text:[50,30,'Eyes'],size:15},{img:'r034-m-ear',rect:[70,4,26,21],frame:false},{text:[83,30,'Ears'],size:15},
  {img:'r034-m-foot',rect:[4,44,26,21],frame:false},{text:[17,70,'Feet'],size:15},{img:'r034-m-hand',rect:[37,44,26,21],frame:false},{text:[50,70,'Hands'],size:15},{img:'r034-m-resp',rect:[70,44,26,21],frame:false},{text:[83,70,'Breathing'],size:15}],
 caption:"ISO 7010 mandatory signs",sub:"Blue circle = you must wear it"},
{title:"The last line of defence",say:"But PPE is the last line of defence. First, try to remove the hazard, or swap in something safer. Then add guards or ventilation, and change how the work is done. PPE comes last, because it only protects the person wearing it.",
 tpl:'steps',steps:[["Eliminate","Remove the hazard completely"],["Substitute","Use something less dangerous"],["Engineering controls","Guards, ventilation, barriers"],["Administrative controls","Training, procedures, shorter exposure"],["PPE","Protects only the wearer"]],caption:"Most effective at the top",at:[1.6,4.2,6,8,10.2]},
{title:"Match it to the hazard",say:"The right PPE depends on the hazard. Falling objects call for a hard hat, flying chips for eye protection, loud noise for earplugs or earmuffs, dust and fumes for a respirator, and sharp edges for cut-resistant gloves.",
 tpl:'table',cols:["Hazard","PPE"],rows:[["Falling objects","Hard hat"],["Flying chips, splashes","Safety glasses or goggles"],["Loud noise","Earplugs or earmuffs"],["Dust and fumes","Respirator"],["Sharp edges","Cut-resistant gloves"]]},
{title:"The hazard you can't see",say:"Noise damages hearing slowly, without pain. In the United States, once noise averages eighty-five decibels over an eight-hour shift, employers must run a hearing conservation programme, including providing hearing protection.",
 tpl:'number',value:85,suffix:' dB',label:"averaged over an 8-hour shift",sub:"Employers must run a hearing conservation programme",note:"US workplace rule (OSHA action level)"},
{title:"Only if it works",say:"And PPE only works if it fits and is in good shape. Tight-fitting respirators need a fit test. Inspect gear before each use, wear it the whole time you're exposed, and replace it when it's damaged.",
 tpl:'steps',steps:[["Fit","Tight-fitting respirators need a fit test"],["Inspect","Cracks, worn straps, clogged filters"],["Wear it","The whole time you are exposed"],["Replace","When damaged, or after a heavy impact"]],at:[1.4,4.4,7.6,9.6]},
{title:"Remember",say:"So, remove the hazard if you can. When you can't, PPE is what's left between you and it, so wear the right gear, and wear it properly.",
 tpl:'card',big:"PPE is the last line of defence, not the first.",body:"Remove the hazard if you can. Then wear the right gear, properly."}
]};
