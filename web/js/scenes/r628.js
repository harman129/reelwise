/* ===== r628 · drone — templates only (radar) ===== */
MOTIONS.r628={topic:'drone',quiz:'drone-11',voice:'am_michael',theme:'radar',audio:'r628',dur:[6.17, 6.27, 7.83, 6.1, 6.07, 3.67],scenes:[
{"title": "Data sent back", "say": "Telemetry is data a drone sends back to the pilot in real time over a radio link.", "tpl": "card", "big": "Live data", "body": "Sent to the pilot.", "note": "Overview"},
{"title": "Common readings", "say": "Typical readings include battery voltage, GPS position, altitude and signal strength.", "tpl": "table", "cols": ["Reading", "Tells you"], "rows": [["Battery voltage", "Charge remaining"], ["GPS position", "Where it is"], ["Altitude", "How high"], ["Signal strength", "Link quality"]], "caption": "What you see"},
{"title": "Why voltage", "say": "Battery voltage dips when the motors draw heavy current, so a low-voltage alarm can warn you before the pack runs too low.", "tpl": "card", "big": "Watch the battery", "body": "Voltage dips under load.", "note": "Battery"},
{"title": "Using it", "say": "Watch the readings, set alarms for the limits you care about, and land early when a warning appears.", "tpl": "steps", "steps": [["Watch", "Keep an eye on the readings"], ["Set alarms", "Voltage, signal"], ["Land early", "When a warning appears"]], "caption": "Pilot habits"},
{"title": "Flight logs", "say": "Many flight controllers can also record data during a flight, so you can review it afterwards.", "tpl": "card", "big": "Logs", "body": "Review after landing.", "note": "Afterwards"},
{"title": "Takeaway", "say": "Telemetry gives you eyes on the drone's health while it flies.", "tpl": "card", "big": "Know its condition", "body": "Data beats guessing.", "note": "In short"}
]};
