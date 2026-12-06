/* ===== r691 · math · Logarithms — templates only (chalk) ===== */
MOTIONS.r691={topic:'math',quiz:'math-7',voice:'af_heart',theme:'chalk',audio:'r691',dur:[4.49, 4.25, 5.16, 6.65, 5.69, 6.29],scenes:[
{"title": "A logarithm asks a question", "say": "A logarithm answers: what power do I raise a base to, to get this number?", "tpl": "card", "big": "What power?", "body": "The reverse of exponents.", "note": "Big idea"},
{"title": "An example", "say": "Since two to the power three is eight, the logarithm base two of eight is three.", "tpl": "table", "cols": ["Power", "Log"], "rows": [["2³ = 8", "log₂ 8 = 3"], ["10² = 100", "log₁₀ 100 = 2"]], "caption": "Two sides, same fact"},
{"title": "Undoing powers", "say": "Logarithms undo exponentiation, just as division undoes multiplication.", "tpl": "beforeafter", "before": {"label": "Exponent", "lines": ["base ^ power = number"]}, "after": {"label": "Logarithm", "lines": ["log of number = power"]}, "caption": "Inverse pair"},
{"title": "Products become sums", "say": "A key rule: the log of a product equals the sum of the logs. That turns hard multiplication into addition.", "tpl": "card", "big": "log(ab) = log a + log b", "body": "Multiply → add.", "note": "Rule"},
{"title": "Why they are useful", "say": "Logs squeeze huge ranges into small numbers, so they are used for scales that span many sizes.", "tpl": "card", "big": "Big ranges, small numbers", "body": "Handy for wide scales.", "note": "Use"},
{"title": "Remember", "say": "A logarithm is the power you need. It reverses exponents and turns multiplication into addition.", "tpl": "card", "big": "Log = the power", "body": "Reverse of exponents.", "note": "Takeaway"}
]};
