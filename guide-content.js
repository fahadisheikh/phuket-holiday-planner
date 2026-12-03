// Editorial content; stable IDs are preserved. Sources and image credits are shown in the UI.
(function(){
const descriptions={"sheet-2":"A relaxed airport-area café stop for smoothie bowls or a drink before a flight. Allow time for airport check-in and confirm the café is open.","sheet-3":"Stretch your legs on the long, quiet northern coastline. Near the airport, aircraft can sometimes be seen approaching over the sand; stay outside restricted areas and follow beach safety signs.","sheet-4":"Spend time observing rescued elephants in a setting that prioritises their welfare. Choose an observation-led sanctuary that avoids riding, forced bathing and shows; ask how the animals are cared for before booking.","sheet-6":"A broad sweep of sand with space for beach walks, sunbathing and sunset views. Cafés and restaurants are nearby; only swim when conditions and lifeguard flags permit.","sheet-7":"Look across the curves of Kata Noi, Kata and Karon from the hills above the west coast. A quick scenic stop works especially well with a southern beach day.","sheet-8":"Take a break from the beach in a café around Karon, with a cold drink or dessert. Confirm the specific venue, access and current menu before setting off.","sheet-9":"An unusual dining experience in an elevated seating platform. Check the operator’s current schedule, weather cancellation policy, height restrictions and safety requirements.","sheet-10":"Unwind with a traditional Thai massage, oil massage or other spa treatment. Choose a reputable venue, ask about pressure and agree on the treatment and price beforehand.","sheet-11":"Explore a small rocky cove on the southern coast, with snorkelling opportunities in calm water. Access can be uneven; bring suitable footwear and avoid rough seas.","sheet-12":"An evening performance combining theatrical sets, costumes and stories from Thai culture. Compare show-only and dinner packages and confirm the performance schedule.","sheet-13":"Browse a youthful night market with street-food stalls, casual clothing, accessories and colourful displays. Come hungry and leave time to wander; verify its opening days.","sheet-14":"Climb to a viewpoint above Cape Panwa for sweeping views across the eastern bays. Best in clear weather; pair it with a visit to the peninsula.","sheet-15":"Enjoy a drink overlooking the hills and sea around Patong. Check the café’s opening hours and access, and allow for the winding approach.","sheet-16":"Look for an evening beach performance as Patong comes alive after sunset. Shows are not guaranteed; observe from a safe distance and check with the venue.","sheet-17":"Escape the heat or rain at Patong’s large shopping and dining complex. Browse shops, pick up essentials or take a leisurely meal indoors.","sheet-18":"Cruise through Phang Nga Bay past tall limestone formations and mangroves. Many excursions include the famous rock at James Bond Island, canoeing and a village or lunch stop; compare the actual inclusions.","sheet-19":"Explore the spectacular Phi Phi archipelago on a boat excursion. Depending on the route, see Maya Bay, Pileh Lagoon, coral-rich snorkelling sites and Phi Phi Don. Access and swimming restrictions can change.","sheet-20":"On Sundays, historic Thalang Road turns into a lively walking market of food, crafts and local performances. Explore the colourful shophouses in daylight before the evening crowd arrives.","sheet-21":"Head uphill for an elevated view of Phuket Town and its surrounding greenery. A pleasant photo stop after exploring the old streets; watch for wildlife and do not feed it.","sheet-22":"A possible halal café stop during a Phuket Town visit. Confirm current halal certification or ingredients directly with the venue and check opening hours.","sheet-23":"Explore a sprawling weekend market for inexpensive clothing, gifts and local snacks. Take your time through the lanes, compare prices and bring small cash denominations.","sheet-24":"Make a day of water slides, wave pools and splash areas at this large waterpark. Choose rides for your group’s comfort, check height restrictions and confirm ticket inclusions.","sheet-26":"A southern-coast café idea for a slower morning or an afternoon drink. Verify its current location, menu and opening hours before visiting.","sheet-27":"Watch the Andaman Sea change colour from a dramatic headland at Phuket’s southern tip. Arrive ahead of sunset, wear sensible shoes and allow time for traffic on the return.","sheet-28":"Explore the market beside Karon’s temple grounds for snacks, casual clothes and small souvenirs. Visit on a market evening and dress respectfully if entering the temple.","sheet-29":"A convenient evening stop in Kata for street food, drinks and souvenir browsing. Compare stalls, check ingredients and confirm the current schedule.","sheet-30":"Discover marine life in an indoor aquarium at Central Phuket. A useful rainy-day outing with displays and underwater viewing areas; check feeding times and ticket options.","sheet-31":"Give tired feet a break after a day of walking. Look for a clean, reputable massage shop, confirm the treatment duration and ask for comfortable pressure.","sheet-34":"A shorter boat excursion to the Khai islands, often involving beach time and snorkelling. Compare morning and afternoon options and check marine conditions and safety equipment.","sheet-35":"Try a calm-water snorkel around Ao Sane’s rocky shoreline. Stay within your swimming ability, avoid standing on coral and stop if waves or currents increase.","rest":"Keep a flexible block for pool time, reading or a nap. A deliberately quiet day helps balance early boat departures and busy evenings.","thai-hua":"Explore Phuket’s Chinese heritage and the island’s trading history inside a historic school building. A good indoor companion to an Old Town walk; confirm museum hours.","central-mall":"Explore the Central Phuket shopping complex for shops, food courts, cafés and indoor entertainment. It is a comfortable choice for a rainy afternoon.","trickeye":"Pose for playful optical-illusion and augmented-reality photographs. Check the current venue, app requirements and ticket options before visiting.","patong-ent":"Use Jungceylon as an easy indoor family break with food and shopping. Check which entertainment options are operating on your dates.","spa-rest":"Slow down with a gentle spa treatment and an unhurried dinner. Reserve only if you prefer a particular treatment or venue.","halal-dinner":"Explore Phuket’s halal-friendly dining scene, from local Muslim-run restaurants to international dishes. Verify halal status with each venue rather than assuming from the menu.","panwa-aquarium":"Visit the aquarium on the Cape Panwa peninsula to see local marine life and learn about the sea. It is separate from Aquaria at Central Phuket; check current opening hours.","carnival":"An evening entertainment complex with elaborate lights, themed attractions and a parade-style performance. Check show times, photography rules, ticket inclusions and transport.","oldtown-stroll":"Wander past colourful Sino-Portuguese buildings, murals, cafés and independent shops. Take breaks for local sweets and explore side streets rather than rushing through.","p-kata":"A scenic west-coast beach with a lively village nearby. Enjoy the sand and cafes, and check seasonal surf, current conditions and swimming flags before entering the sea.","p-kata-noi":"A smaller bay south of Kata, framed by hills and clear water on calm days. Bring beach essentials and check access and sea conditions.","p-nai-harn":"A lovely southern bay backed by green hills, popular for a relaxed beach afternoon. Combine with nearby viewpoints and only swim where flags allow.","p-kamala":"A broad beach north of Patong with a quieter village feel in many areas. Enjoy a walk, a meal near the sea or a sunset stop.","p-wat-chalong":"Explore Phuket’s well-known Buddhist temple complex, with richly decorated buildings and a peaceful atmosphere. Cover shoulders and knees, remove shoes where required and respect worshippers.","p-thalang":"Discover Old Town’s historic streets, architecture, murals and small shops. Visit on Sunday for the walking market or come on another day for a gentler stroll.","p-malin":"A casual Patong market for evening snacks, clothes and souvenirs. Check stall ingredients, compare prices and allow time to browse.","p-sunday":"Browse a smaller Phuket Town market with food and creative stalls. Check the market’s current operating nights before planning around it.","p-naka":"Stroll along Rawai’s waterfront and explore seafood dining options. It is more of a working waterfront than a classic swimming beach; agree on seafood preparation and prices.","p-massage":"Book a convenient massage close to your accommodation to finish a busy day. Compare treatment styles, prices and hygiene before choosing.","p-boatavenue":"Browse shops, cafés and restaurants around Boat Avenue in the Bang Tao area. A flexible meal or shopping stop; check individual business hours.","p-freedom":"Discover a tucked-away sandy cove near Patong. Access may involve a steep walk or boat depending on conditions; confirm the route, fees and swimming safety.","p-7eleven":"Make a convenience-store stop part of the adventure: try a local drink, warm toastie or unusual snack. Browse the dedicated 7-Eleven guide for ideas and check ingredients.","p-phangnga":"Paddle or take a guided canoe through limestone sea caves and sheltered lagoons in Phang Nga Bay. Routes depend on tide, conditions and the operator; confirm what is included."};
const photos={"sheet-18":[["Ko Tapu (James Bond) Island in Phang Nga Bay, Thailand.jpg","Vyacheslav Argenberg","CC BY 4.0","James Bond Island"],["Phangnga Bay James Bond.jpg","WolfgangHolzem1965","CC BY-SA 4.0","Limestone scenery"],["Phang Nga Bay.jpg","Pear Blossom","CC BY-SA 3.0","Phang Nga Bay"]],"sheet-19":[["Maya Bay, Koh Phi Phi, Krabi, Thailand.jpg","Vyacheslav Argenberg","CC BY 4.0","Maya Bay"],["Pileh Lagoon.jpg","Christophe95","CC BY-SA 4.0","Pileh Lagoon"]],"sheet-27":[["Promthep Cape Phuket.jpg","Christophe95","CC BY-SA 4.0","Cape viewpoint"],["Phuket Promthep Cape.jpg","Ahoerstemeier","CC BY-SA 3.0","Coastline"]],"p-nai-harn":[["Phuket Nai Harn Beach.jpg","Ahoerstemeier","CC BY-SA 3.0","Nai Harn Beach"]],"p-wat-chalong":[["Wat Chalong (Phuket).jpg","Christophe95","CC BY-SA 4.0","Temple architecture"]],"p-kata":[["Phuket - Kata Beach 001.jpg","ADwarf","Public domain","Kata-area beach reference"]],"p-7eleven":[["7-Eleven, Bangkok, Thailand.jpg","OmiAsad","CC BY 3.0","Thai 7-Eleven reference (Bangkok)"]],"oldtown-stroll":[["Thalang Road in Old Phuket Town.jpg","Christophe95","CC BY-SA 4.0","Historic shophouses"],["Thalang Road 1.jpg","Slleong","CC0 1.0","Thalang Road streetscape"],["Phuket Town Thailand-Houses-in-Thalang-Road-05.jpg","CEphoto, Uwe Aranas","CC BY-SA 4.0","Old Town buildings"]],"p-thalang":[["Thalang Road in Old Phuket Town.jpg","Christophe95","CC BY-SA 4.0","Historic shophouses"],["Thalang Road 1.jpg","Slleong","CC0 1.0","Thalang Road streetscape"],["Phuket Town Thailand-Houses-in-Thalang-Road-05.jpg","CEphoto, Uwe Aranas","CC BY-SA 4.0","Old Town buildings"]],"sheet-20":[["Thalang Road in Old Phuket Town.jpg","Christophe95","CC BY-SA 4.0","Historic shophouses"],["Thalang Road 1.jpg","Slleong","CC0 1.0","Thalang Road streetscape"],["Phuket Town Thailand-Houses-in-Thalang-Road-05.jpg","CEphoto, Uwe Aranas","CC BY-SA 4.0","Old Town buildings"]],"p-phangnga":[["Phangnga Bay James Bond.jpg","WolfgangHolzem1965","CC BY-SA 4.0","Limestone scenery"],["Phang Nga Bay.jpg","Pear Blossom","CC BY-SA 3.0","Phang Nga Bay"]]};
const guides={"sheet-19":{"duration":"7–9 hours (typical)","highlights":["Limestone bays and island scenery","Maya Bay viewpoint or beach access if open","Lagoon and snorkelling stops"],"steps":["Marina departure","Maya Bay / Pileh Lagoon (subject to rules)","Snorkelling and island lunch","Return to Phuket"],"tip":"Check park fees, pickup, lunch, life jackets and sea conditions. Never assume swimming is permitted at Maya Bay.","sources":[["Example operator itinerary","https://www.haqqitours.com/en/thailand/phuket/tours/phi-phi-maya-bay-and-khai-island-day-tour-with-lunch-phuket/"],["Tour comparison","https://www.thethailandguides.com/things-to-do/phi-phi-james-bond-island-tours/"]]},"sheet-18":{"duration":"Full day","highlights":["Limestone sea stacks","Canoe through sheltered areas","Village or lunch stop on some tours"],"steps":["Travel to the departure pier","James Bond Island sightseeing","Canoeing and optional village visit","Return to your hotel"],"tip":"Compare boat type, national park fees, tide-dependent canoeing and hotel transfers.","sources":[["Tour comparison","https://www.thethailandguides.com/things-to-do/phi-phi-james-bond-island-tours/"]]},"sheet-34":{"duration":"Half day (typical)","steps":["Pier check-in","Beach and snorkelling stops","Return to Phuket"],"tip":"Verify which islands are included and whether pickup is provided.","sources":[["Example tour (non-affiliate)","https://www.viator.com/tours/Phuket/Khai-Island-Half-Day-Tour-From-Phuket/d349-110534P187"]]},"p-phangnga":{"duration":"Half or full day","highlights":["Sea caves","Sheltered lagoons","Limestone scenery"],"tip":"Choose a reputable guide and verify tide and weather restrictions.","sources":[["Tour comparison","https://www.thethailandguides.com/things-to-do/phi-phi-james-bond-island-tours/"]]},"sheet-4":{"highlights":["Observation-led encounters","Learn about rescue and care"],"tip":"Avoid riding, performances, forced bathing and direct contact that restricts elephant choice."},"sheet-20":{"duration":"1–3 hours","highlights":["Street snacks","Heritage streets","Crafts and gifts"],"tip":"Arrive before dusk; Sunday only, subject to change.","sources":[["Tourism Authority suggested route","https://www.tourismthailand.org/Trip-Planner/Suggestion-Detail/recommended-route-for-one-day-3"]]},"sheet-27":{"duration":"45–90 minutes","highlights":["Headland views","Sunset photographs"],"tip":"Get there before sunset and avoid slippery or exposed paths.","sources":[["Tourism Authority of Thailand","https://www.tourismthailand.org/Destinations/Provinces/Phuket/350"]]}};
const sources={"tourism":"https://www.tourismthailand.org/Destinations/Provinces/Phuket/350","route":"https://www.tourismthailand.org/Trip-Planner/Suggestion-Detail/recommended-route-for-one-day-3","islands":"https://www.thethailandguides.com/things-to-do/phi-phi-james-bond-island-tours/","phi":"https://www.haqqitours.com/en/thailand/phuket/tours/phi-phi-maya-bay-and-khai-island-day-tour-with-lunch-phuket/","khai":"https://www.viator.com/tours/Phuket/Khai-Island-Half-Day-Tour-From-Phuket/d349-110534P187","seven":"https://www.nationthailand.com/blogs/life/food/40067769","seven2":"https://gotravelphuket.com/travel-guides/thailand-travel-tips/7-eleven-thailand-guide/","seven3":"https://thai-awesome.com/en/7-11/7-11-food-snacks"};
const sevenOld=new Set(["shop-2","shop-3","shop-15","shop-19","shop-20"]);
const sevenSource=[["Thailand convenience-store guide",sources.seven2],["Viral 7-Eleven culture",sources.seven],["Snack ideas",sources.seven3]];
const existing=window.PHUKET_CATALOG;
for(const a of existing){
 if(descriptions[a.id])a.description=descriptions[a.id];
 if(a.kind==="buy"){a.kind=sevenOld.has(a.id)?"seven":a.category==="Souvenirs"?"souvenir":"essential";}
 if(a.id==="sheet-4")a.category="Wildlife";
 if(["sheet-2","sheet-8","sheet-22","sheet-26","sheet-15"].includes(a.id))a.category="Food & cafés";
 if(a.id==="sheet-9")a.weather="sunny";
 if(a.id==="sheet-34")a.pace="half";
 if(a.id==="sheet-35")a.weather="sunny";
 if(a.id==="shop-31")a.description="Look for lightweight long-sleeved sun-protective clothing in malls or markets. Compare UPF ratings, fabric and fit.";
 if(a.id==="rest")a.weather="any";
 if(a.id==="shop-2"){a.title="DIY ice cup drinks";a.category="Drinks";a.description="Make your own iced drink with a cup of ice and a bottled drink or mixer. Try a flavour you enjoy; watch for added sugar.";}
 if(a.id==="shop-3"){a.category="Drinks";a.description="Look for chilled chocolate milk or a shake at a branch with a café counter. Products vary by store; check dairy ingredients.";}
 if(a.id==="shop-15"){a.title="Thai herbal inhaler (Yadom)";a.category="Local finds";a.description="A small aromatic inhaler commonly seen in Thailand. Check the seal and ingredients, and follow product directions.";}
 if(a.id==="shop-19"){a.title="Electrolyte drinks";a.category="Drinks";a.description="Try a chilled sports drink after a hot day. Compare sugar and ingredients; this is not a substitute for medical oral rehydration solution.";}
 if(a.id==="shop-20"){a.category="Local finds";a.description="Look for cooling body powder in the personal-care aisle. Follow the label, avoid inhaling powder and use only as directed.";}
 if(a.kind==="seven")a.guide={tip:"Availability and packaging vary. Check the current ingredient list, halal certification if needed, and allergens.",sources:sevenSource};
 if(a.kind==="do")a.guide={sources:[["Tourism Authority of Thailand",sources.tourism]],...(guides[a.id]||{})};
 if(photos[a.id])a.gallery=photos[a.id];
 if(a.photo && !/^(CC BY(?:-SA)? [234]\.0|CC0 1\.0|Public domain)$/.test(a.photo[2]))delete a.photo;
}
for(const [id,title,category,description] of [["711-toastie","Toasted sandwiches","Hot snacks","Pick a refrigerated sandwich and ask staff to toast it. Fillings vary; pork is common, so inspect the ingredients and heating arrangements."],["711-onigiri","Onigiri rice triangles","Hot snacks","Try a chilled rice triangle with seaweed and a savoury filling. Follow the packaging opening instructions and check the filling."],["711-bun","Steamed buns","Hot snacks","Look for soft buns with sweet or savoury centres. Ask which filling is inside; ingredients and availability vary."],["711-cheese-bun","Cream cheese buns","Sweet snacks","Look in the chilled bakery section for soft buns with creamy fillings. Enjoy chilled and check the ingredient label."],["711-mochi","Mochi or mochi pies","Sweet snacks","Try a chewy rice-based dessert or a filled mochi-style pastry. Flavours vary by branch; check allergens."],["711-pandan","Pandan cakes","Sweet snacks","Look for green pandan-flavoured cakes and soft bakery treats. The colour and aroma make them a fun local discovery."],["711-seaweed","Crispy seaweed","Savoury snacks","Try a crunchy sheet or roll of seasoned seaweed; compare original, spicy and other flavours."],["711-chips","Thai-flavour crisps","Savoury snacks","Look for local flavours such as seaweed or seafood-inspired seasonings. Check ingredients and spice level."],["711-squid","Squid snacks","Savoury snacks","Try a seafood snack if you enjoy strong sweet, salty or spicy flavours. Check allergens and ingredients."],["711-thaitea","Thai milk tea","Drinks","Look for bottled orange Thai-style milk tea or order from an All Café counter where available. Check sweetness and dairy ingredients."],["711-bananamilk","Banana milk","Drinks","Try a chilled banana-flavoured milk drink; brands and sizes vary. Check dairy and sugar content."],["711-yogurt","Cultured milk drinks","Drinks","Browse small chilled probiotic-style dairy drinks and yoghurt beverages. Check the label rather than assuming health benefits."],["711-coconut","Coconut drinks","Drinks","Look for coconut water or coconut-based drinks in the chilled section. Compare added sugar and ingredients."],["711-coffee","All Café iced coffee","Drinks","Where the branch has an All Café counter, try iced coffee and ask about sweetness or milk choices."],["711-icecream","Local ice cream flavours","Sweet snacks","Explore the freezer for coconut, tea or other local-inspired flavours. Some branches have soft serve; availability varies."],["711-eggs","Onsen-style eggs","Hot snacks","Look for packaged soft-cooked eggs in chilled or prepared-food sections. Follow storage and heating guidance on the package."],["711-congee","Rice porridge","Hot snacks","A warm convenience meal for a slower morning. Check the meat or seafood ingredients and ask staff whether heating is available."],["711-rice","Ready-made Thai rice meals","Hot snacks","Browse chilled rice meals with local sauces and toppings. Ask staff to heat if appropriate and check ingredients for dietary requirements."]])existing.push({id,title,kind:"seven",category,description,area:"any",weather:"any",pace:"short",mapQuery:"7-Eleven Phuket Thailand",guide:{tip:"Availability varies by branch. Check ingredients, allergens and halal certification if relevant.",sources:sevenSource}});
// Additional source-page checked photo references. Generic food examples are explicitly labelled.
const checkedPhotos={
  "p-kata": [
    [
      "Kata Beach, Phuket.jpg",
      "Keneckert",
      "CC BY-SA 4.0",
      "Kata Beach"
    ],
    [
      "KATA BEACH 1.jpg",
      "HutheMeow",
      "CC BY-SA 4.0",
      "Kata coastline"
    ]
  ],
  "p-kamala": [
    [
      "Kamala beach.jpg",
      "Govertvissers",
      "CC BY-SA 3.0",
      "Kamala Beach"
    ]
  ],
  "p-nai-harn": [
    [
      "Phuket, Nai Harn beach.jpg",
      "Phuket@photographer.net",
      "CC BY 2.0",
      "Nai Harn Beach"
    ]
  ],
  "p-freedom": [
    [
      "20221108 Freedom Beach auf Phuket (1).jpg",
      "Joachim Lutz",
      "CC BY-SA 4.0",
      "Freedom Beach"
    ],
    [
      "20221108 Freedom Beach auf Phuket (2).jpg",
      "Joachim Lutz",
      "CC BY-SA 4.0",
      "Beach and surrounding coastline"
    ],
    [
      "20221108 Freedom Beach auf Phuket (3).jpg",
      "Joachim Lutz",
      "CC BY-SA 4.0",
      "Another view of Freedom Beach"
    ]
  ],
  "p-wat-chalong": [
    [
      "Phuket Thailand Wat-Chalong-01.jpg",
      "CEphoto, Uwe Aranas",
      "CC BY-SA 4.0",
      "Wat Chalong"
    ],
    [
      "Wat chalong.jpg",
      "Lerdsuwa",
      "CC BY-SA 3.0",
      "Temple buildings"
    ],
    [
      "Wat Chalong Phuket (one of the temples).jpg",
      "Deepak-nsk",
      "CC0 1.0",
      "Temple complex"
    ]
  ],
  "p-malin": [
    [
      "Phuket Malin Night Market.jpg",
      "JULIANISME",
      "CC BY-SA 4.0",
      "Malin Night Market"
    ]
  ],
  "sheet-20": [
    [
      "Phuket Weekend Market.jpg",
      "Christophe95",
      "CC BY-SA 4.0",
      "Thalang Road walking market"
    ],
    [
      "Phuket Weekend Market 02.jpg",
      "Christophe95",
      "CC BY-SA 4.0",
      "Sunday market scene"
    ]
  ],
  "sheet-3": [
    [
      "Arrival to airport Phuket 11 feb'2013 - panoramio.jpg",
      "shapurma",
      "CC BY 3.0",
      "Aircraft approaching near Mai Khao (2013)"
    ]
  ],
  "thai-hua": [
    [
      "Phuket Thai Hua School.jpg",
      "EasyKL",
      "CC BY-SA 4.0",
      "Thai Hua Museum building"
    ],
    [
      "Phuket Thai Hua School (I).jpg",
      "Supanut Arunoprayote",
      "CC BY 4.0",
      "Historic school architecture"
    ]
  ],
  "sheet-27": [
    [
      "Promthep Cape Phuket.jpg",
      "Christophe95",
      "CC BY-SA 4.0",
      "Promthep Cape"
    ],
    [
      "Phuket Promthep Cape.jpg",
      "Ahoerstemeier",
      "CC BY-SA 3.0",
      "Headland view"
    ]
  ],
  "food-3": [
    [
      "Bua loi - 2009-08-01 - 001.jpg",
      "Alpha",
      "CC BY-SA 2.0",
      "Bua loi dessert"
    ]
  ],
  "food-6": [
    [
      "Khanom khrok.jpg",
      "Takeaway",
      "CC BY-SA 3.0",
      "Thai coconut pancakes"
    ],
    [
      "Khanom Krok.jpg",
      "Boonlert",
      "CC0 1.0",
      "Khanom krok"
    ]
  ],
  "food-16": [
    [
      "Foi thong.jpg",
      "Takeaway",
      "CC BY-SA 3.0",
      "Golden egg-yolk threads"
    ]
  ],
  "food-17": [
    [
      "33 - kanom buang.jpg",
      "Susan Slater",
      "CC BY-SA 4.0",
      "Thai crispy crepes (Bangkok)"
    ]
  ],
  "food-18": [
    [
      "Luk Chup Thailand.jpg",
      "Aqilla Rahmi",
      "CC BY 4.0",
      "Example of fruit-shaped mung bean sweets"
    ]
  ],
  "food-2": [
    [
      "Mango Sticky Rice and Thai Milk tea.jpg",
      "Kenamparo",
      "CC BY-SA 4.0",
      "Mango sticky rice and Thai milk tea"
    ]
  ],
  "711-onigiri": [
    [
      "Japanese rice balls (onigiri).jpg",
      "Tednmiki",
      "CC BY-SA 3.0",
      "Food example only — not 7-Eleven packaging"
    ]
  ],
  "711-thaitea": [
    [
      "Mango Sticky Rice and Thai Milk tea.jpg",
      "Kenamparo",
      "CC BY-SA 4.0",
      "Thai milk tea — serving example, not 7-Eleven packaging"
    ]
  ],
  "p-7eleven": [
    [
      "7-Eleven, Pattaya, Thailand.jpg",
      "OmiAsad",
      "CC BY-SA 4.0",
      "Example Thai 7-Eleven storefront (Pattaya)"
    ]
  ]
};
for(const item of existing){if(checkedPhotos[item.id]){item.gallery=checkedPhotos[item.id];delete item.photo;}}
// Additional Commons references: source-page title, creator and licence checked; not locally hosted.
const furtherPhotos={
  "sheet-13": [
    [
      "Chillva Market Stage.jpg",
      "JULIANISME",
      "CC BY-SA 4.0",
      "Chillva Market stage (2025)"
    ]
  ],
  "sheet-6": [
    [
      "Karon Beach, Phuket.jpg",
      "yeowatzup",
      "CC BY 2.0",
      "Karon Beach (2006)"
    ]
  ],
  "p-naka": [
    [
      "Rawai beach (1).jpg",
      "Wolfgang Holzem",
      "CC BY-SA 4.0",
      "Rawai Beach (2010)"
    ]
  ],
  "food-11": [
    [
      "Khanom Thuai.jpg",
      "Phuritapop",
      "CC BY-SA 4.0",
      "Thai coconut milk custard"
    ]
  ],
  "food-5": [
    [
      "Tub tim krob in Singapore - 20050520.jpg",
      "Chensiyuan at English Wikipedia",
      "CC BY-SA 3.0",
      "Red rubies dessert — serving example photographed in Singapore"
    ]
  ],
  "food-15": [
    [
      "Khanom chan.jpg",
      "Jane and Xuan",
      "CC0 1.0",
      "Khanom chan layered sweet"
    ]
  ],
  "sheet-21": [
    [
      "View of Phuket Town.jpg",
      "Christophe95",
      "CC BY-SA 4.0",
      "View from Rang Hill (2018)"
    ]
  ]
};
for(const item of existing){if(furtherPhotos[item.id])item.gallery=[...(item.gallery||[]),...furtherPhotos[item.id]];}
// December 3 editorial review: original file visually inspected; source and licence checked.
const reviewedBatch={
  "sheet-34": [
    [
      "Isla Khai Nok, Tailandia, 2013-08-19, DD 01.JPG",
      "Diego Delso, delso.photo",
      "CC BY-SA 3.0",
      "Khai Nok Island from the sea (2013)"
    ],
    [
      "Isla Khai Nok, Tailandia, 2013-08-19, DD 04.JPG",
      "Diego Delso, delso.photo",
      "CC BY-SA 3.0",
      "Khai Nok rocky coast (2013)"
    ]
  ],
  "p-kata-noi": [
    [
      "Kata Noi - panoramio.jpg",
      "Jacek Lesniowski",
      "CC BY-SA 3.0",
      "Sunset at Kata Noi (2011)"
    ]
  ],
  "food-7": [
    [
      "Roti kluai khai chiang mai 04.jpg",
      "Takeaway",
      "CC BY-SA 3.0",
      "Banana and egg roti, serving example from Chiang Mai"
    ]
  ],
  "food-8": [
    [
      "Khao niao sangkhaya.JPG",
      "Takeaway",
      "CC BY-SA 3.0",
      "Sticky rice with egg and coconut custard"
    ]
  ],
  "food-9": [
    [
      "Coconut Ice Cream, Bangkok.jpg",
      "Anilakeo",
      "CC BY-SA 4.0",
      "Coconut ice cream in a coconut shell, serving example from Bangkok"
    ]
  ],
  "food-12": [
    [
      "Sangkhaya fak thong.JPG",
      "Takeaway",
      "CC BY-SA 3.0",
      "Pumpkin with egg and coconut custard, serving example from Chiang Mai"
    ]
  ],
  "b-spice": [
    [
      "Green curry ingredients.jpg",
      "FotoosVanRobin",
      "CC BY-SA 2.0",
      "Ingredients for Thai green curry paste — illustrative, not retail packaging"
    ]
  ],
  "sheet-7": [
    [
      "Karon View Point 01.jpg",
      "ADwarf",
      "Public domain",
      "Karon Viewpoint entrance sign (2010)"
    ]
  ],
  "p-kata": [
    [
      "Kata Beach view.jpg",
      "HutheMeow",
      "CC BY-SA 4.0",
      "Kata Beach and Ko Pu island (2018)"
    ]
  ],
  "sheet-11": [
    [
      "Panorama of Southern Phuket - Nai Harn, Ya Nui, Ao Sane beach and Promthep Cape. October 2019 (48868685346).jpg",
      "Phuket@photographer.net",
      "CC BY 2.0",
      "Southern Phuket coastal panorama including Ao Sane area (2019)"
    ]
  ],
  "sheet-35": [
    [
      "Panorama of Southern Phuket - Nai Harn, Ya Nui, Ao Sane beach and Promthep Cape. October 2019 (48868685346).jpg",
      "Phuket@photographer.net",
      "CC BY 2.0",
      "Southern Phuket coastal panorama, not an underwater view (2019)"
    ]
  ],
  "sheet-17": [
    [
      "Jungceylon Shopping Center.jpg",
      "Christophe95",
      "CC BY-SA 4.0",
      "Jungceylon fountain and shopping complex (2018)"
    ],
    [
      "Jungceylon Patong Thajsko 2018 2.jpg",
      "Karelj",
      "CC BY-SA 4.0",
      "Jungceylon at night (2018)"
    ]
  ],
  "patong-ent": [
    [
      "Jungceylon Shopping Center.jpg",
      "Christophe95",
      "CC BY-SA 4.0",
      "Jungceylon shopping complex, venue reference (2018)"
    ]
  ]
};
for(const item of existing){if(reviewedBatch[item.id])item.gallery=[...reviewedBatch[item.id],...(item.gallery||[])];}
window.PHUKET_DAY_TEMPLATES=[{"id":"south","title":"South coast & sunset","summary":"Beach, three-bay viewpoint and sunset at the southern tip.","ids":["p-kata","sheet-7","p-nai-harn","sheet-27"],"weather":"sunny"},{"id":"culture","title":"Old Town & culture","summary":"Temple, heritage streets and an optional Sunday market.","ids":["p-wat-chalong","oldtown-stroll","thai-hua","sheet-20"],"weather":"any"},{"id":"island","title":"Phi Phi adventure","summary":"A full-day boat excursion with a relaxed evening.","ids":["sheet-19"],"weather":"sunny"},{"id":"bay","title":"Phang Nga Bay adventure","summary":"A scenic boat day with potential canoeing and limestone scenery.","ids":["sheet-18"],"weather":"sunny"},{"id":"rain","title":"Rainy day escape","summary":"Indoor aquarium, shopping and a massage.","ids":["sheet-30","central-mall","p-massage"],"weather":"rainy"}];
})();
