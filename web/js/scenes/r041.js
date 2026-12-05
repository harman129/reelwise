/* ===== r041 · C|bio|Cells — templates only (nature) ===== */
MOTIONS.r041={topic:'bio',quiz:'bio-1',voice:'bf_emma',theme:'nature',audio:'r041',dur:[7.92, 6.82, 10.59, 8.04, 10.47, 9.1],scenes:[
{title:"The unit of life",say:"Every living thing is made of cells. Some are a single cell. You are made of trillions of them. And new cells come from cells that already exist.",
 tpl:"card",big:"Life comes in cells",body:"All living things are made of cells, and cells come from existing cells",note:"Core ideas of cell theory"},
{title:"See them",say:"This is onion skin under a light microscope. The dark lines are cell walls, and each long shape they enclose is one cell.",
 tpl:"photo",img:"r041-onion",callouts:[[0.36, 0.3, "One cell"], [0.54, 0.64, "Cell walls"]],caption:"Onion skin under a microscope"},
{title:"Inside",say:"Many cells, including yours, keep their DNA in a nucleus. Mitochondria release energy from food. Ribosomes build proteins. And a thin membrane controls what goes in and out.",
 tpl:"table",cols:["Part", "Job"],rows:[["Nucleus", "Holds most of the DNA"], ["Mitochondria", "Release energy from food"], ["Ribosomes", "Build proteins"], ["Membrane", "Controls what enters and leaves"]],caption:"Four key parts"},
{title:"Two big kinds",say:"Bacteria and archaea have no nucleus. They are called prokaryotes. Animals, plants and fungi have cells with a nucleus. Those are eukaryotes.",
 tpl:"beforeafter",before:{"label": "Prokaryote", "lines": ["No nucleus", "Bacteria and archaea"]},after:{"label": "Eukaryote", "lines": ["Has a nucleus", "Animals, plants, fungi and more"]},caption:"Is there a nucleus?"},
{title:"Plant or animal",say:"Plant cells have a few extras: a stiff cell wall, chloroplasts that capture light to make sugar, and usually a large central vacuole. Animal cells have no wall and no chloroplasts.",
 tpl:"table",cols:["Feature", "Plant", "Animal"],rows:[["Cell membrane", "Yes", "Yes"], ["Nucleus", "Yes", "Yes"], ["Cell wall", "Yes", "No"], ["Chloroplasts", "In green parts", "No"], ["Large central vacuole", "Usually", "No"]],caption:"Typical cells"},
{title:"Making more",say:"Most of your body's cells are copied by division. The DNA is duplicated first, then the cell splits, giving two cells with matching sets of instructions.",
 tpl:"steps",steps:[["Grow", "The cell gets ready"], ["Copy", "The DNA is duplicated"], ["Separate", "The two copies move apart"], ["Split", "Two daughter cells"]],caption:"Cell division, simplified"}
]};
