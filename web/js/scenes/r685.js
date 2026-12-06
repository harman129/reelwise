/* ===== r685 · ai · Diffusion image models — templates only (night) ===== */
MOTIONS.r685={topic:'ai',quiz:'ai-6',voice:'af_heart',theme:'night',audio:'r685',dur:[5.62, 6.27, 4.59, 6.24, 5.98, 6.79],scenes:[
{"title": "Images from noise", "say": "A diffusion model makes an image by starting from random noise and cleaning it up step by step.", "tpl": "card", "big": "Noise to image", "body": "Many small steps.", "note": "The idea"},
{"title": "Training idea", "say": "During training, real images are gradually covered in noise, and the model learns to undo that damage.", "tpl": "beforeafter", "before": {"label": "Forward", "lines": ["Add noise", "Image becomes static"]}, "after": {"label": "Learned reverse", "lines": ["Remove noise", "Image reappears"]}, "caption": "Two directions"},
{"title": "Making a picture", "say": "To generate, the model begins with pure noise and removes a little at each step.", "tpl": "steps", "steps": [["Start with noise", "Random static"], ["Denoise a step", "Shapes appear"], ["Repeat", "Detail sharpens"]], "caption": "Generation loop"},
{"title": "Following a prompt", "say": "A text prompt is turned into numbers that guide each denoising step, nudging the result toward the description.", "tpl": "card", "big": "Guided", "body": "Text steers the cleanup.", "note": "Prompts"},
{"title": "Limits", "say": "Results can contain errors, such as odd details, and the model reflects the data it was trained on.", "tpl": "card", "big": "Not perfect", "body": "Check the output.", "note": "A caution"},
{"title": "Remember", "say": "Diffusion models learn to reverse noise, and generate by turning random static into a picture guided by text.", "tpl": "card", "big": "Noise to picture", "body": "Learned by reversing noise.", "note": "Takeaway"}
]};
