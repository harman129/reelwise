/* ===== r048 · P|natp|Fibonacci in flowers — templates only (mosaic) ===== */
MOTIONS.r048={topic:'natp',quiz:'natp-1',voice:'af_bella',theme:'mosaic',audio:'r048',dur:[8.5, 10.56, 8.28, 11.04, 9.15, 9.43],scenes:[
{title:"A number chain",say:"Start with one and one. Add the last two to get the next. One, one, two, three, five, eight, thirteen. This is the Fibonacci sequence.",
 tpl:"card",big:"1, 1, 2, 3, 5, 8, 13…",body:"Each number is the sum of the two before it",note:"It goes on: 21, 34, 55, 89"},
{title:"Spirals both ways",say:"Look at a sunflower head and you see spirals curving two ways. Count each set, and you often get neighbouring Fibonacci numbers. This computer model shows the pattern.",
 tpl:"photo",img:"r048-model",caption:"Model: 1000 seeds placed at the golden angle"},
{title:"The golden angle",say:"In the model, each new seed is turned about 137.5 degrees from the one before. That is called the golden angle.",
 tpl:"number",value:137.5,dec:1,suffix:"°",label:"Turn between one seed and the next",note:"About 222.5° the other way round"},
{title:"Why that angle",say:"A simple fraction of a turn would stack seeds into straight spokes with gaps between. The golden angle is very hard to match with a simple fraction, so the seeds fill the space evenly.",
 tpl:"beforeafter",before:{"label": "Quarter turn", "lines": ["Repeats after 4", "Straight spokes, big gaps"]},after:{"label": "Golden angle", "lines": ["Never lines up exactly", "Even packing"]},caption:"Same rule, different angle"},
{title:"How plants do it",say:"A plant does not count. A common explanation is that each new bud forms where there is most room near the growing tip, guided by the hormone auxin.",
 tpl:"steps",steps:[["Growing tip", "Makes buds one at a time"], ["Crowding", "Older buds inhibit space nearby"], ["Next bud", "Forms where there is room"], ["Pattern", "Spirals appear"]],caption:"Local rules, global pattern"},
{title:"Not a law",say:"Many plants show Fibonacci numbers, but not all. Some sunflowers break the pattern, and plenty of flowers have other petal counts. Count one yourself.",
 tpl:"card",big:"Common, not universal",body:"Try pine cones, pineapples and sunflower heads",note:"Count the spirals in both directions"}
]};
