/* ============ RIDDLES ============
   Three original riddles, written for this app. Read, think it over, tap to see the answer.
   `check` holds the facts behind each one; tools/test_riddle.mjs proves the answer from them. */
addGames('riddle',[
  {title:'Riddle: the river crossing',
   q:['A farmer must row a pony, a fox, a rabbit and a lettuce over a river. The boat has two seats besides the farmer. The pony needs both.',
      'Left without the farmer, the fox goes for the rabbit, and the rabbit or the pony eats the lettuce.',
      'How do all four get across in five crossings?'],
   a:['1. Take the fox and the lettuce over.','2. Row back alone.','3. Take the pony over.','4. Bring the lettuce back.','5. Take the rabbit and the lettuce over.',
      'The trick: the lettuce makes the trip twice.'],
   check:{size:{pony:2,fox:1,rabbit:1,lettuce:1},eats:[['fox','rabbit'],['rabbit','lettuce'],['pony','lettuce']],seats:2,crossings:5,
     plan:[['fox','lettuce'],[],['pony'],['lettuce'],['rabbit','lettuce']]}},
  {title:'Riddle: the two doors',
   q:['A red door and a blue door. One of them leads to the garden. Each has a sign, and exactly one of the two signs is true.',
      'Red door: “The garden is not behind the blue door.”',
      'Blue door: “The red sign has fewer than eight words.”',
      'Which door do you open?'],
   a:['The red door.','Count the words on the red sign: there are eight. So the blue sign is false.',
      'Exactly one sign is true, so it must be the red one: the garden is not behind the blue door.'],
   check:{red:'The garden is not behind the blue door.',limit:8,door:'red'}},
  {title:'Riddle: the missing dollar',
   q:['Five cousins pay $10 each to hire a canoe. The owner decides the price is only $41 and sends a helper back with $9.',
      'The helper gives each cousin $1 and quietly keeps $4.',
      'So each cousin paid $9, which makes $45. Add the helper’s $4 and you get $49.',
      'They started with $50. Where is the last dollar?'],
   a:['No dollar is missing.','The $45 the cousins paid already includes the helper’s $4: it is $41 for the canoe plus $4 for the helper.',
      'Adding the $4 again counts it twice. The right sum is $45 paid plus $5 handed back: $50.'],
   check:{people:5,each:10,price:41,back:1,kept:4}}
]);
GAME_TYPES.riddle=ctx=>{
  ctx.body.innerHTML='<div class="rid" aria-live="polite"></div>';
  const card=ctx.body.firstChild,{q,a}=ctx.data;let told=false;
  function show(answer){
    card.classList.toggle('ans',answer);
    card.innerHTML=(answer?a:q).map(t=>`<p>${esc(t)}</p>`).join('');
    ctx.say(answer?'The answer':'Think it over before you look.');
    ctx.button(answer?'Read the riddle again':'Show answer',()=>{
      if(!answer){ctx.engage();if(!told){told=true;ctx.win()}}
      show(!answer)})}
  show(false);
  return{start:()=>show(false),stop:()=>{},preview:s=>show(s!=='idle')}};
