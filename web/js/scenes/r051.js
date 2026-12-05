/* ===== r051 · A|drone|How a quadcopter flies — templates only (chart) ===== */
MOTIONS.r051={topic:'drone',quiz:'drone-1',voice:'af_heart',theme:'chart',audio:'r051',dur:[7.75, 7.15, 6.94, 9.75, 8.45, 6.77],scenes:[
{title:"Four motors",say:"A quadcopter has four rotors and no wings to hold it up. All of its lift and steering comes from how fast each rotor spins.",
 tpl:"photo",img:"r051-quad",caption:"A quadcopter in flight"},
{title:"Push air down",say:"Each spinning propeller pushes air downward, and the air pushes the drone up. When total thrust equals weight, it can hover.",
 tpl:"diagram",shapes:[{"box": [35, 40, 30, 14], "label": "Drone", "fill": true}, {"arrow": [18, 40, 18, 10], "col": "acc"}, {"arrow": [82, 40, 82, 10], "col": "acc"}, {"arrow": [50, 56, 50, 90]}, {"line": [10, 47, 35, 47]}, {"line": [65, 47, 90, 47]}],labels:[[null, null, "Thrust", 30, 12], [null, null, "Weight", 68, 80]],caption:"Hover: the forces balance",note:"Sketch, not to scale"},
{title:"Sensing motion",say:"On board, gyroscopes sense how fast the drone is rotating, and accelerometers help work out which way is down.",
 tpl:"table",cols:["Sensor", "What it measures"],rows:[["Gyroscope", "Rate of rotation"], ["Accelerometer", "Acceleration, including gravity"]],caption:"The core motion sensors"},
{title:"The control loop",say:"A small computer called the flight controller compares what you asked for with what the sensors report, then adjusts each motor. It repeats this many times every second.",
 tpl:"steps",steps:[["Command", "What the pilot asks for"], ["Measure", "What the drone is doing"], ["Compare", "Find the difference"], ["Adjust", "Change motor speeds, then repeat"]],caption:"A feedback loop"},
{title:"Correcting a gust",say:"Suppose a gust tips the drone to one side. The controller speeds up the motors on the low side and slows the others until it is level again.",
 tpl:"beforeafter",before:{"label": "Gust", "lines": ["Left side drops", "Sensors notice the tilt"]},after:{"label": "Correction", "lines": ["Left motors speed up", "Right motors slow down"]},caption:"Levelling out"},
{title:"Power chain",say:"A battery supplies power, and electronic speed controllers turn the flight controller's signals into power for each motor.",
 tpl:"steps",steps:[["Battery", "Stores the energy"], ["Speed controllers", "Meter power to the motors"], ["Motors", "Spin the propellers"]],caption:"Where the power goes"}
]};
