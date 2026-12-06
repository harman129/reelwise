/* ============ PHOTO CREDITS (aspect ratio, credit line, source page) ============ */
const PICS={"eng-man": {"ar": 1.5314, "credit": "Olivier Cleynen · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cutaway_of_a_MAN_V8_Diesel_engine.jpg"}, "emath-panel": {"ar": 0.75, "credit": "Gvolk · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electrical_panel_and_subpanel_with_cover_removed_from_subpanel.jpg"}, "mech-archimedes": {"ar": 1.4988, "credit": "Mechanics Magazine · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Archimedes_lever_(Small).jpg"}, "drone-proto": {"ar": 1.3333, "credit": "Syced · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Quadcopter_drone_prototype_at_Komaba_Campus,_University_of_Tokyo.jpg"}, "pelec-pcb": {"ar": 1.5015, "credit": "Giovanna 27 · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electrolytic_capacitors_mounted_on_a_circuit_board.jpg"}, "ww1-mother": {"ar": 2.3041, "credit": "British Government Photographer · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:British_prototype_tank_of_1915,_nicknamed_%22Mother%22.jpg"}, "ww1-mark1": {"ar": 1.3316, "credit": "Ernest Brooks · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:British_Mark_I_male_tank_Somme_25_September_1916_(cropped4to3).jpg"}, "ww1-trench": {"ar": 1.2853, "credit": "National Library of Scotland · No known copyright restrictions · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:A_British_Mark_I_type_with_guns_apparently_firing,_crossing_a_trench_or_shell-hole._1918_(4687926165).jpg"}, "watch-balance": {"ar": 1.3263, "credit": "Chris Burks Chetvorno · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Benrus_Watch_Balance_Wheel.JPG"}, "watch-model": {"ar": 1.3333, "credit": "HNH · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Palettenankerhemmung_Funktionsmodell.jpg"}, "watch-movement": {"ar": 0.667, "credit": "Auckland Museum Collections from Auckland, Aotearoa New Zealand · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Watch,_Movement_(48708927298).jpg"}, "punjab-map": {"ar": 1.5015, "credit": "G.H. Swanston (A. Fullarton, Edinburgh, 1859) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Punjab_(%22Five_Rivers%22);_a_physical_map_from_%22Companion_Atlas_to_the_Gazetteer_of_The_World%22_(1859).jpg"}, "punjab-harappa": {"ar": 1.3333, "credit": "Obed Suhail · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:WellAndBathingPlatforms-Harappa.jpg"}, "fiber-laser": {"ar": 1.3333, "credit": "Timwether · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Laser_in_fibre.jpg"}};
/* photos for the 20 videos upgraded from text reels (Dec 2026) */
Object.assign(PICS,{"ww2-magnetron": {"ar": 0.9977, "credit": "Science Museum / Science & Society Picture Library · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Original_cavity_magnetron,_1940_(9663811280).jpg"}, "ww2-h2s": {"ar": 1.3483, "credit": "Royal Air Force · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:H2S_newer_scanner.jpg"}, "ww2-oven": {"ar": 1.4575, "credit": "Schrauber5 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Magnetron_detail.jpg"}, "sikh-ranjit": {"ar": 0.7583, "credit": "Emily Eden · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:A_portrait_of_Ranjit_Singh,_Maharaja_of_the_Punjab,_by_Emily_Eden,_London,_circa_1844.jpg"}, "sikh-zamburak": {"ar": 0.6324, "credit": "Unknown artist · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Camel_Saddle_and_Mounted_Gun_from_Lahore.jpg"}, "ocirc-resistors": {"ar": 1.4286, "credit": "Evan-Amos · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg"}, "ai-perceptron": {"ar": 1.2343, "credit": "J. C. Hay & A. E. Murray (operator’s manual) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron,_Figure_2_of_operator%27s_manual.png"}, "dc-servers": {"ar": 1.5021, "credit": "Victor Grigas · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_35.jpg"}, "chem-gold": {"ar": 1.5495, "credit": "James St. John · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Gold_nugget_(Australia)_4_(16848647509).jpg"}, "chem-halite": {"ar": 1.0204, "credit": "Robert M. Lavinsky · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Halite-224932.jpg"}, "elecf-cable": {"ar": 1.3935, "credit": "Petar Milošević · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electric_guide_3%C3%972.5_mm.jpg"}, "jwood-ryoba": {"ar": 4.4813, "credit": "Simon A. Eugster · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Japanese_Saw_Ryoba.jpeg"}, "jwood-kanawa": {"ar": 1.3333, "credit": "ぽん吉 · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Woodwork_Joint_Kanawa-tsugi.jpg"}, "house-frame": {"ar": 1.3333, "credit": "Famartin · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:2024-08-16_17_20_16_A_new_wood-frame_house_being_built_along_Perry_Drive_in_the_Mountainview_section_of_Ewing_Township,_Mercer_County,_New_Jersey.jpg"}, "chain-mining": {"ar": 1.7792, "credit": "Marko Ahtisaari · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bitcoin_mining_farm.jpg"}, "phys-apollo": {"ar": 0.8, "credit": "NASA · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Apollo_11_Launch_-_GPN-2000-000630.jpg"}, "math-square": {"ar": 1.7822, "credit": "Jomegat · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Framing_square.jpg"}, "space-earth": {"ar": 1.0, "credit": "NASA / Apollo 17 crew · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Blue_Marble_(remastered).jpg"}});
/* photos for r000 — choosing land */
Object.assign(PICS,{"r000-topo": {"ar": 1.4352, "credit": "USGS · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Topographic_map_of_Kaweah_River.JPG"}, "r000-flood": {"ar": 1.2995, "credit": "FEMA · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:FIRM,_flood_insurance_rate_map,_borough_of_Harveys_Lake,_Pennsylvania,_Luzerne_County._LOC_95683580.jpg"}, "r000-clay": {"ar": 1.5041, "credit": "James St. John · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Curled_mudcracks_(Goblin_Valley,_Utah,_USA)_4.jpg"}});
/* photos for r001 — exercise */
Object.assign(PICS,{"r001-heart": {"ar": 1.2698, "credit": "ZooFari · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Heart_diagram-en.svg"}, "r001-muscle": {"ar": 1.0199, "credit": "Mikael Häggström · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Muscles_anterior_labeled.png"}});
/* photos for r002 — tape measure */
Object.assign(PICS,{"r002-tape": {"ar": 1.5648, "credit": "Evan-Amos · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Measuring-tape.jpg"}, "r002-coil": {"ar": 0.6667, "credit": "Pink Sherbet Photography from USA · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Free_coiled_tape_measure_healthy_living_stock_photo_Creative_Commons_(3209939998).jpg"}, "r002-scale": {"ar": 1.5301, "credit": "Stilfehler · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Measuring_Tape_Inch%2BCM.jpg"}});
/* photos for r003 — data centers */
Object.assign(PICS,{"r003-servers": {"ar": 1.5006, "credit": "Hugovanmeijeren · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cern_datacenter.jpg"}, "r003-rack": {"ar": 1.5059, "credit": "Derrick Coetzee · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg"}, "r003-aisle": {"ar": 0.7499, "credit": "ItsNyoty · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Datacenter_cold_aisle.jpg"}, "r003-ups": {"ar": 0.7499, "credit": "Robert.Harker · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:EPS_6000_Cabinet_Layout_1.jpg"}, "r003-generator": {"ar": 1.3333, "credit": "Jemimus · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Server_room_backup_power_generator_-_IMG_0451.jpg"}, "r003-fiber": {"ar": 1.0649, "credit": "Asurnipal · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Optical_fiber_connectors-optical_patch_cable-01ASD.jpg"}});
/* photos for r004 — refrigeration cycle */
Object.assign(PICS,{"r004-cycle": {"ar": 1.0641, "credit": "Keenan Pepper · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Refrigeration.png"}, "r004-comp": {"ar": 1.3333, "credit": "Ente75 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Embraco_Compressor.JPG"}, "r004-cond": {"ar": 0.7499, "credit": "Chris Hunkeler · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aging_Condenser_Unit_of_a_Split_Air_Conditioning_System_(7547606426).jpg"}});
/* photos for r005 — why baseballs curve */
Object.assign(PICS,{"r005-grip": {"ar": 0.7499, "credit": "Benjamin Charles Baird · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Curveball_grip.jpg"}, "r005-magnus": {"ar": 0.8919, "credit": "Bartosz Kosiorek / Gang65, derivative work Lämpel · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Magnus_effect_Str%C3%B6mung.png"}, "r005-pitcher": {"ar": 0.6663, "credit": "EricEnfermero · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Roberto_Hernandez_Astros_May_2015_Minute_Maid_windup.jpg"}});
/* photos for r006 — why a tank is called a tank */
Object.assign(PICS,{"r006-trench": {"ar": 1.402, "credit": "Ernest Brooks · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Men_of_the_King%27s_Liverpool_Regiment_carrying_barbed_wire_picket_posts_along_a_communication_trench_near_Blairville_Wood,_16th_April_1916._Q525.jpg"}, "r006-littlewillie": {"ar": 2.0746, "credit": "Unknown photographer · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Little_Willie1915.jpg"}, "r006-mark1": {"ar": 1.3319, "credit": "John Warwick Brooke · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Tank_preparing_to_advance_at_Flers-Courcelette_15-09-1916_IWM_Q_5574.jpg"}});
/* photos for r008 — atoms and elements */
Object.assign(PICS,{"r008-gold": {"ar": 1.5496, "credit": "James St. John · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Gold_nugget_(Australia)_4_(16848647509).jpg"}, "r008-mendeleev": {"ar": 0.7862, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Dmitri_Mendeleev_1890s.jpg"}});
/* photos for r009 — Malcolm McLean and container shipping */
Object.assign(PICS,{"r009-ship": {"ar": 1.435, "credit": "Wilfredo Rodríguez (Wilfredor) · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aerial_photograph_of_a_cargo_ship.jpg"}, "r009-cargo": {"ar": 1.2686, "credit": "Lewis Hine · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Stevedores_ny_1912.jpg"}, "r009-idealx": {"ar": 4.5878, "credit": "Karsten Kunibert · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ideal_X.jpg"}, "r009-container": {"ar": 1.3058, "credit": "KMJ at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Container_01_KMJ.jpg"}});
/* photos for r010 — zero */
Object.assign(PICS,{"r010-babylon": {"ar": 1.6842, "credit": "Josell7 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Babylonian_numerals.svg"}, "r010-bakhshali": {"ar": 1.7479, "credit": "National Geographic · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bakhshali_manuscript.jpg"}, "r010-liberabaci": {"ar": 0.6544, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Liber_abbaci_magliab_f124r.jpg"}});
/* photos for r011 — First Nations */
Object.assign(PICS,{"r011-totem": {"ar": 0.5693, "credit": "John Hill · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Haida_totem_pole._Museum_of_Anthropology,_Vancouver,_BC.jpg"}, "r011-wampum": {"ar": 2.7119, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:PSM_V28_D311_Wampum_belt_commemorating_the_iroquois_confederacy.jpg"}, "r011-treaties": {"ar": 1.4562, "credit": "Themightyquill (derivative work) · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Numbered-Treaties-Map.svg"}});
/* photos for r012 — progressive overload */
Object.assign(PICS,{"r012-plates": {"ar": 1.3333, "credit": "Cobragym1 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Weight_plates.jpg"}, "r012-milo": {"ar": 0.5624, "credit": "Nathanael Burton · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Milo_of_Croton_by_Pierre_Puget_(Louvre_MR_2075)_20141107_140121.jpg"}});
/* photos for r013 — Punjab means five waters */
Object.assign(PICS,{"r013-map": {"ar": 1.5, "credit": "G.H. Swanston (A. Fullarton, Edinburgh, 1859) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Punjab_(%22Five_Rivers%22);_a_physical_map_from_%22Companion_Atlas_to_the_Gazetteer_of_The_World%22_(1859).jpg"}, "r013-wheat": {"ar": 1.7778, "credit": "AishaSaleemkhan100 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:A_wheat_field_in_Punjab,_Pakistan.jpg"}});
/* photos for r014 — MIG basics */
Object.assign(PICS,{"r014-helmet": {"ar": 0.7507, "credit": "Ergonomidesign · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Speedglas.jpg"}, "r014-welder": {"ar": 1.269, "credit": "Mgschuler · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:FCAW_Wire_Feeder.jpg"}});
/* photos for r015 — Chips and SoCs */
Object.assign(PICS,{"r015-chip": {"ar": 1.3333, "credit": "Jojhnjoy · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:S5L8960-SoC-Apple-A6.JPG"}, "r015-wafer": {"ar": 1.123, "credit": "FxJ · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ICC_2008_Poland_Silicon_Wafer_1_edit.png"}});
/* photos for r016 — octopus hearts */
Object.assign(PICS,{"r016-octopus": {"ar": 1.5006, "credit": "H. Zell · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Octopus_vulgaris_03.jpg"}});
/* photos for r017 — what ticks in a watch */
Object.assign(PICS,{"r017-movement": {"ar": 1.1195, "credit": "Micky Aldridge from Finland · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ETA_2801_mechanical_watch_movement.jpg"}, "r017-escape": {"ar": 1.3333, "credit": "HNH · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Palettenankerhemmung_Funktionsmodell.jpg"}});

/* photos for r018 — passwords */
Object.assign(PICS,{"r018-dice": {"ar": 1.4529, "credit": "Diacritica · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:6sided_dice.jpg"}});


/* photos for r019 — patterns that keep showing up */
Object.assign(PICS,{"r019-honey": {"ar": 1.3142, "credit": "Matthew T Rader · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Western_honey_bee_on_a_honeycomb.jpg"}, "r019-sunflower": {"ar": 1.3516, "credit": "Chiswick Chap · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pflanze-Sonnenblume1-Asio_(cropped).JPG"}, "r019-snow": {"ar": 1.0, "credit": "Wilson Bentley · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Wilson_A._Bentley_snowflake,_1890.jpg"}});


/* photos for r020 — mean, median, mode */
Object.assign(PICS,{"r020-seesaw": {"ar": 1.3389, "credit": "Killarnee · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Playground_seesaw.jpg"}});

/* photos for r021 — four-stroke cycle */
Object.assign(PICS,{"r021-engine": {"ar": 1.2832, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Adler_six_cylinder_engine_(LA2-Blitz-0426).jpg"}});

/* photos for r022 — first cities of Mesopotamia */
Object.assign(PICS,{"r022-uruk": {"ar": 1.3333, "credit": "Marjon Verburg · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Eanna_Ziggurat_West_Corner_Far_View.jpg"},"r022-ziggurat": {"ar": 1.5006, "credit": "Alli Khalil · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ziggurat_of_Ur_Site_in_Nasiriyah_16.jpg"},"r022-tablet": {"ar": 1.0474, "credit": "Daderot (derivative: Zunkir) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Proto_cuneiform_tablet_OIM_A02516.jpg"}});

/* photos for r023 — reading resistor colours */
Object.assign(PICS,{"r023-resistors": {"ar": 1.4286, "credit": "Evan-Amos · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg"}});

/* photos for r024 — Earth's layers */
Object.assign(PICS,{"r024-kola": {"ar": 1.5006, "credit": "Alexander Novikov · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Kolskaya-sverhglubokaya-025.jpg"}});

/* photos for r025 — trilateration */
Object.assign(PICS,{"r025-gps": {"ar": 1.2481, "credit": "NASA · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:GPS_Satellite_NASA_art-iif.jpg"}});

/* photos for r026 — apprenticeship path */
Object.assign(PICS,{"r026-apprentice": {"ar": 1.5023, "credit": "Oregon Department of Transportation · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Tanner_Greeson,_O'Neill_Electric_Inside_Electrician_Apprentice_(31661038144).jpg"}, "r026-install": {"ar": 1.5059, "credit": "PEO ACWA · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Blue_Grass_Chemical_Agent-Destruction_Pilot_Plant_Control_and_Support_Building_(9356970485).jpg"}, "r026-class": {"ar": 1.5006, "credit": "Charanjitmannu · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ELEC_Theory_Classroom_Level_2_Learners_Listening_Wolverhampton.jpg"}});

/* photos for r027 — why Japanese saws pull */
Object.assign(PICS,{"r027-saw": {"ar": 1.3361, "credit": "Joachim Müllerchen · CC BY 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Jap_saw_Katabi_P2100028.JPG"}, "r027-teeth": {"ar": 2.0898, "credit": "Joachim Müllerchen · CC BY 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Jap_saw_Zahnung_P2100042b.jpg"}, "r027-ryoba": {"ar": 4.4755, "credit": "Simon A. Eugster · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Japanese_Saw_Ryoba.jpeg"}, "r027-dozuki": {"ar": 2.6667, "credit": "Joachim Müllerchen · CC BY 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Jap_saw_Dozuki_P2100025a.jpg"}, "r027-hokusai": {"ar": 1.5254, "credit": "after Hokusai, Katsushika (Japanese, 1760-1849) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sawyers_by_Hokusai.jpg"}});

/* photos for r028 — drain and vent system */
Object.assign(PICS,{"r028-trap": {"ar": 1.5478, "credit": "Tony Webster · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Leaking_PVC_Pipe_Under_Sink_-_P_Trap_(52842956605).jpg"}, "r028-vent": {"ar": 1.0, "credit": "Acabashi (cropped) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:%27All_Saints_Church,_Nazeing,_Essex,_England_~_Church_Cottage_back_roof.JPG"}, "r028-cleanout": {"ar": 1.0, "credit": "Chris Woodrich · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sewer_cleanout,_Amherstburg,_Ontario,_2026-05-10.jpg"}});

/* photos for r029 — democracy */
Object.assign(PICS,{"r029-pnyx": {"ar": 1.3333, "credit": "Tomisti · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pnyx_Bema_1.jpg"}, "r029-kleroterion": {"ar": 1.2749, "credit": "Sharon Mollerus · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:AGMA_Kleroterion_1.jpg"}, "r029-ballot": {"ar": 1.217, "credit": "National Museum of American History · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Wooden_ballot_box_-_Smithsonian.jpg"}, "r029-petition": {"ar": 1.7655, "credit": "Archives New Zealand from New Zealand · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_1893_Women%27s_Suffrage_Petition_(16734429368)_(cropped).jpg"}});

/* photos for r030 — assembly line */
Object.assign(PICS,{"r030-offline": {"ar": 1.2561, "credit": "Library of Congress · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Model_T%27s_coming_off_the_assembly_line_at_the_Highland_Park_plant_LCCN2011661047.jpg"}, "r030-magneto": {"ar": 1.3853, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ford_assembly_line_-_1913.jpg"}, "r030-chassis": {"ar": 1.2427, "credit": "Library of Congress · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Assembly_line_at_the_Ford_Motor_Company%27s_Highland_Park_plant_LCCN2011661021.jpg"}, "r030-shift": {"ar": 1.2488, "credit": "Detroit Publishing Company · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ford_Motor_Company_change_of_worker_shift.jpg"}, "r030-robots": {"ar": 1.4988, "credit": "BMW Werk Leipzig · CC BY-SA 2.0 de · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:BMW_Leipzig_MEDIA_050719_Download_Karosseriebau_max.jpg"}});

/* photos for r031 — piano tuners */
Object.assign(PICS,{"r031-fermi": {"ar": 1.5311, "credit": "Emilio Segrè, courtesy AIP Emilio Segrè Visual Archives, Segrè Collection · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Informal_Portrait_of_Enrico_Fermi.jpg"}, "r031-upright": {"ar": 0.9756, "credit": "Steinway & Sons · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Steinway_%26_Sons_upright_piano,_model_K-52_(mahogany_finish),_manufactured_at_Steinway%27s_factory_in_New_York_City.jpg"}, "r031-tuner": {"ar": 1.3333, "credit": "Henry Heatly · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Piano_tuner_3.jpg"}});

/* photos for r032 — Caesar cipher */
Object.assign(PICS,{"r032-caesar": {"ar": 0.7365, "credit": "Ángel M. Felicísimo from Mérida, España · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Retrato_de_Julio_C%C3%A9sar_(26724093101)_(cropped).jpg"}});

/* photos for r033 */
Object.assign(PICS,{"r033-ranjit": {"ar": 0.8274, "credit": "Kehar Singh, c.1849 · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Portrait_of_Maharaja_Ranjit_Singh_(nimbate),_by_Kehar_Singh,_ca.1849.jpg"}, "r033-map2": {"ar": 0.9467, "credit": "Nikel3012 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sikh_Empire.svg"}, "r033-darbar": {"ar": 0.5852, "credit": "Unknown artist · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Detail_of_a_painting_of_Maharaja_Ranjit_Singh_seated_in_darbar,_including_with_his_European_generals_Jean-Baptiste_Ventura_and_Jean-Fran%C3%A7ois_Allard,_from_his_military_manual,_ca.1822%E2%80%9330.jpg"}});

/* photos for r034 */
Object.assign(PICS,{"r034-m-head": {"ar": 1.0, "credit": "ISO · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M014.svg"}, "r034-m-eye": {"ar": 1.0, "credit": "ISO · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M004.svg"}, "r034-m-ear": {"ar": 1.0, "credit": "ISO · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M003.svg"}, "r034-m-foot": {"ar": 1.0, "credit": "ISO · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M008.svg"}, "r034-m-hand": {"ar": 1.0, "credit": "ISO · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M009.svg"}, "r034-m-resp": {"ar": 1.0, "credit": "ISO · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M017.svg"}});

/* photos for r035 */
Object.assign(PICS,{"r035-newton": {"ar": 0.7119, "credit": "Godfrey Kneller · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:GodfreyKneller-IsaacNewton-1689.jpg"}, "r035-delta": {"ar": 0.6471, "credit": "NASA/Regina Mitchell-Ryall, Tom Farrar · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Kepler_mission_Delta_II_liftoff.jpg"}});

/* photos for r036 */
Object.assign(PICS,{"r036-death": {"ar": 1.522, "credit": "Jacques-Louis David · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:David_-_The_Death_of_Socrates.jpg"}, "r036-bust": {"ar": 0.7499, "credit": "Copy of Lysippos (?) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Socrates_Louvre.jpg"}});

/* photos for r038 */
Object.assign(PICS,{"r038-ebbinghaus": {"ar": 0.6511, "credit": "Wellcome Collection · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Zeitschrift_fur_Psychologie,_1909;_Herman_Ebbinghaus._Wellcome_L0003734.jpg"}});

/* photos for r040 */
Object.assign(PICS,{"r040-lathe": {"ar": 1.3333, "credit": "Oleg Bor · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Metal_lathe._School_workshop.jpg"}, "r040-drill": {"ar": 1.7778, "credit": "David English · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lathe_Center_Drilling.jpg"}});

/* photos for r041 */
Object.assign(PICS,{"r041-onion": {"ar": 1.3333, "credit": "loganrickert · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Onion_Epidermis_Cells_W.M._40x_-_132.jpg"}});

/* photos for r042 */
Object.assign(PICS,{"r042-pascal": {"ar": 0.8393, "credit": "Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Blaise_Pascal_Versailles.JPG"}});

/* photos for r043 */
Object.assign(PICS,{"r043-resistors": {"ar": 1.4286, "credit": "Evan-Amos · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg"}});

/* photos for r045 */
Object.assign(PICS,{"r045-profile": {"ar": 0.7499, "credit": "Cjrufe · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Soil_Profile_Containing_an_Argillic_Horizon.jpg"}});

/* photos for r046 */
Object.assign(PICS,{"r046-jars": {"ar": 0.7651, "credit": "Nutrition, Food Safety & Health · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Canned_pear_jars.jpg"}});

/* photos for r047 */
Object.assign(PICS,{"r047-magnetron": {"ar": 1.4097, "credit": "geni · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Randall_and_Boot_cavity_magnetron_Science_museum.JPG"}, "r047-tower": {"ar": 0.7499, "credit": "Dave.Dunford · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Chain_Home_Transmitter_Tower,_former_RAF_Stenigot_01.jpg"}});

/* photos for r048 */
Object.assign(PICS,{"r048-model": {"ar": 1.0063, "credit": "Sebastian Hirnschall (planex2d.org) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sunflower_seed_head_model,_1000_seeds_at_the_golden_angle.png"}});

/* photos for r049 */
Object.assign(PICS,{"r049-tir": {"ar": 0.6667, "credit": "KlausFoehl · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Acrylglas_Totalreflexion01_2009-05-07.jpg"}});

/* photos for r051 */
Object.assign(PICS,{"r051-quad": {"ar": 1.7778, "credit": "Project Kei · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Quadcopter_Drone_in_flight.jpg"}});

/* photos for r053 */
Object.assign(PICS,{"r053-fall": {"ar": 1.2167, "credit": " · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Tacoma-narrows-bridge-collapse.jpg"}});

/* photos for r054 */
Object.assign(PICS,{"r054-die": {"ar": 1.1215, "credit": "Thomy pc at German Wikipedia · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Die_(the_%27heart%27)_of_a_microprocessor_Intel_80486_with_1.2_millions_of_transistors,_ca._1990_(turned_horizontal).jpg"}});

/* photos for r056 */
Object.assign(PICS,{"r056-label": {"ar": 0.5208, "credit": "U.S. Food and Drug Administration · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:FDA_Nutrition_Facts_Label_2016.png"}});

/* photos for r058 */
Object.assign(PICS,{"r058-aisle": {"ar": 1.6121, "credit": "Wilfredo Rodríguez (Wilfredor) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aisle_in_L_Intermarche_supermarket_in_Quebec_City.jpg"}});

/* photos for r060 */
Object.assign(PICS,{"r060-barrow": {"ar": 1.7158, "credit": "Oto Zapletal · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Two_wheelbarrows.jpg"}});

/* photos for r063 */
Object.assign(PICS,{"r063-bridge": {"ar": 1.3333, "credit": "The Singing Badger · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Iron_Bridge.JPG"}, "r063-pan": {"ar": 1.3333, "credit": "NMorales (WMF) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Griswold_cast_iron_skillet.jpg"}});

/* photos for r061 */
Object.assign(PICS,{"r061-map": {"ar": 2.1695, "credit": "Unknown author · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Continents_by_colour.png"}});

/* photos for r066 */
Object.assign(PICS,{"r066-rack": {"ar": 0.6598, "credit": "Tony Webster · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Server_Rack_(54126210834).jpg"}, "r066-rear": {"ar": 0.6646, "credit": "Derrick Coetzee from Berkeley, CA, USA · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Rear_of_rack_at_NERSC_data_center_-_closeup.jpg"}});

/* photos for r067 */
Object.assign(PICS,{"r067-butterfly": {"ar": 1.1228, "credit": "Evelyn Simak · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Comma_butterfly_(Polygonia_c-album)_-_geograph.org.uk_-_1410247.jpg"}, "r067-star": {"ar": 1.3333, "credit": "James St. John · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Oreaster_reticulatus_(reticulated_starfish)_(San_Salvador_Island,_Bahamas)_1.jpg"}, "r067-delta": {"ar": 1.0, "credit": "none (Landsat) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lena_River_Delta_-_Landsat_2000.jpg"}});

/* photos for r069 */
Object.assign(PICS,{"r069-tube": {"ar": 0.75, "credit": "Tanver Hossain Refat · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Total_internal_reflection_on_a_water_filled_test_tube.jpg"}});

/* photos for r070 */
Object.assign(PICS,{"r070-sodium": {"ar": 1.0, "credit": "CC BY-SA 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Chunks_of_sodium_metal_in_mineral_oil.jpg"}});

/* photos for r071 */
Object.assign(PICS,{"r071-saddle": {"ar": 0.6324, "credit": "AnonymousUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Camel_Saddle_and_Mounted_Gun_from_Lahore.jpg"}, "r071-persian": {"ar": 1.1012, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:1811_Persian_Zembouraki_Camel_Artillery.jpg"}});

/* photos for r072 */
Object.assign(PICS,{"r072-well": {"ar": 0.7499, "credit": "ZemplinTemplar · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:%C5%A0ari%C5%A1_Museum_in_Bardejov_-_Ethnographic_open-air_museum_in_B._K%C3%BApele_-_Well_with_windlass_winch_reconstruction,_summer_(July_2010).jpg"}});

/* photos for r073 */
Object.assign(PICS,{"r073-duckboards": {"ar": 1.3574, "credit": "Frank Hurley · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Chateau_Wood_Ypres_1917.jpg"}, "r073-water": {"ar": 0.7475, "credit": "Unknown Australian Official Photographer (Photographer) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Waterfilled_trench_Passchendaele_1917.jpg"}});

/* photos for r074 */
Object.assign(PICS,{"r074-excavator": {"ar": 1.5006, "credit": "Bureau of Land Management · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Blmexcavsm.jpg"}});

/* photos for r075 */
Object.assign(PICS,{"r075-panel": {"ar": 0.9282, "credit": "Where at English Wikipedia · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:OpenClosedPanelboardEEUU(GE)CloseupTop.jpg"}});

/* photos for r076 */
Object.assign(PICS,{"r076-engine": {"ar": 1.3333, "credit": "Peprovira · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ducson_S12_engine.JPG"}});

/* photos for r077 */
Object.assign(PICS,{"r077-spindle": {"ar": 1.3333, "credit": "Sebastian Koppehel · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Floppy_drive_spindle_motor_open.jpg"}});

/* photos for r078 */
Object.assign(PICS,{"r078-cont": {"ar": 1.5006, "credit": "MinhVN123 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Continuity_Test.jpg"}});

/* photos for r079 */
Object.assign(PICS,{"r079-neuron": {"ar": 1.3734, "credit": "LadyofHats · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Complete_neuron_cell_diagram_en.svg"}});

/* photos for r080 */
Object.assign(PICS,{"r080-map": {"ar": 1.5, "credit": "G.H. Swanston (A. Fullarton, Edinburgh, 1859) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Punjab_(%22Five_Rivers%22);_a_physical_map_from_%22Companion_Atlas_to_the_Gazetteer_of_The_World%22_(1859).jpg"}});

/* photos for r081 */
Object.assign(PICS,{"r081-showroom": {"ar": 1.4988, "credit": "M J Roscoe · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Car_showroom,_Lee_Way,_Newport_-_geograph.org.uk_-_6206559.jpg"}});

/* photos for r082 */
Object.assign(PICS,{"r082-tower": {"ar": 0.75, "credit": "Jonathan Thacker · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Chain_Home_Radar_Tower_-_geograph.org.uk_-_1921072.jpg"}});

/* photos for r083 */
Object.assign(PICS,{"r083-board": {"ar": 1.3333, "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Wiko_Rainbow_4G_-_main_printed_circuit_board-5569.jpg"}});

/* photos for r084 */
Object.assign(PICS,{"r084-bread": {"ar": 1.4988, "credit": "oomlout · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg"}});

/* photos for r085 */
Object.assign(PICS,{"r085-plates": {"ar": 1.4645, "credit": "Map:USGS\nDescription:Scott Nash · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Plates_tect2_en.svg"}});

/* photos for r086 */
Object.assign(PICS,{"r086-trap": {"ar": 1.5478, "credit": "Tony Webster · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Leaking_PVC_Pipe_Under_Sink_-_P_Trap_(52842956605).jpg"}});

/* photos for r087 */
Object.assign(PICS,{"r087-office": {"ar": 1.3333, "credit": "LetsdabbleAnthony Bernas · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sticky_Notes.jpg"}});

/* photos for r088 */
Object.assign(PICS,{"r088-brush": {"ar": 1.5006, "credit": "Steve Buissinne, South Africa · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Toothbrush,_Toothpaste,_Dental_Care_(571741).jpg"}});

/* photos for r089 */
Object.assign(PICS,{"r089-fork": {"ar": 1.4988, "credit": "Bill Nicholls · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Fork_in_the_Path_-_geograph.org.uk_-_740757.jpg"}});

/* photos for r090 */
Object.assign(PICS,{"r090-tower": {"ar": 1.3333, "credit": "Rsparks3 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Data_center_cooling_tower.jpg"}});

/* photos for r092 */
Object.assign(PICS,{"r092-kanna": {"ar": 1.0, "credit": "Terasaface · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Japanese_handplane_(kanna)_with_wood_shavings.jpg"}});

/* photos for r093 */
Object.assign(PICS,{"r093-nautilus": {"ar": 0.7751, "credit": "Florian Elias Rieser · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Nautilus_Pompilius_Section_cut.jpg"}, "r093-mud": {"ar": 1.3333, "credit": "Hannes Grobe 08:01, 27 October 2007 (UTC) · CC BY-SA 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Desiccation-cracks_hg.jpg"}});

/* photos for r095 */
Object.assign(PICS,{"r095-moon": {"ar": 1.0, "credit": "NASA on The Commons · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cernan_Jump_Salutes_Flag_(9460247018).jpg"}});

/* photos for r096 */
Object.assign(PICS,{"r096-compressor": {"ar": 1.3333, "credit": "Endora6398 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Reciprocating_Compressor_from_an_Industrial_Refrigeration_System.jpg"}});

/* photos for r097 */
Object.assign(PICS,{"r097-cicada": {"ar": 1.2391, "credit": "USDAgov · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:An_adult_periodical_cicada_emerges_from_its_17-year_nymph_stage,_molts_and_arises_as_a_winged_adult.jpg"}});

/* photos for r098 */
Object.assign(PICS,{"r098-tackle": {"ar": 0.5616, "credit": "Pasixxxx · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Block_and_tacle_pulley_system.jpg"}});

/* photos for r099 */
Object.assign(PICS,{"r099-ram": {"ar": 2.6122, "credit": "ElooKoN · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:RAM_Module_(SDRAM-DDR4).jpg"}, "r099-hdd": {"ar": 1.147, "credit": "Zzubnik · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Open_hard-drive.jpg"}});

/* photos for r100 */
Object.assign(PICS,{"r100-lithium": {"ar": 0.6251, "credit": "S k y r · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Flammenf%C3%A4rbung_Lithium_(Li).jpg"}, "r100-potassium": {"ar": 0.6252, "credit": "S k y r · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Flammenf%C3%A4rbung_Kalium_(K).jpg"}});

/* photos for r101 */
Object.assign(PICS,{"r101-enigma": {"ar": 0.7499, "credit": "Vintage Fan 5678 · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:German_Army_and_Luftwaffe_Enigma_Machine_-_A16991_in_Bletchley_Park.jpg"}, "r101-bombe": {"ar": 1.3333, "credit": "Photograph by Mike Peel (www.mikepeel.net). · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bletchley_Park_Bombe.jpg"}});

/* photos for r102 */
Object.assign(PICS,{"r102-french": {"ar": 1.5059, "credit": "Ian Taylor · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:French_drains_-_geograph.org.uk_-_4729973.jpg"}});

/* photos for r104 */
Object.assign(PICS,{"r104-bath": {"ar": 1.3333, "credit": "Saqib Qayyum · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Great_bath_view_Mohenjodaro.JPG"}, "r104-seal": {"ar": 1.0, "credit": "SpeakingArch · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Unicorn_and_Pipal_Tree_Seal_found_from_Mohenjo-Daro_in_1920_by_Sir_Mortimer_Wheeler,_Indus_Valley_Civilisation,_National_Museum,_New_Delhi.jpg"}});

/* photos for r105 */
Object.assign(PICS,{"r105-spring": {"ar": 2.0779, "credit": "Hustvedt · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mainspring_Chinese_uncoiled.jpg"}, "r105-barrel": {"ar": 1.369, "credit": "Hustvedt · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Watch_automatic_mainspring.jpg"}});

/* photos for r106 */
Object.assign(PICS,{"r106-canner": {"ar": 0.6991, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:%22Home_Canning_Vegetables_Into_The_Pressure_Canner%22_-_NARA_-_514520.jpg"}});

/* photos for r107 */
Object.assign(PICS,{"r107-sheesh": {"ar": 1.3333, "credit": "Guilhem Vellut · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sheesh_Mahal_at_Lahore_Fort.jpg"}, "r107-stairs": {"ar": 0.75, "credit": "Muhammad Haider Sajjad · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Elephant-Path1.jpg"}});

/* photos for r108 */
Object.assign(PICS,{"r108-cave": {"ar": 1.3719, "credit": "Jan Saenredam / After Cornelis van Haarlem · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Platon_Cave_Sanraedam_1604.jpg"}});

/* photos for r109 */
Object.assign(PICS,{"r109-twist": {"ar": 2.0447, "credit": "Federal Aviation Administration · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aircraft_propeller_twist.png"}});

/* photos for r110 */
Object.assign(PICS,{"r110-meter": {"ar": 0.7499, "credit": "K.Venkataramana · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Digital_Multimeter_(To_measure_Voltage,_Current_and_Resistance).jpg"}});

/* photos for r111 */
Object.assign(PICS,{"r111-senate": {"ar": 1.5366, "credit": "Cesare Maccari · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cicero_Denounces_Catiline_in_the_Roman_Senate_by_Cesare_Maccari.png"}});

/* photos for r112 */
Object.assign(PICS,{"r112-jacks": {"ar": 0.6406, "credit": "SwarmCheng · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Hydraulic_jacks_8654.jpg"}});

/* photos for r115 */
Object.assign(PICS,{"r115-cutaway": {"ar": 0.7499, "credit": "Powhusku · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cummins_Turbo_Diesel_cutaway.jpg"}});

/* photos for r116 */
Object.assign(PICS,{"r116-nodules": {"ar": 0.7499, "credit": "Bwiltz · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Clover_root_nodules.jpg"}});

/* photos for r117 */
Object.assign(PICS,{"r117-khorana": {"ar": 0.7105, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Har_Gobind_Khorana.jpg"}});

/* photos for r119 */
Object.assign(PICS,{"r119-crank": {"ar": 1.3502, "credit": "Seedlesslime · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Crankshaft_of_an_engine.jpg"}});

/* photos for r120 */
Object.assign(PICS,{"r120-wire": {"ar": 1.4849, "credit": "Unknown authorUnknown author or not provided · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Drills_-_Trench_Warfare_-_Barbed_wire_entanglement_woven_by_U.S._Marines_in_most_modern_fashion_-_NARA_-_31476865.jpg"}});

/* photos for r121 */
Object.assign(PICS,{"r121-gfci": {"ar": 0.706, "credit": "Ben Kurtovic · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Residential_GFCI_receptacle.jpg"}});

/* photos for r122 */
Object.assign(PICS,{"r122-reservoir": {"ar": 1.5041, "credit": "Bhajish Bharathan · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Water_reservoir_at_Dholavira_site.jpg"}});

/* photos for r124 */
Object.assign(PICS,{"r124-test": {"ar": 1.5006, "credit": "MinhVN123 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Continuity_Test.jpg"}});

/* photos for r125 */
Object.assign(PICS,{"r125-award": {"ar": 1.2586, "credit": "National Institute of Health\n\nThe National Library of Medicine believes this item to be in the public domain. · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Har_Gobind_Khorana_receives_NIH_lecture_award.jpg"}});

/* photos for r126 */
Object.assign(PICS,{"r126-colossus": {"ar": 1.4988, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Colossus.jpg"}});

/* photos for r128 */
Object.assign(PICS,{"r128-dairy": {"ar": 1.5006, "credit": "Nielsoncaetanosalmeron · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Publix_dairy_section.jpg"}});

/* photos for r129 */
Object.assign(PICS,{"r129-board": {"ar": 1.0147, "credit": "Unknownlfcg · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Afro-Naze32-6DOF-Flight-Controller-Board-For-QAV250-ZMR250-Quadcopter(1).jpg"}});

/* photos for r130 */
Object.assign(PICS,{"r130-giza": {"ar": 1.5041, "credit": "Ricardo Liberato · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg"}});

/* photos for r131 */
Object.assign(PICS,{"r131-water": {"ar": 1.3868, "credit": "Riga Marathon · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Water_station_Rimi_Riga_Marathon_2021_Van%C5%A1u_bridge.jpg"}, "r131-crowd": {"ar": 1.3115, "credit": "John Marino from Pittsburgh, The fine US of A · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mass_of_runners_(3502535684).jpg"}});

/* photos for r132 */
Object.assign(PICS,{"r132-romanesco": {"ar": 1.5006, "credit": "Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Romanesco_--_2021_--_5771.jpg"}, "r132-web": {"ar": 1.0, "credit": "Luc Viatour · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Dew_on_spider_web_Luc_Viatour.jpg"}});

/* photos for r133 */
Object.assign(PICS,{"r133-roof": {"ar": 1.3333, "credit": "Rsparks3 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Data_center_roof.jpg"}});

/* photos for r134 */
Object.assign(PICS,{"r134-wire": {"ar": 1.3333, "credit": "Erik Wannee · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Installatiedraad.jpg"}});

/* photos for r135 */
Object.assign(PICS,{"r135-crank": {"ar": 1.3319, "credit": "Petar Milošević · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bicycle_crankset_Shimano_105_R7000_(chainring_50-34,_length_172.5mm,_11_speed).jpg"}});

/* photos for r136 */
Object.assign(PICS,{"r136-excavator": {"ar": 1.5006, "credit": "Matthew T Rader · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Caterpillar_330_excavator_on_a_pile_of_dirt.jpg"}});

/* photos for r137 */
Object.assign(PICS,{"r137-bust": {"ar": 0.7472, "credit": "After Lysippos · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg"}});

/* photos for r138 */
Object.assign(PICS,{"r138-reactor": {"ar": 0.6667, "credit": "Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Karlsruhe,_Hochdruckreaktor_zur_Ammoniak-Synthese_--_2013_--_5282.jpg"}});

/* photos for r139 */
Object.assign(PICS,{"r139-fuse": {"ar": 1.3333, "credit": "TheresNothingOutThere · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Blown_10A_250V_fuse.jpg"}});

/* photos for r140 */
Object.assign(PICS,{"r140-kit": {"ar": 1.5006, "credit": "oomlout · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Soldering_iron_and_accessories.jpg"}});

/* photos for r141 */
Object.assign(PICS,{"r141-comb": {"ar": 1.3142, "credit": "Matthew T Rader · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Western_honey_bee_on_a_honeycomb.jpg"}});

/* photos for r142 */
Object.assign(PICS,{"r142-thali": {"ar": 0.8822, "credit": "Sannidhishetty · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Indian_Vegetarian_Thali.jpg"}});

/* photos for r143 */
Object.assign(PICS,{"r143-squat": {"ar": 0.7499, "credit": "RickyBennison · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Barbell_pad_back_squat.jpg"}});

/* photos for r145 */
Object.assign(PICS,{"r145-halite": {"ar": 1.5006, "credit": "Virtual Museums of Małopolska - Wirtualne Muzea Małopolski · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Halite_crystals.jpeg"}, "r145-lattice": {"ar": 1.0064, "credit": "Benjah-bmm27 · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sodium-chloride-unit-cell-3D-ionic.png"}});

/* photos for r147 */
Object.assign(PICS,{"r147-hypno": {"ar": 1.9845, "credit": "RazerM · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sleep_Hypnogram.svg"}});

/* photos for r148 */
Object.assign(PICS,{"r148-pasteur": {"ar": 0.6653, "credit": "Paul Nadar · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Louis_Pasteur_by_Nadar,_1886.png"}});

/* photos for r149 */
Object.assign(PICS,{"r149-helix": {"ar": 1.3289, "credit": "National Human Genome Research Institute · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:DNA_Double_Helix_by_NHGRI.jpg"}});

/* photos for r150 */
Object.assign(PICS,{"r150-cloud": {"ar": 1.5094, "credit": "NASA · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cumulonimbus_cloud_over_Africa.jpg"}});

/* photos for r151 */
Object.assign(PICS,{"r151-contour": {"ar": 0.9329, "credit": "Zerodamage · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Gradient_descent.svg"}});

/* photos for r153 */
Object.assign(PICS,{"r153-allard": {"ar": 1.5077, "credit": "Unknown artist · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Painting_of_General_Jean-Fran%C3%A7ois_Allard_and_family_in_Lahore,_1836.jpg"}});

/* photos for r154 */
Object.assign(PICS,{"r154-habu": {"ar": 2.0157, "credit": "Unknown artist · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Medinet_Habu_Ramses_III._Tempel_Nordostwand_Abzeichnung_01.jpg"}});

/* photos for r156 */
Object.assign(PICS,{"r156-unit": {"ar": 1.4366, "credit": "Tony Webster · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg"}});

/* photos for r157 */
Object.assign(PICS,{"r157-tower": {"ar": 1.5094, "credit": "Kyriondaniel · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Water_tower_Mittweida.jpg"}});

/* photos for r158 */
Object.assign(PICS,{"r158-model": {"ar": 1.3333, "credit": "HNH · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Palettenankerhemmung_Funktionsmodell.jpg"}});

/* photos for r159 */
Object.assign(PICS,{"r159-note": {"ar": 1.7344, "credit": "Reichsbankdirektorium Berlin · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:GER-110-Reichsbanknote-500_Million_Mark_(1923).jpg"}});

/* photos for r161 */
Object.assign(PICS,{"r161-chisels": {"ar": 1.2913, "credit": "Rosewoman · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Japanese_chisels.jpg"}});

/* photos for r162 */
Object.assign(PICS,{"r162-aisle": {"ar": 1.6121, "credit": "Wilfredo Rodríguez (Wilfredor) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aisle_in_L_Intermarche_supermarket_in_Quebec_City.jpg"}});

/* photos for r163 */
Object.assign(PICS,{"r163-iron": {"ar": 1.3333, "credit": "HelgeRieder · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:433GrossesElektrobuegeleisenGrossagH3a.jpg"}});

/* photos for r164 */
Object.assign(PICS,{"r164-pump": {"ar": 1.3155, "credit": "S.J. de Waard · CC BY 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Internal_gear_pump_(cut-away)_(01).JPG"}});

/* photos for r165 */
Object.assign(PICS,{"r165-strips": {"ar": 1.4004, "credit": "Photo by Tim McCabe, USDA Natural Resources Conservation Service. · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:NRCSIA99084_-_Iowa_(2869)(NRCS_Photo_Gallery).jpg"}});

/* photos for r166 */
Object.assign(PICS,{"r166-coaster": {"ar": 1.3333, "credit": "Jeremy Thompson · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mamba_cresting_lift_hill_(2015).jpg"}});

/* photos for r167 */
Object.assign(PICS,{"r167-platform": {"ar": 1.5054, "credit": "© Ra Boe / Wikipedia · CC BY-SA 3.0 de · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Hannover-Messe_2012_by-RaBoe_233.jpg"}});

/* photos for r168 */
Object.assign(PICS,{"r168-pot": {"ar": 0.8538, "credit": "Iainf · CC BY 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Potentiometer.jpg"}});

/* photos for r169 */
Object.assign(PICS,{"r169-head": {"ar": 1.3333, "credit": "Stahlkocher · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:DOHC-Zylinderkopf-Schnitt.jpg"}});

/* photos for r171 */
Object.assign(PICS,{"r171-college": {"ar": 2.397, "credit": "Joe mon bkk · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Khalsacollege_3.jpg"}});

/* photos for r172 */
Object.assign(PICS,{"r172-pixels": {"ar": 1.0019, "credit": "No machine-readable author provided. Lozère assumed (based on copyright claims). · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Color-LCD_Display_Macro-View.jpg"}});

/* photos for r173 */
Object.assign(PICS,{"r173-harbour": {"ar": 1.4832, "credit": "Allen, E E (Lt), Royal Navy official photographer · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Mulberry_artificial_harbour_at_Arromanches_in_Normandy,_June_1944._A24675.jpg"}, "r173-phoenix": {"ar": 1.0095, "credit": "No 5 Army Film & Photographic Unit, Harrison (Sgt) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:A_line_of_Phoenix_caisson_units,_part_of_the_%27Mulberry%27_artificial_harbour_at_Arromanches,_12_June_1944._B5726.jpg"}});

/* photos for r176 */
Object.assign(PICS,{"r176-commons": {"ar": 1.7778, "credit": "UK Parliament · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:House_of_Commons_Chamber_1.png"}});

/* photos for r178 */
Object.assign(PICS,{"r178-slab": {"ar": 1.3333, "credit": "Khaosaming · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Thai_House_Floor_Slab_Pour.JPG"}});

/* photos for r179 */
Object.assign(PICS,{"r179-knife": {"ar": 1.0997, "credit": "AYL · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Open_knife_switch.jpg"}});

/* photos for r180 */
Object.assign(PICS,{"r180-zamzama": {"ar": 1.0684, "credit": "See description · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Photograph_of_the_Zamzama_Gun,_Lahore,_Punjab,_India,_circa_late_19th_century.jpg"}});

/* photos for r177 */
Object.assign(PICS,{"r177-lipo": {"ar": 1.9466, "credit": "Achimd · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lithium_polymer_battery_(11.1_volts).jpg"}});

/* photos for r181 */
Object.assign(PICS,{"r181-led": {"ar": 1.5006, "credit": "oomlout · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:5mm_Red_LED.jpg"}});

/* photos for r182 */
Object.assign(PICS,{"r182-emt": {"ar": 0.5625, "credit": "Jcmorris2 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:EMT_conduit_after_bending_J._Morris_CC_BY-SA-3.0.jpg"}});

/* photos for r183 */
Object.assign(PICS,{"r183-zepp": {"ar": 1.3778, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ostfriesland_and_L31_in_1915.jpg"}});

/* photos for r184 */
Object.assign(PICS,{"r184-alex": {"ar": 0.7503, "credit": "Unknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Alexander_Mosaic_detail_of_Alexander_the_Great_(3x4_cropped).jpg"}});

/* photos for r186 */
Object.assign(PICS,{"r186-caps": {"ar": 1.5006, "credit": "Giovanna 27 · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electrolytic_capacitors_mounted_on_a_circuit_board.jpg"}});

/* photos for r187 */
Object.assign(PICS,{"r187-ramp": {"ar": 1.5006, "credit": "Bjankuloski06 · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Wheelchair_ramp,_Whitford_Community_Hall.jpg"}});

/* photos for r188 */
Object.assign(PICS,{"r188-torch": {"ar": 1.3333, "credit": "Erik Wannee · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:TIG-toorts.jpg"}});

/* photos for r190 */
Object.assign(PICS,{"r190-ups": {"ar": 1.3333, "credit": "MSDN.WhiteKnight · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:APC_Back-UPS_ES525.jpg"}});

/* photos for r192 */
Object.assign(PICS,{"r192-penrose": {"ar": 1.3333, "credit": "Pierre Marshall · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Penrose_tiling_at_Oxford_Mathematical_Institute.jpg"}});

/* photos for r193 */
Object.assign(PICS,{"r193-sat": {"ar": 1.4081, "credit": "U.S. Air Force · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA_(cropped).jpg"}});

/* photos for r194 */
Object.assign(PICS,{"r194-sobraon": {"ar": 1.7558, "credit": "Robert Burford · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:View_of_the_Battle_of_Sobraon_with_the_defeat_of_the_Sikh_army_of_the_Punjab.jpg"}});

/* photos for r195 */
Object.assign(PICS,{"r195-bee": {"ar": 1.3142, "credit": "Matthew T Rader · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Western_honey_bee_on_a_honeycomb.jpg"}});

/* photos for r196 */
Object.assign(PICS,{"r196-mauretania": {"ar": 1.4595, "credit": "New-York Tribune · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mauretania_with_dazzle_camouflage_bringing_troops_home_from_Europe.jpg"}, "r196-liberator": {"ar": 2.0513, "credit": "US Navy · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:SS_Liberator_(ID-3134)_in_dazzle_camouflage,_1918.jpg"}});

/* photos for r197 */
Object.assign(PICS,{"r197-tower": {"ar": 1.3061, "credit": "Ron Clausen · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:High_voltage_transmission_tower_and_lines._Auburn_WA.jpg"}});

/* photos for r198 */
Object.assign(PICS,{"r198-kindi": {"ar": 0.997, "credit": "unknown, uploader  en:User:Jidan · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Al-kindi_cryptographic.png"}});

/* photos for r199 */
Object.assign(PICS,{"r199-stacks": {"ar": 1.3333, "credit": "AgainErick · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_1.jpg"}});

/* photos for r200 */
Object.assign(PICS,{"r200-saund": {"ar": 0.7048, "credit": "Oil on canvas, Jon R. Friedman, 2007 Collection of the U.S. House of Representatives[1] · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Dalip_Singh_Saund.jpg"}});

/* photos for r202 */
Object.assign(PICS,{"r202-balls": {"ar": 1.4988, "credit": "Lance Cpl. Colton Brownlee · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Golf_Ball_Pile_During_Erik_Anders_Lang%27s_Visit.jpg"}, "r202-bus": {"ar": 1.7778, "credit": "Ben Schumin from Montgomery Village, Maryland, USA · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Right_side_of_Thomas_Built_MVP_ER_school_bus_(13182501015).jpg"}});

/* photos for r203 */
Object.assign(PICS,{"r203-test": {"ar": 1.5006, "credit": "MinhVN123 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Continuity_Test.jpg"}});

/* photos for r205 */
Object.assign(PICS,{"r205-genset": {"ar": 1.3333, "credit": "Gregsedits · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Caterpillar_(Olympian)_Generator_Set.jpg"}});

/* photos for r206 */
Object.assign(PICS,{"r206-spit": {"ar": 1.9512, "credit": "Tony Hisgett from Birmingham, UK · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Spitfire_MKLFIXe_MK356_2_(4706022709).jpg"}, "r206-pair": {"ar": 1.3333, "credit": "Pseudopanax at English Wikipedia · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Two_Supermarine_Spitfire_Mk_IXs_flying_side-by-side.jpg"}});

/* photos for r207 */
Object.assign(PICS,{"r207-screws": {"ar": 2.6695, "credit": "Tung1213 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Screws.png"}});

/* photos for r208 */
Object.assign(PICS,{"r208-esc": {"ar": 1.3333, "credit": "1sfoerster · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Esc2.jpg"}});

/* photos for r210 */
Object.assign(PICS,{"r210-ripples": {"ar": 1.5006, "credit": "Txllxt TxllxT · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Texel_-_Nature_reserve_De_Hors_-_Sand_ripples_-_Patterns_in_Nature_01.jpg"}, "r210-romanesco": {"ar": 1.5006, "credit": "Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Romanesco_--_2021_--_5768.jpg"}});

/* photos for r212 */
Object.assign(PICS,{"r212-parthenon": {"ar": 1.3333, "credit": "User:Mountain · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Parthenon_from_west.jpg"}, "r212-pnyx": {"ar": 1.3333, "credit": "Tomisti · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pnyx_Bema_1.jpg"}});

/* photos for r213 */
Object.assign(PICS,{"r213-lions": {"ar": 0.7499, "credit": "lisa bat · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lion_capital_of_Ashoka,_Sarnath.jpg"}, "r213-sanchi": {"ar": 1.5006, "credit": "Bernard Gagnon · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Stupa_1,_Sanchi_02.jpg"}, "r213-pillar": {"ar": 0.7424, "credit": "Photograph taken by Mark A. Wilson (Department of Geology, The College of Wooster). · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Iron_Pillar,_Delhi,_May_2008.jpg"}});

/* photos for r215 */
Object.assign(PICS,{"r215-drip": {"ar": 1.3333, "credit": "abhiriksh · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Drip_irrigation_work_in_a_farm_1.jpg"}, "r215-pivot": {"ar": 1.3333, "credit": "Workman · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_center_pivot_irrigation.jpg"}});

/* photos for r216 */
Object.assign(PICS,{"r216-rack": {"ar": 1.3389, "credit": "Stefan Funke from Frankfurt, Germany · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:DE-CIX_GERMANY_-_Switch_Rack_(6218137120).jpg"}});

/* photos for r217 */
Object.assign(PICS,{"r217-cut": {"ar": 1.3333, "credit": "Tommi Nummelin · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sectioned_Garrett_AiResearch_turbocharger.JPG"}});

/* photos for r218 */
Object.assign(PICS,{"r218-cradle": {"ar": 0.75, "credit": "Nysam1 at English Wikipedia · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Newton%27s_cradle_2.jpg"}});

/* photos for r220 */
Object.assign(PICS,{"r220-balance": {"ar": 1.0, "credit": "Chris Burks (Chetvorno) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pocket_Watch_Balance_Wheel.jpg"}});

/* photos for r222 */
Object.assign(PICS,{"r222-fed": {"ar": 1.4696, "credit": "Federalreserve · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Eccles_Building_(26088200676).jpg"}});

/* photos for r224 */
Object.assign(PICS,{"r224-joints": {"ar": 1.3333, "credit": "Tim Sheerman-Chase · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Examples_of_Wood_Joints.jpg"}});

/* photos for r225 */
Object.assign(PICS,{"r225-aisle": {"ar": 1.6121, "credit": "Wilfredo Rodríguez (Wilfredor) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Aisle_in_L_Intermarche_supermarket_in_Quebec_City.jpg"}});

/* photos for r223 */
Object.assign(PICS,{"r223-avogadro": {"ar": 0.8279, "credit": "The original uploader was Anton at German Wikipedia. · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Amadeo_Avogadro.png"}});

/* photos for r226 */
Object.assign(PICS,{"r226-can": {"ar": 0.9242, "credit": "No machine-readable author provided. Rainer Zenz assumed (based on copyright claims). · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Konservendose-1.jpg"}});

/* photos for r228 */
Object.assign(PICS,{"r228-rebar": {"ar": 1.3333, "credit": "Khaosaming · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Thai_House_Footing_Base_Rebar_Mesh.JPG"}});

/* photos for r229 */
Object.assign(PICS,{"r229-furnace": {"ar": 0.7499, "credit": "Wtshymanski · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Condensing_Forced_Air_Gas_Furnace.jpg"}});

/* photos for r231 */
Object.assign(PICS,{"r231-module": {"ar": 1.0, "credit": "Bautsch · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Miniatur-Kameramodul.P1045321.jpg"}});

/* photos for r232 */
Object.assign(PICS,{"r232-marcus": {"ar": 0.6507, "credit": "Jebulon · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Head_Marcus_Aurelius_archmus_Heraklion.jpg"}});

/* photos for r234 */
Object.assign(PICS,{"r234-injector": {"ar": 3.4877, "credit": "L.Kenzel · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Injektor_Schnitt.JPG"}});

/* photos for r236 */
Object.assign(PICS,{"r236-frame": {"ar": 1.4035, "credit": "Lucasbosch · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:XLabs_Shrike_V2_200_mm_quadcopter_frame_with_components.jpg"}});

/* photos for r237 */
Object.assign(PICS,{"r237-merlin": {"ar": 1.6688, "credit": "Nimbus227 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:SYAM_Rolls-Royce_Merlin_III.jpg"}});

/* photos for r239 */
Object.assign(PICS,{"r239-pylon": {"ar": 0.7499, "credit": "Luc.T · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Single-circuit_pylon_70_kV_Opwijk_BE_2016.jpg"}});

/* photos for r242 */
Object.assign(PICS,{"r242-mosque": {"ar": 1.5112, "credit": "Zapata1000 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Badshahi_mosque_of_Lahore,_Pakistan.jpg"}});

/* photos for r243 */
Object.assign(PICS,{"r243-rod": {"ar": 0.9136, "credit": "CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:HomeEarthRodAustralia1.jpg"}});

/* photos for r245 */
Object.assign(PICS,{"r245-haveli": {"ar": 1.5202, "credit": "Muh.Ashar · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Nau_Nihal_Singh_Haveli_2.JPG"}});

/* photos for r246 */
Object.assign(PICS,{"r246-cyl": {"ar": 1.5041, "credit": "Rstom03 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mill_style_cylinder,hydraulic_cylinders.JPG"}});

/* photos for r247 */
Object.assign(PICS,{"r247-term": {"ar": 1.3333, "credit": "MarkBuckawicki · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Battery_Terminal_Corrision.jpg"}});

/* photos for r249 */
Object.assign(PICS,{"r249-901": {"ar": 0.966, "credit": "Lambtron · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bose_901_on_stand.jpg"}});

/* photos for r250 */
Object.assign(PICS,{"r250-trans": {"ar": 1.3389, "credit": "Pxchanh · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Transistor_-_1.jpg"}});

/* photos for r251 */
Object.assign(PICS,{"r251-monitor": {"ar": 1.3445, "credit": "Albarubescens · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sphygmomanometer,_automatic_blood_pressure_monitor._Oscillometric_measurements,_millimeter_of_mercury_(mmHg)_unit.jpg"}});

/* photos for r252 */
Object.assign(PICS,{"r252-fern": {"ar": 1.1597, "credit": "U. S. Fish and Wildlife Service - Northeast Region · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Fern_Fiddlehead_(6802974757).jpg"}, "r252-model": {"ar": 1.0063, "credit": "Sebastian Hirnschall (planex2d.org) · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sunflower_seed_head_model,_1000_seeds_at_the_golden_angle.png"}});

/* photos for r253 */
Object.assign(PICS,{"r253-scope": {"ar": 1.2391, "credit": "Pittigrilli · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sine_wave_10_kHz_displayed_on_analog_oscilloscope.jpg"}});

/* photos for r254 */
Object.assign(PICS,{"r254-meridian": {"ar": 1.3333, "credit": "Christine Matthews · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Meridian_Line,_Greenwich_-_geograph.org.uk_-_2336396.jpg"}});

/* photos for r256 */
Object.assign(PICS,{"r256-wombat": {"ar": 1.5006, "credit": "Charles J. Sharp · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Common_wombat_(Vombatus_ursinus)_Maria_Island.jpg"}});

/* photos for r257 */
Object.assign(PICS,{"r257-diode": {"ar": 1.7778, "credit": "Zxelt · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Diode_1N4007.jpg"}});

/* photos for r258 */
Object.assign(PICS,{"r258-crew": {"ar": 1.25, "credit": "NASA · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Challenger_flight_51-l_crew.jpg"}, "r258-smoke": {"ar": 1.4359, "credit": "NASA; derived by Bcs78 at Hungarian Wikipedia · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:STS51L-10144_black_smoke.jpg"}});

/* photos for r259 */
Object.assign(PICS,{"r259-temple": {"ar": 1.522, "credit": "Dey.sandip · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Harmandir_Sahib,_Amritsar,_India.jpg"}, "r259-drawing": {"ar": 1.7778, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Drawing_of_the_Golden_Temple_at_Amritsar._Temple_in_a_large_lake_(sarovar)._Shrine_and_pilgrimage_site_for_Sikhs,_circa_1860.jpg"}});

/* photos for r260 */
Object.assign(PICS,{"r260-cutters": {"ar": 0.6138, "credit": "Progress and Poverty · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:End_Mills_and_Drill_Bit.jpg"}, "r260-mill": {"ar": 1.3333, "credit": "Photograph by Clem Rutter, Rochester, Kent. (www.clemrutter.net). · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Leeds_Industrial_Museum_machine_tools_vertical_milling_machine_7175.JPG"}});

/* photos for r264 */
Object.assign(PICS,{"r264-camshaft": {"ar": 1.5006, "credit": "HReuter · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:XK_engine_camshafts-2826.jpg"}});

/* photos for r265 */
Object.assign(PICS,{"r265-stadium": {"ar": 1.5006, "credit": "dronepicr · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ancient_Olympia_Stadium_in_Greece_(51224128585).jpg"}, "r265-athens": {"ar": 1.3333, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Athens_1896-Pan-Athenian_stadium.jpg"}});

/* photos for r263 */
Object.assign(PICS,{"r263-helix": {"ar": 1.3289, "credit": "National Human Genome Research Institute · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:DNA_Double_Helix_by_NHGRI.jpg"}});

/* photos for r261 */
Object.assign(PICS,{"r261-house": {"ar": 1.7778, "credit": "D. Gordon E. Robertson · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:L%27Anse_aux_Meadows,_entrance_to_long_house.jpg"}, "r261-sculpture": {"ar": 1.5023, "credit": "Gordon Leggett · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:2022-08-27_04_Silhouette_sculpture_of_Norsemen_above_L%27Anse_aux_Meadows,_NFL_CAN.jpg"}});

/* photos for r267 */
Object.assign(PICS,{"r267-dumbbells": {"ar": 1.3333, "credit": "Ser Amantio di Nicolao · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Colorful_dumbbells_of_various_sizes.jpg"}});

/* photos for r268 */
Object.assign(PICS,{"r268-caliper": {"ar": 3.0476, "credit": "Lucasbosch · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:TESA_CCMA-P_150_mm_0.02_mm_dial_caliper.jpg"}});

/* photos for r269 */
Object.assign(PICS,{"r269-legumes": {"ar": 0.7499, "credit": "HaJunkiyada · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Assorted_Legumes.jpg"}});

/* photos for r270 */
Object.assign(PICS,{"r270-rods": {"ar": 1.7778, "credit": "Novoklimov · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Driving_wheels_and_coupling_rods_of_kkStB_310.23_at_Eisenbahnmuseum_Strasshof_file_1.jpg"}});

/* photos for r271 */
Object.assign(PICS,{"r271-lockout": {"ar": 1.5041, "credit": "darkday from Brisbane, Australia · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Power_Lockout_(13421721974).jpg"}});

/* photos for r272 */
Object.assign(PICS,{"r272-orwell": {"ar": 0.7378, "credit": "Branch of the National Union of Journalists (BNUJ). · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:George_Orwell_press_photo.jpg"}});

/* photos for r273 */
Object.assign(PICS,{"r273-litmus": {"ar": 1.3389, "credit": "Meganbeckett27 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Blue_and_red_litmus_paper.JPG"}});

/* photos for r274 */
Object.assign(PICS,{"r274-gun": {"ar": 1.2202, "credit": "Maker: Unknown · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Australian18pdrFiringBullecourtMay1917.jpeg"}});

/* photos for r275 */
Object.assign(PICS,{"r275-bronze": {"ar": 1.072, "credit": "Unknown author (Scanned and edited by 雪野滾滾, the uploader.) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Fragment_of_dotaku_(a_bronze_bell)_handle_(Toukannonji_Temple).jpg"}, "r275-gears": {"ar": 1.0, "credit": "VladimirZhV · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Gears-th.JPG"}});

/* photos for r276 */
Object.assign(PICS,{"r276-sale": {"ar": 1.3943, "credit": "Steve  F · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Annual%5E_closing_down_sale_-_geograph.org.uk_-_1096071.jpg"}});

/* photos for r277 */
Object.assign(PICS,{"r277-grove": {"ar": 1.4595, "credit": "Intel Free Press · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Andy_Grove_in_His_Office.jpg"}});

/* photos for r278 */
Object.assign(PICS,{"r278-reel": {"ar": 1.203, "credit": "Tessa Bury · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cable_From_Pilot_Reel.jpg"}, "r278-rod": {"ar": 0.7499, "credit": "Tessa Bury · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Technician_with_Duct_Rod.jpg"}});

/* photos for r279 */
Object.assign(PICS,{"r279-hoist": {"ar": 1.3209, "credit": "Wtshymanski · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lockout_on_hoist_brake.JPG"}, "r279-station": {"ar": 1.5006, "credit": "Henrysz · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lockout_Station_at_National_Synchrotron_Light_Source_II.jpg"}});

/* photos for r280 */
Object.assign(PICS,{"r280-bose": {"ar": 0.7916, "credit": "w:Patrick Geddes · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:J._C._Bose_(1907).jpg"}, "r280-apparatus": {"ar": 1.6316, "credit": "Jagadish Chandra Bose · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Jagadish_Chandra_Bose_microwave_apparatus.png"}});

/* photos for r281 */
Object.assign(PICS,{"r281-valve": {"ar": 0.7485, "credit": "RomanM82 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pressure_relief_valve_DN25_on_cooling_water.jpg"}, "r281-section": {"ar": 0.6073, "credit": "Andy Dingley (scanner) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Deadweight_safety_valve_section_(Heat_Engines,_1913).jpg"}});

/* photos for r283 */
Object.assign(PICS,{"r283-painting": {"ar": 1.4286, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Painting_of_Guru_Nanak,_Mardana,_and_Bala.jpg"}, "r283-nankana": {"ar": 1.4988, "credit": "Shaguftakarim · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sarovar_at_Gurdwara_Nankana_Sahib_Janam_Asthan.jpg"}});

/* photos for r285 */
Object.assign(PICS,{"r285-plug": {"ar": 1.3629, "credit": " · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Spark_plug.jpg"}, "r285-engine": {"ar": 0.5624, "credit": "Renamed user 7955f0faa32aec0bb6a0e21d2d293348 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Engine_spark_plugs.jpg"}});

/* photos for r282 */
Object.assign(PICS,{"r282-bar": {"ar": 0.6141, "credit": "Frank Eugene Austin - image had initials 'F.E.A.' in lower left corner. · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Magnetic_field_of_horseshoe_magnet.png"}, "r282-wire": {"ar": 1.0, "credit": "Maciej J. Mrowinski · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Magnetic_field_around_wire.jpg"}});

/* photos for r286 */
Object.assign(PICS,{"r286-tx": {"ar": 0.7499, "credit": "SokilFPV · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:ImmersionRC_Ghost_transmitter.jpg"}});

/* photos for r287 */
Object.assign(PICS,{"r287-frame": {"ar": 1.5006, "credit": "Tdorante10 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:177th_St_73rd_Av_td_(2021-05-29)_01.jpg"}});

/* photos for r288 */
Object.assign(PICS,{"r288-plow": {"ar": 1.7778, "credit": "W.carter · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Plowing_paused_for_lunch.jpg"}, "r288-pto": {"ar": 1.4502, "credit": "Jesster79 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:TractorPTOshaftMay04.jpg"}});

/* photos for r289 */
Object.assign(PICS,{"r289-pex": {"ar": 1.2218, "credit": "Tomwsulcer · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:PEX_piping_in_basement_ceiling.jpg"}, "r289-cu": {"ar": 1.2819, "credit": "Tomwsulcer · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Tube_cutter_cutting_three_fourths_inch_copper_pipe.jpg"}});

/* photos for r290 */
Object.assign(PICS,{"r290-asic": {"ar": 1.0, "credit": "Steve Rainwater from Irving, US · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Antminer_ASIC_Miner.jpeg"}, "r290-rig": {"ar": 1.3333, "credit": "Jasper Reichardt · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mining-Rig.jpg"}});

/* photos for r291 */
Object.assign(PICS,{"r291-port": {"ar": 1.3333, "credit": "Didier Misson · CC BY-SA 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:La_Fonera_20_rear_ethernet_rj45_port.JPG"}});

/* photos for r293 */
Object.assign(PICS,{"r293-cut": {"ar": 0.4451, "credit": "U.S. Navy photo NH 91346 · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cutaway_drawing_of_a_proximity_fuze,_circa_in_the_1940s_(NH_91346).jpg"}, "r293-mk53": {"ar": 0.7057, "credit": "United States Navy · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:MK53_fuze.jpg"}});

/* photos for r295 */
Object.assign(PICS,{"r295-bal": {"ar": 1.5023, "credit": "Wellcome Collection · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Apothecary%27s_balance_with_steel_beam_and_brass_pans_in_woode_Wellcome_L0058880.jpg"}});

/* photos for r292 */
Object.assign(PICS,{"r292-meter": {"ar": 1.5006, "credit": "MinhVN123 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Continuity_Test.jpg"}, "r292-fuse": {"ar": 1.3333, "credit": "TheresNothingOutThere · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Blown_10A_250V_fuse.jpg"}});

/* photos for r294 */
Object.assign(PICS,{"r294-market": {"ar": 1.3333, "credit": "Syced · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Haggling_on_street_market_in_Hanoi,_July_2003.jpg"}});

/* photos for r296 */
Object.assign(PICS,{"r296-type": {"ar": 1.234, "credit": "James Arboghast (talk) · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sorts_on_composing_stick.jpg"}});

/* photos for r297 */
Object.assign(PICS,{"r297-delta": {"ar": 1.0, "credit": "none (Landsat) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Lena_River_Delta_-_Landsat_2000.jpg"}, "r297-trees": {"ar": 1.5006, "credit": "Wilfredo Rodríguez (Wilfredor) · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bare_crowns_of_a_stand_of_trees_in_Quebec_City.jpg"}});

/* photos for r299 */
Object.assign(PICS,{"r299-snow": {"ar": 1.751, "credit": "PeterEastern · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ecodan_outdoor_unit_in_the_snow.jpg"}});

/* photos for r300 */
Object.assign(PICS,{"r300-cells": {"ar": 1.1611, "credit": "Phrontis · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Li-Ion_batteries_for_mobile_phones.jpg"}, "r300-swollen": {"ar": 1.9248, "credit": "Mpt-matthew · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Expanded_lithium-ion_polymer_battery_from_an_Apple_iPhone_3GS.jpg"}});

/* photos for r298 */
Object.assign(PICS,{"r298-desk": {"ar": 1.5006, "credit": "www.Pixel.la Free Stock Photos · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Desk-laptop-notebook-pen_(23958719819).jpg"}});

/* photos for r301 */
Object.assign(PICS,{"r301-swell": {"ar": 1.1885, "credit": "Frank Wells / NOAA Weather in Focus Photo Contest 2015 · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ocean_swell_from_a_winter_storm_far_to_the_north_thunders_ashore_as_hazardous_surf_(con0004172745).jpg"}});

/* photos for r302 */
Object.assign(PICS,{"r302-in": {"ar": 1.3333, "credit": "Dylan Kereluk from White Rock, Canada · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bay_of_Fundy_-_Tide_In.jpg"}, "r302-out": {"ar": 1.3333, "credit": "Dylan Kereluk from White Rock, Canada · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bay_of_Fundy_-_Tide_Out.jpg"}});

/* photos for r303 */
Object.assign(PICS,{"r303-us": {"ar": 0.8265, "credit": "Constitutional Convention, United States · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Constitution_of_the_United_States_WDL2708.jpg"}});

/* photos for r304 */
Object.assign(PICS,{"r304-stall": {"ar": 1.3333, "credit": "David Wright · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Vegetable_Stall,_Brigg_Market_-_geograph.org.uk_-_1725905.jpg"}});

/* photos for r305 */
Object.assign(PICS,{"r305-eb": {"ar": 2.3803, "credit": "AnonymousUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:EB1911_Joinery_-_Fig._3.%E2%80%94Dovetails.jpg"}, "r305-done": {"ar": 1.3333, "credit": " · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Finished_dovetail.jpg"}});

/* photos for r306 */
Object.assign(PICS,{"r306-line": {"ar": 1.5006, "credit": "Marek Ślusarczyk (Tupungato) Photo portfolio · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:001_Car_factory_assembly_line_-_Opel_factory_in_Gliwice,_Poland.jpg"}});

/* photos for r307 */
Object.assign(PICS,{"r307-label": {"ar": 3.208, "credit": "Sokolikmawwer0 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ingredients_and_tartrazine_warning_on_confectionery_label.jpg"}});

/* photos for r308 */
Object.assign(PICS,{"r308-move": {"ar": 0.6667, "credit": "Guy Sie from Utrecht, Netherlands · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Stowa_Antea_ETA_2824_macro_(3389998183).jpg"}});

/* photos for r310 */
Object.assign(PICS,{"r310-appia": {"ar": 1.5041, "credit": "Livioandronico2013 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Appian_Way.jpg"}, "r310-map": {"ar": 0.9167, "credit": "Javierfv1212 · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Roman_conquest_of_Italy.PNG"}});

/* photos for r311 */
Object.assign(PICS,{"r311-bust": {"ar": 0.59, "credit": "Interstate295revisited at English Wikipedia · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Epicurus_bust2.jpg"}});

/* photos for r312 */
Object.assign(PICS,{"r312-hyp": {"ar": 1.9845, "credit": "RazerM · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sleep_Hypnogram.svg"}});

/* photos for r313 */
Object.assign(PICS,{"r313-stat": {"ar": 1.0931, "credit": "1-1111 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:1-1111_Automobile_Thermostat_20180929_1730.jpg"}});

/* photos for r314 */
Object.assign(PICS,{"r314-pack": {"ar": 1.3, "credit": "Giebel Group · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Hydraulic_power_pack_with_desiccant_breather.png"}});

/* photos for r316 */
Object.assign(PICS,{"r316-mask": {"ar": 0.6765, "credit": "Unknown authorUnknown author or not provided · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Chemical_Warfare_Service_-_Drills_-_Masks_-_National_Army_man_with_his_gas_mask_on_-_NARA_-_26424026.jpg"}});

/* photos for r319 */
Object.assign(PICS,{"r319-panel": {"ar": 0.7499, "credit": "Kevin Kiefuik · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Schneider_Electric_1-Phase_100-Amp_Residential_Breaker_Panel.JPG"}});

/* photos for r320 */
Object.assign(PICS,{"r320-pilot": {"ar": 0.6656, "credit": "Mr.Oizo FPV · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Fpv_Pilot.jpg"}});

/* photos for r321 */
Object.assign(PICS,{"r321-temple": {"ar": 1.522, "credit": "Dey.sandip · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Harmandir_Sahib,_Amritsar,_India.jpg"}});

/* photos for r323 */
Object.assign(PICS,{"r323-hall": {"ar": 1.5025, "credit": "Andrey Korzun · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sayano-Shushenskaya_HPS_-_generator_hall.jpg"}});

/* photos for r325 */
Object.assign(PICS,{"r325-bearing": {"ar": 1.6667, "credit": "Pearson Scott Foresman · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ball_Bearing_-_open_(PSF).png"}});

/* photos for r324 */
Object.assign(PICS,{"r324-tubes": {"ar": 0.7499, "credit": "Danny William Wilson · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:PH_Indicator_Collection.jpg"}});

/* photos for r326 */
Object.assign(PICS,{"r326-trial": {"ar": 1.1287, "credit": "Official film maker / IWM staff photographers · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bouncing_bomb_training_-_IWM_FLM_2343.jpg"}});

/* photos for r327 */
Object.assign(PICS,{"r327-ccmb": {"ar": 1.8768, "credit": "Laldharwaja · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:CCMB_Hyderabad_India.jpg"}});

/* photos for r328 */
Object.assign(PICS,{"r328-wheel": {"ar": 1.3749, "credit": "William Simpson · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Watercolour_painting_titled_%27Persian_wheel_near_Amritsar%27,_painted_in_1864%E2%80%9365_by_William_Simpson.jpg"}});

/* photos for r329 */
Object.assign(PICS,{"r329-racks": {"ar": 1.5006, "credit": "Hugovanmeijeren · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Cern_datacenter.jpg"}});

/* photos for r330 */
Object.assign(PICS,{"r330-torch": {"ar": 1.5006, "credit": "neffk (talk) · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Propane_torch_soldering_copper_pipe.jpg"}});

/* photos for r331 */
Object.assign(PICS,{"r331-talks": {"ar": 1.5006, "credit": "U.S. Department of State · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:U.S._Nuclear_Negotiations_With_Iran.jpg"}});

/* photos for r332 */
Object.assign(PICS,{"r332-kesgarh": {"ar": 1.3333, "credit": "Ms Sarah Welch · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:1_Sri_Kesgarh_Takhat_Anandpur_Sahib_Khalsa_birthplace_Punjab_India.jpg"}});

/* photos for r333 */
Object.assign(PICS,{"r333-panel": {"ar": 1.4971, "credit": "Shixart1985 · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electrical_panel_with_exposed_wiring_in_a_residential_setting.jpg"}});

/* photos for r334 */
Object.assign(PICS,{"r334-joint": {"ar": 1.5077, "credit": "Pearson Scott Foresman · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mortise_and_Tenon_(PSF).png"}});

/* photos for r335 */
Object.assign(PICS,{"r335-swaraj": {"ar": 1.2403, "credit": "Rupal Vaidya · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Swaraj_735_FE.jpg"}});

/* photos for r336 */
Object.assign(PICS,{"r336-bulb": {"ar": 1.4936, "credit": "Juliancolton · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Closeup_of_mini-light.JPG"}});

/* photos for r337 */
Object.assign(PICS,{"r337-tower": {"ar": 1.3333, "credit": "Rsparks3 · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Data_center_cooling_tower.jpg"}});

/* photos for r338 */
Object.assign(PICS,{"r338-prism": {"ar": 1.039, "credit": "Aligatorigiganti · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Dispersion_of_White_Light_Through_a_Prism.jpg"}});

/* photos for r339 */
Object.assign(PICS,{"r339-bean": {"ar": 1.4004, "credit": "B. Domangue · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Navy_Bean_Seed_to_Seedling_Germination.jpg"}});

/* photos for r340 */
Object.assign(PICS,{"r340-pylon": {"ar": 1.5366, "credit": "Jacek Rużyczka · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:H-shaped_transmission_tower_in_Groningen.JPG"}});

/* photos for r341 */
Object.assign(PICS,{"r341-interview": {"ar": 1.4988, "credit": "bpsusf · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Job_interview_0001.jpg"}});

/* photos for r342 */
Object.assign(PICS,{"r342-chain": {"ar": 1.4988, "credit": "W.carter · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Very_rusty_chain_in_rain_4.jpg"}});

/* photos for r345 */
Object.assign(PICS,{"r345-rack": {"ar": 1.5006, "credit": "NOIRLab/NSF/AURA/T. Slovinský · CC BY 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:NOIRLab_HQ_Server_Racks_(6V6A0395-CC).jpg"}});

/* photos for r343 */
Object.assign(PICS,{"r343-board": {"ar": 1.0147, "credit": "Unknownlfcg · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Afro-Naze32-6DOF-Flight-Controller-Board-For-QAV250-ZMR250-Quadcopter(1).jpg"}});

/* photos for r344 */
Object.assign(PICS,{"r344-snow": {"ar": 1.3333, "credit": "Alexey Kljatov · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Real_snowflake_macro_photo_2021-02-11_1.jpg"}});

/* photos for picture */
Object.assign(PICS,{"picture-harbour": {"ar": 1, "credit": "Roland zh · CC BY-SA 3.0 · cropped · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Rapperswil_-_Hafen_IMG_0963.JPG"}, "picture-mountain": {"ar": 1, "credit": "Vyacheslav Argenberg · CC BY 4.0 · cropped · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Zagedan_Lakes,_Mountain_cirque,_Caucasus_Mountains.jpg"}, "picture-bridge": {"ar": 1, "credit": "kallerna · CC BY-SA 4.0 · cropped · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Belcastel_4.jpg"}, "picture-city": {"ar": 1, "credit": "Chensiyuan · CC BY-SA 4.0 · cropped · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:1_aerial_yangshuo_panorama_2017.jpg"}, "picture-engine": {"ar": 1, "credit": "Petar Milošević · CC BY-SA 4.0 · cropped · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Steam_locomotive_gear_(J%C5%BD_06-018;_Slovenia).jpg"}});

/* photos for r347 */
Object.assign(PICS,{"r347-oil": {"ar": 1.3333, "credit": "Santeri Viinamäki · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pouring_engine_oil_to_motor.jpg"}});

/* photos for r348 */
Object.assign(PICS,{"r348-acc": {"ar": 0.5027, "credit": "Andy king50 · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Hydraulic_accumulator_11_2012.JPG"}});

/* photos for r349 */
Object.assign(PICS,{"r349-wallet": {"ar": 0.7499, "credit": "FlippyFlink · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Trezor_Safe_7.jpg"}});

/* photos for r350 */
Object.assign(PICS,{"r350-map": {"ar": 1.4154, "credit": "William Robert Shepherd · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Central_Asian_trade_routes.jpg"}});

/* photos for r351 */
Object.assign(PICS,{"r351-pole": {"ar": 1.5041, "credit": "Bidgee · CC BY 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Pole_mounted_Transformer.jpg"}});

/* photos for r353 */
Object.assign(PICS,{"r353-jamrud": {"ar": 1.7827, "credit": "Habib Ullah Afridi · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Jamrud_Fort_01.jpg"}});

/* photos for r355 */
Object.assign(PICS,{"r355-coil": {"ar": 1.0518, "credit": "Athol Mullen · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:OxyCutCoilSpring.JPG"}});

/* photos for r352 */
Object.assign(PICS,{"r352-parl": {"ar": 1.5459, "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Parliament_Buildings_Ottawa_(NBY_443541).jpg"}});

/* photos for r356 */
Object.assign(PICS,{"r356-therm": {"ar": 1.1073, "credit": "Rainer Z ... · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bratenthermometer-1.jpg"}});

/* photos for r357 */
Object.assign(PICS,{"r357-reefer": {"ar": 1.3375, "credit": "TrainLearnGrow · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Reefer_on_container_chassis.jpg"}});

/* photos for r358 */
Object.assign(PICS,{"r358-coil": {"ar": 1.3333, "credit": "Shorenster · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bobina_Bimet%C3%A1lica_termostato.jpg"}});

/* photos for r359 */
Object.assign(PICS,{"r359-fork": {"ar": 0.4426, "credit": "Alain Le Rille · CC BY-SA 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:QuartzDiapason.JPG"}});

/* photos for r360 */
Object.assign(PICS,{"r360-sherman": {"ar": 1.1679, "credit": "Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:M4_Sherman_tank_at_the_Imperial_War_Museum.jpg"}});

/* photos for r361 */
Object.assign(PICS,{"r361-lot": {"ar": 1.5006, "credit": "Tyler A. McNeil · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Used_car_lot_in_Lansingburgh,_New_York.jpg"}});

/* photos for r362 */
Object.assign(PICS,{"r362-eind": {"ar": 1.4988, "credit": "Ronnie Macdonald from Chelmsford, United Kingdom · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Fokker_E.III_%22Eindecker%22_(42432210991).jpg"}});

/* photos for r363 */
Object.assign(PICS,{"r363-desc": {"ar": 0.817, "credit": "After Frans Hals · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg"}});

/* photos for r364 */
Object.assign(PICS,{"r364-relay": {"ar": 1.5006, "credit": "Vivan755 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ru-aviarelay-TKE5.jpg"}});

/* photos for r365 */
Object.assign(PICS,{"r365-dryice": {"ar": 1.7877, "credit": "Christopher from Salem, OR, USA · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Dry_Ice_Sublimation_1.jpg"}});

/* photos for r366 */
Object.assign(PICS,{"r366-ship": {"ar": 1.3333, "credit": "Virginia Port Authority · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:VPA_Ship.jpg"}});

/* photos for r367 */
Object.assign(PICS,{"r367-outlet": {"ar": 0.7488, "credit": "JAK83; transferred to the Wikimedia Commons by BPK. · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:NEMA_5-15_Outlet_120V-15A.jpg"}});

/* photos for r368 */
Object.assign(PICS,{"r368-moon": {"ar": 1.0526, "credit": "Gregory H. Revera · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg"}});

/* photos for r369 */
Object.assign(PICS,{"r369-frame": {"ar": 1.9835, "credit": "Jaksmata · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Wood-framed_house.jpg"}});

/* photos for r370 */
Object.assign(PICS,{"r370-byrne": {"ar": 1.4747, "credit": "Dr Mirko Junge · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Byrne_1847_Pythagoras_Querformat.jpg"}});

/* photos for r371 */
Object.assign(PICS,{"r371-phone": {"ar": 0.7499, "credit": "Gannu03 · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:OnePlus_Nord_smartphone_displaying_Android_home_screen.jpg"}});

/* photos for r372 */
Object.assign(PICS,{"r372-square": {"ar": 0.774, "credit": "Thomas de Leu · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Vigenere.jpg"}});

/* photos for r373 */
Object.assign(PICS,{"r373-clock": {"ar": 0.6945, "credit": "National Institute of Standards and Technology - Physics Laboratory: Time and Frequency Division · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Nist-f1.jpg"}});

/* photos for r374 */
Object.assign(PICS,{"r374-switch": {"ar": 1.0997, "credit": "AYL · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Open_knife_switch.jpg"}});

/* photos for r375 */
Object.assign(PICS,{"r375-wrench": {"ar": 2.0063, "credit": "No machine-readable author provided. Heron2 assumed (based on copyright claims). · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Click-torque-wrench.jpg"}});

/* photos for r377 */
Object.assign(PICS,{"r377-uno": {"ar": 1.0, "credit": "SparkFun Electronics from Boulder, USA · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg"}});

/* photos for r378 */
Object.assign(PICS,{"r378-quad": {"ar": 1.5006, "credit": "Josh Sorenson · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Quadcopter_camera_drone_in_flight.jpg"}});

/* photos for r379 */
Object.assign(PICS,{"r379-assembly": {"ar": 0.7499, "credit": "Purkhu of Kangra · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:%27Assembly_of_Sikhs_and_Sansar_Chand_of_Kangra%27,_attributed_to_Purkhu_of_Kangra,_ca.1780.jpg"}});

/* photos for r380 */
Object.assign(PICS,{"r380-banana": {"ar": 1.5059, "credit": "Wilfredo Rodríguez (Wilfredor) · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bunch_of_bananas_on_sale.jpg"}});

/* photos for r376 */
Object.assign(PICS,{"r376-exam": {"ar": 1.5006, "credit": "dcJohn from Live in DC, Work in Baltimore · CC BY 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Final_exam_-_Flickr_-_dcJohn.jpg"}});

/* photos for r381 */
Object.assign(PICS,{"r381-array": {"ar": 1.1594, "credit": "Redline · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:HP_EVA4400-1.jpg"}});

/* photos for r383 */
Object.assign(PICS,{"r383-myo": {"ar": 0.9881, "credit": "→AzaToth · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Myoglobin.png"}});

/* photos for r384 */
Object.assign(PICS,{"r384-u35": {"ar": 1.5842, "credit": "German official photographer · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_German_U-boat_U-35_cruising_in_the_Mediterranean,_April_1917.jpg"}, "r384-convoy": {"ar": 1.513, "credit": "Norman Wilkinson · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:A_Convoy_of_Dazzled_Ships_in_the_Channel_Art.IWMART4030.jpg"}});

/* photos for r385 */
Object.assign(PICS,{"r385-flag": {"ar": 1.398, "credit": "Darz Mol · CC BY-SA 2.5 es · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Assistant_referee_15abr2007.jpg"}});

/* photos for r382 */
Object.assign(PICS,{"r382-sand": {"ar": 1.3333, "credit": "M J Richardson · CC BY-SA 2.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ripples_in_the_sand_(detail)_-_geograph.org.uk_-_4491180.jpg"}, "r382-water": {"ar": 1.4545, "credit": "Roger McLassus · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:2006-01-14_Surface_waves.jpg"}});

/* photos for r386 */
Object.assign(PICS,{"r386-lock": {"ar": 1.3333, "credit": "Davepark · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Container_Twistlock_Maersk.jpg"}});

/* photos for r387 */
Object.assign(PICS,{"r387-weld": {"ar": 1.5006, "credit": "Weldscientist · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Shielded_Metal_Arc_Welding.jpg"}});

/* photos for r389 */
Object.assign(PICS,{"r389-meter": {"ar": 0.4347, "credit": "Jin Zan · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Sound_level_meter,_DVM85.jpg"}});

/* photos for r390 */
Object.assign(PICS,{"r390-artery": {"ar": 1.2769, "credit": "National Heart Lung and Blood Insitute (NIH) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Atherosclerosis_2011.jpg"}});

/* photos for r388 */
Object.assign(PICS,{"r388-foam": {"ar": 0.763, "credit": "André Karwath aka Aka · CC BY-SA 2.5 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Foam_-_big.jpg"}});

/* photos for r391 */
Object.assign(PICS,{"r391-produce": {"ar": 1.4988, "credit": "USDAgov · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Fruits_and_Vegetables_(20170526-AMS-LSC-0002).jpg"}});

/* photos for r392 */
Object.assign(PICS,{"r392-mnist": {"ar": 2.0154, "credit": "Suvanjanprasai · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:MNIST_dataset_example.png"}});

/* photos for r393 */
Object.assign(PICS,{"r393-fern": {"ar": 1.5006, "credit": "SusquehannaMan · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Close_up_of_fern_foliage,_in_Perry_County_PA.jpg"}});

/* photos for r394 */
Object.assign(PICS,{"r394-weld": {"ar": 1.2661, "credit": "Roger Smith, photographer · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electric_welders_at_work_on_the_Liberty_ship_USS_Frederick_Douglass_(1943).jpg"}, "r394-launch": {"ar": 0.8073, "credit": "U.S. Office of War Information · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Liberty_ship_construction_11_prepared_for_launch.jpg"}});

/* photos for r395 */
Object.assign(PICS,{"r395-caps": {"ar": 1.7181, "credit": "Elcap · CC0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Electrolytic_capacitors-P1090328.JPG"}});

/* photos for r399 */
Object.assign(PICS,{"r399-sun": {"ar": 1.0475, "credit": "NASA/SDO (AIA) · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg"}});

/* photos for r398 */
Object.assign(PICS,{"r398-jugaad": {"ar": 1.3333, "credit": "Etan Doronne · CC BY-SA 3.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Market_porter_pedals_jugaad_goods_carrier_tricycle_in_Thoothukudi,_Tamil_Nadu,_India.jpg"}});

/* photos for -h */
Object.assign(PICS,{});

/* photos for r638 */
Object.assign(PICS,{"r638-flamer": {"ar": 1.7223, "credit": "Bundesarchiv · CC BY-SA 3.0 de · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_104-0669,_%C3%9Cbung_deutscher_Soldaten_mit_Flammenwerfer.jpg"}});

/* photos for r640 */
Object.assign(PICS,{"r640-hais": {"ar": 1.3333, "credit": "Gaius Cornelius · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:PLUTO_pipeline_section_-_HAIS.jpg"}});

/* photos for r646 */
Object.assign(PICS,{"r646-allard": {"ar": 1.5077, "credit": "Unknown artist · Public domain · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Painting_of_General_Jean-Fran%C3%A7ois_Allard_and_family_in_Lahore,_1836.jpg"}});

/* photos for r647 */
Object.assign(PICS,{"r647-bhangra": {"ar": 1.7021, "credit": "Jaipuneetsingh · CC BY-SA 4.0 · Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Bhangra-dance.jpg"}});
