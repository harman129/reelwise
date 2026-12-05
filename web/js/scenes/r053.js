/* ===== r053 · D|fail|Tacoma Narrows — templates only (news) ===== */
MOTIONS.r053={topic:'fail',quiz:'fail-1',voice:'bf_emma',theme:'news',audio:'r053',dur:[10.83, 6.99, 8.74, 8.5, 6.07, 12.51],scenes:[
{title:"A restless bridge",say:"The first Tacoma Narrows Bridge, in Washington State, opened in July 1940. Its deck moved up and down in the wind so much that it was nicknamed Galloping Gertie.",
 tpl:"card",big:"Galloping Gertie",body:"Tacoma Narrows Bridge, Washington State",note:"Opened July 1940"},
{title:"A thin, solid deck",say:"The deck was very narrow and shallow for such a long span. Its sides were solid steel girders, so wind could not pass through them.",
 tpl:"beforeafter",before:{"label": "Solid sides", "lines": ["Wind is blocked", "Air swirls above and below"]},after:{"label": "Open truss", "lines": ["Wind passes through", "Much stiffer deck"]},caption:"Two kinds of deck"},
{title:"It began to twist",say:"On the seventh of November 1940, in a wind of roughly forty miles an hour, the deck began to twist, one edge rising as the other fell.",
 tpl:"diagram",shapes:[{"line": [12, 35, 88, 65], "lw": 6}, {"line": [12, 65, 88, 35], "lw": 3, "dash": true, "col": "mut"}, {"circle": [50, 50, 2], "fill": "acc", "col": "acc"}, {"arrow": [8, 60, 8, 40], "col": "acc"}, {"arrow": [92, 40, 92, 60], "col": "acc"}],labels:[[null, null, "Edges move opposite ways", 50, 15]],caption:"Cross-section of the deck, twisting",note:"Sketch, motion exaggerated"},
{title:"Flutter",say:"The twisting changed how air flowed around the deck, and that airflow pushed the twisting further. This self-feeding motion is called aeroelastic flutter.",
 tpl:"steps",steps:[["Deck twists", "Its angle to the wind changes"], ["Airflow shifts", "Forces on the deck change"], ["Twist grows", "Energy keeps being added"]],caption:"A feedback loop"},
{title:"Collapse",say:"The centre span broke apart and fell into the water. No person died, though a dog left in a car was lost.",
 tpl:"photo",img:"r053-fall",caption:"The centre span falling, November 1940"},
{title:"The lesson",say:"Engineers learned to check how bridges behave in moving air, not just under weight. Wind tunnel testing became standard for major long spans, and the 1950 replacement used an open, stiffer truss deck.",
 tpl:"timeline",events:[["1940", "Opens, then collapses"], ["1950", "Replacement bridge opens"]],caption:"Design for wind, not only weight"}
]};
