/* ===== r046 · B|food|Preservation — templates only (collage) ===== */
MOTIONS.r046={topic:'food',quiz:'food-1',voice:'am_michael',theme:'collage',audio:'r046',dur:[8.83, 10.71, 10.42, 9.79, 6.17, 10.25],scenes:[
{title:"Why food spoils",say:"Food spoils mainly because microbes grow on it and its own enzymes keep working. Preserving food means stopping or slowing both.",
 tpl:"card",big:"Slow the spoilers",body:"Microbes and enzymes need the right conditions",note:"Preservation takes those conditions away"},
{title:"Cold",say:"Cold slows microbes and enzymes. A fridge only slows them down. Freezing stops growth, but many microbes survive and wake up when the food thaws.",
 tpl:"table",cols:["Method", "Effect on microbes"],rows:[["Fridge", "Slows growth"], ["Freezer", "Stops growth"], ["Thawing", "Growth can restart"]],caption:"Cold pauses, it does not sterilise"},
{title:"Take the water",say:"Microbes need water. Drying removes it. Salt and sugar tie it up, so microbes cannot use it. That is why jerky, salted fish and jam last.",
 tpl:"steps",steps:[["Drying", "Water leaves the food"], ["Salt", "Draws out and ties up water"], ["Sugar", "Does the same in jam"]],caption:"Less usable water"},
{title:"Add acid",say:"Many harmful bacteria struggle in acid. Pickling adds vinegar. In some fermented foods, friendly bacteria make lactic acid themselves.",
 tpl:"beforeafter",before:{"label": "Pickling", "lines": ["You add acid", "Usually vinegar"]},after:{"label": "Fermenting", "lines": ["Bacteria make acid", "As in sauerkraut"]},caption:"Two routes to sour"},
{title:"Heat and seal",say:"Canning heats food in a container to destroy microbes, then seals it so new ones cannot get in.",
 tpl:"photo",img:"r046-jars",caption:"Home-canned pears in sealed jars"},
{title:"A serious catch",say:"Low-acid foods, like most vegetables and meat, need pressure canning. Boiling water is not hot enough to reliably kill the spores that cause botulism.",
 tpl:"table",cols:["Food", "Safe canning method"],rows:[["High acid (many fruits)", "Boiling water"], ["Low acid (meat, beans)", "Pressure canner"]],caption:"Follow a tested recipe",note:"The dividing line is about pH 4.6"}
]};
