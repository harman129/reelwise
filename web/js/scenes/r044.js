/* ===== r044 · A|ai|What machine learning is — templates only (transit) ===== */
MOTIONS.r044={topic:'ai',quiz:'ai-1',voice:'bm_george',theme:'transit',audio:'r044',dur:[9.0, 11.74, 12.03, 8.79, 10.54, 9.43],scenes:[
{title:"Learn from examples",say:"Machine learning is a way of building software that learns patterns from data, instead of following rules a person wrote out one by one.",
 tpl:"beforeafter",before:{"label": "Hand-written rules", "lines": ["A person writes each rule", "Computer follows them"]},after:{"label": "Machine learning", "lines": ["A person supplies examples", "Training finds the pattern"]},caption:"Two ways to program"},
{title:"Training",say:"To train a spam filter, you might show it many emails marked spam or not spam. It makes a guess, measures how wrong it was, and adjusts its internal numbers. Then it repeats.",
 tpl:"steps",steps:[["Show", "An example with its correct label"], ["Guess", "The model predicts"], ["Compare", "Measure the error"], ["Adjust", "Change the numbers to reduce it"]],caption:"A common training loop"},
{title:"Three styles",say:"In supervised learning, examples come with answers. In unsupervised learning, there are no answers, so it looks for structure. In reinforcement learning, it learns by trial and reward.",
 tpl:"table",cols:["Style", "Learns from"],rows:[["Supervised", "Examples with answers"], ["Unsupervised", "Data without answers"], ["Reinforcement", "Rewards from actions"]],caption:"Main kinds of learning"},
{title:"Test it fairly",say:"A model is judged on data it did not train on. That shows whether it learned a general pattern, or just memorised the examples.",
 tpl:"diagram",shapes:[{"box": [4, 38, 26, 20], "label": "All data", "col": "ink", "fill": true}, {"arrow": [31, 44, 52, 24], "col": "acc"}, {"arrow": [31, 52, 52, 72], "col": "acc"}, {"box": [54, 12, 42, 22], "label": "Training set", "col": "ink"}, {"box": [54, 62, 42, 22], "label": "Test set (held back)", "col": "acc"}],caption:"Split before you train"},
{title:"Overfitting",say:"Memorising is called overfitting. The model does very well on its training data, but poorly on new cases. More varied data, or a simpler model, can help.",
 tpl:"bars",items:[["Training data", 99, "99%"], ["New data", 62, "62%"]],hi:1,caption:"A model that overfits",note:"Made-up scores for illustration"},
{title:"Only as good as data",say:"A model can pick up mistakes and unfair patterns in its data. So people still need to check what it does, especially when decisions affect others.",
 tpl:"card",big:"Check the data",body:"Gaps, errors and unfair patterns in the examples can show up in the results",note:"Keep humans checking"}
]};
