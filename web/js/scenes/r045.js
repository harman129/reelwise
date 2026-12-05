/* ===== r045 · B|agri|Soil — templates only (wood) ===== */
MOTIONS.r045={topic:'agri',quiz:'agri-2',voice:'af_heart',theme:'wood',audio:'r045',dur:[8.43, 6.39, 12.46, 10.85, 9.46, 9.43],scenes:[
{title:"More than dirt",say:"Soil is a living mixture of mineral particles, organic matter, water and air. Plants get support, water and many nutrients from it.",
 tpl:"table",cols:["Part", "Rough share by volume"],rows:[["Minerals", "About 45%"], ["Water", "About 25%"], ["Air", "About 25%"], ["Organic matter", "About 5%"]],caption:"A textbook ideal topsoil",note:"Real soils vary widely"},
{title:"Layers",say:"Dig down and you often see layers, called horizons. Here a darker top layer sits above reddish subsoil.",
 tpl:"photo",img:"r045-profile",callouts:[[0.2, 0.17, "Darker upper layer"], [0.55, 0.62, "Reddish subsoil"]],caption:"A soil profile, with measuring tapes"},
{title:"The horizons",say:"Soil scientists label them with letters. O is organic litter. A is topsoil. B is subsoil. C is weathered parent material. And R is solid rock. Not every soil has all of them.",
 tpl:"table",cols:["Horizon", "What it is"],rows:[["O", "Organic litter"], ["A", "Topsoil"], ["B", "Subsoil"], ["C", "Weathered parent material"], ["R", "Bedrock"]],caption:"Top to bottom"},
{title:"Particle sizes",say:"Texture depends on particle size. Sand is the coarsest, silt is in between, and clay is the finest. Sandy soil drains fast. Clay holds water but drains slowly.",
 tpl:"table",cols:["Particle", "Size across"],rows:[["Sand", "0.05 to 2 mm"], ["Silt", "0.002 to 0.05 mm"], ["Clay", "Under 0.002 mm"]],caption:"Texture classes",note:"USDA size limits"},
{title:"Alive",say:"Soil teems with life. Bacteria and fungi break down dead matter and release nutrients. Earthworms mix the soil and leave channels for air and water.",
 tpl:"steps",steps:[["Dead leaves and roots", "Fall into the soil"], ["Decomposers", "Fungi and bacteria break them down"], ["Nutrients", "Released for plants again"], ["Earthworms", "Mix soil and open channels"]],caption:"Recycling underground"},
{title:"Keep it",say:"Good topsoil forms very slowly but can wash or blow away quickly. Keeping it covered, leaving roots in place, and disturbing it less all help protect it.",
 tpl:"steps",steps:[["Cover", "Mulch or cover crops"], ["Roots", "Keep plants holding the soil"], ["Disturb less", "Reduce tillage where it suits"]],caption:"Protecting topsoil"}
]};
