/* ===== r049 · A|pinv|Kapany and fibre optics — templates only (night) ===== */
MOTIONS.r049={topic:'pinv',quiz:'pinv-1',voice:'bf_emma',theme:'night',audio:'r049',dur:[8.86, 9.87, 9.1, 11.83, 10.44, 12.36],scenes:[
{title:"From Moga",say:"Narinder Singh Kapany was born in 1926 in Moga, Punjab. He became a physicist, and is often called the father of fibre optics.",
 tpl:"card",big:"Narinder Singh Kapany",body:"Born 1926 in Moga, Punjab",note:"Physicist and entrepreneur"},
{title:"Trapping light",say:"Light inside glass or clear plastic can bounce off the inner surface and stay in. This is total internal reflection. Here, a red laser zigzags along a clear strip.",
 tpl:"photo",img:"r049-tir",caption:"Laser light reflecting inside clear acrylic"},
{title:"Inside a fibre",say:"An optical fibre has a core, wrapped in cladding with a slightly lower refractive index. Light hitting the boundary at a shallow enough angle reflects back into the core.",
 tpl:"diagram",shapes:[{"box": [4, 22, 92, 56]}, {"line": [4, 35, 96, 35], "col": "mut"}, {"line": [4, 65, 96, 65], "col": "mut"}, {"flow": [4, 50, 20, 36, 42, 64, 64, 36, 86, 64, 96, 55], "col": "acc"}, {"text": [50, 28, "Cladding"]}, {"text": [50, 72, "Cladding"]}],labels:[[30, 50, "Core", 20, 90], [64, 36, "Reflects", 70, 8]],caption:"Side view of a fibre",note:"Sketch, not to scale"},
{title:"London, 1954",say:"At Imperial College London, Kapany worked with Harold Hopkins. In 1954 they reported sending images through a bundle of thousands of glass fibres. Others were working on the idea too.",
 tpl:"steps",steps:[["Many thin fibres", "Bundled in matching order"], ["Each carries a spot", "Of light and colour"], ["At the far end", "The spots rebuild the image"]],caption:"How a bundle carries a picture"},
{title:"Naming a field",say:"Kapany moved to the United States, built companies, and helped make the term fibre optics widely known, including through a 1960 article in Scientific American.",
 tpl:"timeline",events:[["1926", "Born in Moga"], ["1954", "Image-carrying fibre bundle reported"], ["1960", "Scientific American article on fibre optics"], ["2020", "Dies in California"]],caption:"A life in light"},
{title:"What followed",say:"Long-distance communication needed far clearer glass. Charles Kao showed that path in 1966. Today fibres carry much of the world's internet, and bundles let doctors see inside the body.",
 tpl:"table",cols:["Use", "What the fibre carries"],rows:[["Internet", "Data as light pulses"], ["Endoscopes", "Light and images"]],caption:"Built by many people"}
]};
