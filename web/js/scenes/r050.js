/* ===== r050 · B|mgmt|What managers do — templates only (ink) ===== */
MOTIONS.r050={topic:'mgmt',quiz:'mgmt-1',voice:'am_michael',theme:'ink',audio:'r050',dur:[6.75, 6.29, 7.03, 6.27, 7.32, 8.62],scenes:[
{title:"Results through others",say:"A manager's job is to get good results through other people. Doing the work yourself is a different job.",
 tpl:"beforeafter",before:{"label": "Doing", "lines": ["Your own tasks", "Your own output"]},after:{"label": "Managing", "lines": ["The team's work", "The team's output"]},caption:"The shift in focus"},
{title:"Four functions",say:"A classic way to sum it up is four activities: planning, organising, leading and controlling.",
 tpl:"table",cols:["Function", "The question"],rows:[["Plan", "What are we aiming for?"], ["Organise", "Who does what, with what?"], ["Lead", "How do people stay engaged?"], ["Control", "Are we on track?"]],caption:"A common textbook summary"},
{title:"Clear goals",say:"Good goals say what done looks like and by when. Then people can make decisions without asking about every step.",
 tpl:"beforeafter",before:{"label": "Vague", "lines": ["Improve service"]},after:{"label": "Clear", "lines": ["Reply to every request within one day", "Starting next month"]},caption:"An invented example"},
{title:"Clear the path",say:"Much of the work is removing obstacles: missing tools, unclear priorities, slow decisions.",
 tpl:"steps",steps:[["Ask", "What is slowing you down?"], ["Fix", "Tools, priorities, approvals"], ["Tell", "Say what changed"]],caption:"A simple habit"},
{title:"Feedback",say:"Useful feedback is timely and specific. Describe what happened and its effect, then agree on what to do next.",
 tpl:"steps",steps:[["What happened", "The behaviour, not the person"], ["Effect", "Why it mattered"], ["Next step", "Agreed together"]],caption:"One way to structure it"},
{title:"Watch the measure",say:"Measures help, but when a number becomes the target, people may game it. This is often called Goodhart's law. Check the real outcome too.",
 tpl:"card",big:"Goodhart's law",body:"A measure that becomes a target can stop being a good measure",note:"Pair numbers with a look at real quality"}
]};
