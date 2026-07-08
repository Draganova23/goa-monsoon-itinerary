import { RoutePlan } from './types';

export const scootyRoutes: RoutePlan[] = [
  {
    id: "day-1-scooty",
    title: "Day 1 Scooty: South & Inland Loop",
    description: "Waterfall day deep into the Western Ghats. Dense forests and coastal views.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Madgaon,+Goa&destination=Madgaon,+Goa&waypoints=Netravali+Waterfalls|Bamanbudo+Waterfall|Cabo+de+Rama+Fort&travelmode=driving",
    duration: "~3.5 hours driving",
    distance: "~120 km",
    highlights: [
      "Savri/Netravali Falls (closes 4:30 PM)",
      "Bamanbudo Waterfall (roadside)",
      "Cabo de Rama Fort (monsoon sea views)",
      "Advisory: No network & no pumps in Netravali stretch"
    ]
  },
  {
    id: "day-2-scooty",
    title: "Day 2 Scooty: Central & Island Loop",
    description: "Spice farms, heritage churches, and a ferry ride to Divar Island.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Madgaon,+Goa&destination=Madgaon,+Goa&waypoints=Sahakari+Spice+Farm|Basilica+of+Bom+Jesus,+Old+Goa|Divar+Island|Harvalem+Waterfalls|Fontainhas,+Panaji&travelmode=driving",
    duration: "~2.5 hours driving",
    distance: "~90 km",
    highlights: [
      "Sahakari Spice Farm (Goan buffet lunch)",
      "Old Goa Churches",
      "Divar Island (Free ferry ride)",
      "Harvalem Falls / Fontainhas Lanes"
    ]
  }
];

// First-timer Goa days for the Fly + VB plan (arrive MAO 13:10 on 15 Jul, depart VSG 09:00 on 17 Jul).
export const flyVbDayRoutes: RoutePlan[] = [
  {
    id: "fly-vb-day-1",
    title: "15 Jul: South Goa Intro (Half Day)",
    description: "Land at MAO 13:10, grab the rental scooty near the station (~₹500/day, carry ID + poncho), check in, then an easy first taste of Goa.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Madgaon,+Goa&destination=Madgaon,+Goa&waypoints=Colva+Beach|Benaulim+Beach|Martins+Corner,+Betalbatim&travelmode=driving",
    duration: "~1.5 hours driving",
    distance: "~35 km",
    highlights: [
      "Late lunch: Goan fish thali near Madgaon market (₹150-250)",
      "Colva & Benaulim beaches – dramatic monsoon waves, near-empty sands",
      "Margao old town: Holy Spirit Church & Fontainhas-style Borda lanes",
      "Advisory: Sea is strictly off-limits (red-flag season) – beach walks only. Dinner: seafood at Martin's Corner, Betalbatim"
    ]
  },
  {
    id: "fly-vb-day-2",
    title: "16 Jul: Old Goa, Spice Farm & Panjim",
    description: "The classic first-timer loop: a monsoon-green spice plantation with Goan buffet lunch, 400-year-old UNESCO churches, a free river ferry, and Panjim's colourful Latin quarter.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Madgaon,+Goa&destination=Madgaon,+Goa&waypoints=Sahakari+Spice+Farm|Basilica+of+Bom+Jesus,+Old+Goa|Divar+Island|Fontainhas,+Panaji&travelmode=driving",
    duration: "~3 hours driving",
    distance: "~95 km",
    highlights: [
      "Sahakari Spice Farm: plantation tour + Goan buffet lunch (chicken xacuti)",
      "Basilica of Bom Jesus & Se Cathedral (UNESCO Old Goa)",
      "Divar Island free ferry ride + island village loop",
      "Fontainhas heritage walk, early fish-thali dinner at Ritz Classic – ride back before dark"
    ]
  }
];

export const trainPlans: RoutePlan[] = [
  {
    id: "train-plan",
    title: "Revised Train Itinerary",
    shortLabel: "Revised",
    hasLiveWeather: true,
    dayRoutes: scootyRoutes,
    description: "HYB → DR → MAO → LTT → CSMT → HYB. Replaces Dudhsagar leg for more days in Goa.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Hyderabad+Deccan+Railway+Station&destination=Secunderabad+Junction&waypoints=Dadar+Railway+Station|Madgaon+Railway+Station|Lokmanya+Tilak+Terminus&travelmode=driving",
    estBudget: "₹10,500",
    budgetBreakdown: [
      { label: "Ticket: HYB → Mumbai (3A)", amount: "₹1,000", note: "12702 Hussain Sagar" },
      { label: "Ticket: Mumbai → Goa (CC)", amount: "₹1,000", note: "12051 Jan Shatabdi" },
      { label: "Ticket: Goa → Mumbai (3A)", amount: "₹1,300", note: "16346 Netravati" },
      { label: "Ticket: Mumbai → HYB (3A)", amount: "₹1,250", note: "12701 Hussain Sagar" },
      { label: "Accommodation", amount: "₹2,500", note: "3 nights near Madgaon/Colva" },
      { label: "Scooty Rental & Fuel", amount: "₹1,250", note: "2 days @ ₹500/day + ₹250 fuel" },
      { label: "Food & Activities", amount: "₹1,700", note: "Meals, Divar ferry, Spice farm" },
      { label: "Contingency Fund", amount: "₹500", note: "Emergency cash for monsoon" }
    ],
    highlights: [
      "15 Jul: 12702 Hussain Sagar (HYB 14:55 → DR 04:15) - 3A Tier",
      "16 Jul: 12051 Jan Shatabdi (DR 05:18 → MAO 16:40) - CC Tier",
      "19 Jul: 16346 Netravati (MAO ~06:00 → LTT ~15:00) - 3A Tier",
      "19 Jul: 12701 Hussain Sagar (CSMT ~21:50 → HYB ~07:00) - 3A Tier"
    ],
    weatherForecast: [
      { date: "15 Jul", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "90%" },
      { date: "16 Jul", iconType: "CloudLightning", temp: "27°", condition: "Thunderstorms", rainChance: "100%" },
      { date: "17 Jul", iconType: "CloudDrizzle", temp: "29°", condition: "Light Rain", rainChance: "60%" },
      { date: "18 Jul", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "85%" },
      { date: "19 Jul", iconType: "Cloud", temp: "30°", condition: "Overcast", rainChance: "40%" },
      { date: "20 Jul", iconType: "CloudRain", temp: "27°", condition: "Showers", rainChance: "70%" }
    ]
  },
  {
    id: "train-plan-original",
    title: "Original Train Itinerary",
    shortLabel: "Original",
    hasLiveWeather: true,
    description: "HYB → DR → MAO → HYB. Includes Dudhsagar falls crossing, but leaves Friday morning (1 night).",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Hyderabad+Deccan+Railway+Station&destination=Secunderabad+Junction&waypoints=Dadar+Railway+Station|Madgaon+Railway+Station&travelmode=driving",
    estBudget: "₹6,500",
    budgetBreakdown: [
      { label: "Ticket: HYB → Mumbai (3A)", amount: "₹1,000", note: "12702 Hussain Sagar" },
      { label: "Ticket: Mumbai → Goa (CC)", amount: "₹1,000", note: "12051 Jan Shatabdi" },
      { label: "Ticket: Goa → HYB (3A)", amount: "₹1,500", note: "17022 Vasco-HYB" },
      { label: "Accommodation", amount: "₹1,000", note: "1 night in Goa" },
      { label: "Transit / Scooty", amount: "₹500", note: "Local transport for 1 day" },
      { label: "Food & Activities", amount: "₹1,000", note: "Basic meals" },
      { label: "Contingency Fund", amount: "₹500", note: "Emergency cash" }
    ],
    highlights: [
      "15 Jul: 12702 Hussain Sagar (HYB 14:55 → DR 04:15) - 3A Tier",
      "16 Jul: 12051 Jan Shatabdi (DR 05:18 → MAO 16:40) - CC Tier",
      "17 Jul: 17022 Vasco-HYB (MAO ~09:15 → HYB 04:45) - 3A Tier"
    ],
    weatherForecast: [
      { date: "15 Jul", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "90%" },
      { date: "16 Jul", iconType: "CloudLightning", temp: "27°", condition: "Thunderstorms", rainChance: "100%" },
      { date: "17 Jul", iconType: "CloudDrizzle", temp: "29°", condition: "Light Rain", rainChance: "60%" },
      { date: "18 Jul", iconType: "Cloud", temp: "30°", condition: "Overcast", rainChance: "40%" }
    ]
  },
  {
    id: "fly-vb-plan",
    title: "Fly + Vande Bharat Express",
    shortLabel: "Fly + VB",
    hasLiveWeather: true,
    startDate: "2026-07-14",
    endDate: "2026-07-18",
    dayRoutes: flyVbDayRoutes,
    description: "HYD ✈ BOM on 14 Jul, 22229 Vande Bharat to Goa on 15 Jul, two Goa days on a rental scooty, Dudhsagar rail return on 17 Jul. Fallback if VB unavailable: 12051 Jan Shatabdi.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Rajiv+Gandhi+International+Airport&destination=Hyderabad+Deccan+Railway+Station&waypoints=Chhatrapati+Shivaji+Maharaj+International+Airport|Chhatrapati+Shivaji+Maharaj+Terminus|Madgaon+Railway+Station|Vasco+da+Gama+Railway+Station&travelmode=driving",
    estBudget: "₹15,000",
    budgetBreakdown: [
      { label: "Flight: HYD → BOM", amount: "₹4,000", note: "Daytime departure, Tue 14 Jul" },
      { label: "Hotel: Mumbai (1 night)", amount: "₹1,500", note: "Near CSMT for the 05:25 departure" },
      { label: "Ticket: Mumbai → Goa (CC)", amount: "₹2,000", note: "22229 Vande Bharat • EC ~₹3,600 • fallback 12051 Jan Shatabdi ~₹1,000" },
      { label: "Hotel: Goa (2 nights)", amount: "₹2,000", note: "Near Madgaon, 15 & 16 Jul" },
      { label: "Ticket: Goa → HYB (3A)", amount: "₹1,500", note: "17022 VSG HYB Exp" },
      { label: "Scooty Rental & Fuel", amount: "₹1,250", note: "2 days @ ₹500/day + ₹250 fuel" },
      { label: "Local Transport", amount: "₹600", note: "CSMIA → CSMT, Madgaon → Vasco on 17th" },
      { label: "Food & Activities", amount: "₹1,650", note: "Fish thalis, spice-farm buffet, seafood dinners" },
      { label: "Contingency Fund", amount: "₹500", note: "Emergency cash" }
    ],
    highlights: [
      "14 Jul: Daytime flight HYD → BOM (RGIA → CSMIA), night near CSMT",
      "15 Jul: 22229 Vande Bharat (CSMT 05:25 → MAO 13:10) - CC Tier (Konkan Coast)",
      "15-16 Jul: Goa on rental scooty - South Goa intro + Old Goa/Spice Farm/Panjim loop",
      "17 Jul: 17022 VSG HYB Exp (VSG 09:00 dep) - 3A Tier (Dudhsagar Falls mid-morning)",
      "18 Jul: Arrive HYB 07:30 (Sat) - Overnight from Goa"
    ],
    weatherForecast: [
      { date: "15 Jul", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "90%" },
      { date: "16 Jul", iconType: "CloudLightning", temp: "27°", condition: "Thunderstorms", rainChance: "100%" },
      { date: "17 Jul", iconType: "CloudDrizzle", temp: "29°", condition: "Light Rain", rainChance: "60%" },
      { date: "18 Jul", iconType: "Cloud", temp: "30°", condition: "Overcast", rainChance: "40%" }
    ]
  },
  {
    id: "train-plan-loop",
    title: "7-Day Scenic Rail Loop",
    shortLabel: "7-Day Loop",
    description: "Maximum time on scenic rail tracks with zero stopovers. A continuous loop minimizing stationary time.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Hyderabad+Deccan+Railway+Station&destination=Hyderabad+Deccan+Railway+Station&waypoints=Dadar+Railway+Station|Madgaon+Railway+Station|Londa+Junction|Krantivira+Sangolli+Rayanna+Bengaluru+Station|Mangaluru+Central|Kozhikode+Main&travelmode=transit",
    estBudget: "₹7,500",
    budgetBreakdown: [
      { label: "Ticket: HYB → Mumbai (3A)", amount: "₹1,000", note: "Deccan transit" },
      { label: "Ticket: Mumbai → Goa (CC)", amount: "₹1,000", note: "Konkan Railway" },
      { label: "Ticket: Goa → SBC (3A)", amount: "₹800", note: "Braganza Ghat climb" },
      { label: "Ticket: SBC → Kerala (3A)", amount: "₹700", note: "Sakleshpur Ghat" },
      { label: "Ticket: Kerala → HYB (3A)", amount: "₹1,000", note: "Return journey" },
      { label: "Accommodation", amount: "₹0", note: "Zero stopovers, sleeping on trains" },
      { label: "Food & Water", amount: "₹2,500", note: "Pantry meals and station stocking" },
      { label: "Contingency Fund", amount: "₹500", note: "Buffer cash for delays" }
    ],
    highlights: [
      "Day 1: HYB → DR (Transition to Western Ghats)",
      "Day 2: DR → MAO (Konkan Railway - daylight coastal scenery)",
      "Day 3: MAO → Londa (Braganza Ghat climb via Dudhsagar)",
      "Day 4: Londa → SBC (Daytime plateau transit)",
      "Day 5: SBC → MAQ (Sakleshpur Ghat - deep jungle route)",
      "Day 6: MAQ → Kozhikode (Kerala backwaters)",
      "Day 7: Return to HYB (Overnight transit)"
    ],
    weatherForecast: [
      { date: "Day 1", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "90%" },
      { date: "Day 2", iconType: "CloudLightning", temp: "27°", condition: "Thunderstorms", rainChance: "100%" },
      { date: "Day 3", iconType: "CloudDrizzle", temp: "29°", condition: "Light Rain", rainChance: "60%" },
      { date: "Day 4", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "85%" },
      { date: "Day 5", iconType: "CloudLightning", temp: "26°", condition: "Thunderstorms", rainChance: "95%" },
      { date: "Day 6", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "80%" },
      { date: "Day 7", iconType: "Cloud", temp: "30°", condition: "Overcast", rainChance: "40%" }
    ]
  },
  {
    id: "train-plan-vb-loop",
    title: "7-Day Vande Bharat Loop",
    shortLabel: "VB Loop",
    description: "Maximum time on scenic rail tracks, prioritizing the Vande Bharat (VB) experience. Zero tourist stopovers.",
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Hyderabad+Deccan+Railway+Station&destination=Hyderabad+Deccan+Railway+Station&waypoints=Dadar+Railway+Station|Madgaon+Railway+Station|Londa+Junction|Krantivira+Sangolli+Rayanna+Bengaluru+Station|Mangaluru+Central|Kozhikode+Main&travelmode=transit",
    estBudget: "₹14,000",
    budgetBreakdown: [
      { label: "Ticket: HYB → Mumbai (3A)", amount: "₹1,000", note: "12702 Hussain Sagar" },
      { label: "Ticket: Mumbai → Goa (EC)", amount: "₹3,000", note: "22229 Vande Bharat" },
      { label: "Ticket: Goa → Londa (3A)", amount: "₹800", note: "17316 Vasco-Belagavi" },
      { label: "Ticket: Londa → SBC (3A)", amount: "₹1,000", note: "12780 Goa Express" },
      { label: "Ticket: SBC → MAQ (CC)", amount: "₹900", note: "16515 Karwar Exp" },
      { label: "Ticket: MAQ → Kerala (3A)", amount: "₹600", note: "16348 Mangaluru Exp" },
      { label: "Ticket: Kerala → HYB (3A)", amount: "₹1,200", note: "12790 Kerala Exp" },
      { label: "Food", amount: "₹3,500", note: "Pantry/Onboard meals (7 days)" },
      { label: "Buffer", amount: "₹2,000", note: "Station snacks, water, emergency transit" }
    ],
    highlights: [
      "Day 1: 12702 Hussain Sagar (HYB → Mumbai) - 3A Tier (Deccan Sunset)",
      "Day 2: 22229 Vande Bharat (Mumbai → Madgaon) - EC Tier (Konkan Coast)",
      "Day 3: 17316 Vasco-Belagavi (Madgaon → Castle Rock) - 3A (Braganza Ghat)",
      "Day 4: 12780 Goa Express (Londa → Bengaluru) - 3A (Deccan Plateau)",
      "Day 5: 16515 Karwar Express (Bengaluru → Mangaluru) - CC (Sakleshpur)",
      "Day 6: 16348 Mangaluru Exp (Mangaluru → Kerala) - 3A (Coastal Backwaters)",
      "Day 7: 12790 Kerala Exp (Kozhikode → HYB) - 3A (Plateau Return)"
    ],
    weatherForecast: [
      { date: "Day 1", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "90%" },
      { date: "Day 2", iconType: "CloudLightning", temp: "27°", condition: "Thunderstorms", rainChance: "100%" },
      { date: "Day 3", iconType: "CloudDrizzle", temp: "29°", condition: "Light Rain", rainChance: "60%" },
      { date: "Day 4", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "85%" },
      { date: "Day 5", iconType: "CloudLightning", temp: "26°", condition: "Thunderstorms", rainChance: "95%" },
      { date: "Day 6", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "80%" },
      { date: "Day 7", iconType: "Cloud", temp: "30°", condition: "Overcast", rainChance: "40%" }
    ]
  }
];

export const safetyRules = [
  "Carry ₹150 ponchos.",
  "Brake early on wet laterite.",
  "No riding after dark on Day 1's forest stretch.",
  "Stay out of the sea entirely (red-flag season)."
];

export const comprehensiveGuidelines = [
  {
    category: "Train Travel Basics",
    icon: "Train",
    items: [
      "Carry a valid original ID (Aadhar, PAN, Voter ID) – essential for checking.",
      "Arrive at least 45 minutes before departure to locate your platform and coach.",
      "Pack light but keep valuables (electronics, cash, ID) in a small bag with you on the berth.",
      "Bring a chain and lock to secure your main luggage under the lower berth.",
      "Food on trains can be hit-or-miss; carry dry snacks, instant noodles, and a water bottle.",
      "Download the 'NTES' or 'Where is my Train' app to track live train running status offline."
    ]
  },
  {
    category: "Monsoon Rail Logistics & Scenery",
    icon: "Train",
    items: [
      "Buffer Time: Include a minimum 6-hour buffer between any two major train segments. A 2-hour delay is 'on time', 4-hour is 'average'.",
      "The 'Stay-on-Station' Policy: Use large station hubs (Bengaluru, Mangaluru, Hubballi) as your base. Book AC Retiring Rooms via IRCTC.",
      "High-Risk Areas: Mumbai corridor is prone to waterlogging. Konkan Railway speed restrictions (often 40 km/h) are strictly applied.",
      "Real-time Alerts: Download NTES (National Train Enquiry System) and ixigo/RailYatri. Enable push notifications for your specific PNR numbers.",
      "Contingency Booking: Carry a digital copy of the train map. Identify alternative trains (e.g., if VB cancelled, use Jan Shatabdi 12051).",
      "Food Stockpiling: Rely on Vande Bharat catering and stock up on high-energy, non-perishable snacks at major junctions.",
      "Konkan Railway (Day 2): Book Vande Bharat Executive Class (EC). Request a Window Seat on the Left Side (travelling South).",
      "Braganza Ghat (Day 3): Request a Right Side window seat. The train navigates the ghat slowly, providing waterfall immersion views.",
      "Sakleshpur Ghat (Day 5): Request a Right Side window seat. Offers dramatic drop-offs and tunnel-to-viaduct transitions."
    ]
  },
  {
    category: "Monsoon Goa Specifics",
    icon: "CloudRain",
    items: [
      "Pack quick-dry clothing and synthetic materials. Jeans will take days to dry.",
      "Carry good quality ponchos or raincoats instead of umbrellas, especially for scooty rides.",
      "Waterproof your electronics: use ziplock bags for phones and wallets.",
      "Carry mosquito repellent (Odomos) – mosquitoes are abundant in the monsoon.",
      "Expect frequent power cuts; a high-capacity power bank is a lifesaver.",
      "Roads get slippery (wet laterite); drive slowly and brake early.",
      "Stay out of the ocean entirely – rip currents are extremely dangerous during monsoons."
    ]
  },
  {
    category: "Scooter Rental & Riding",
    icon: "Key",
    items: [
      "Record a video of the scooter showing all existing scratches/dents before renting.",
      "Check the brakes, horn, indicators, and tire tread before leaving the rental spot.",
      "Always wear a helmet – Goa police are strict and fines are heavy.",
      "Confirm if the rental agency provides a second helmet for the pillion rider.",
      "Fuel stations can be sparse in rural areas; fill the tank when you can.",
      "Download offline Google Maps for Goa, as network coverage drops in forested areas."
    ]
  },
  {
    category: "General Health & Safety",
    icon: "ShieldAlert",
    items: [
      "Carry a basic first aid kit with band-aids, antiseptic, and basic medicines (paracetamol, antacids).",
      "Drink only bottled or filtered water.",
      "Be cautious with street food during the rainy season to avoid waterborne illnesses.",
      "Keep emergency contacts saved offline and share your itinerary with family."
    ]
  }
];

export const packingList = [
  {
    category: "Monsoon Specifics",
    items: [
      { id: "raincoat", label: "Raincoat / High-quality Poncho" },
      { id: "waterproof-cover", label: "Waterproof backpack cover" },
      { id: "dry-bags", label: "Dry bags / Ziplocks for electronics" },
      { id: "travel-umbrella", label: "Compact travel umbrella" },
      { id: "quick-dry-clothes", label: "Quick-dry synthetic clothing" },
      { id: "waterproof-shoes", label: "Waterproof shoes / Sandals with grip" }
    ]
  },
  {
    category: "Train Essentials",
    items: [
      { id: "original-id", label: "Original ID (Aadhar/PAN/Voter ID)" },
      { id: "chain-lock", label: "Chain and lock for luggage" },
      { id: "power-bank", label: "High-capacity power bank" },
      { id: "hand-sanitizer", label: "Hand sanitizer & wet wipes" },
      { id: "snacks", label: "Dry snacks & water bottle" },
      { id: "toilet-paper", label: "Toilet paper / Tissues" }
    ]
  },
  {
    category: "Health & First Aid",
    items: [
      { id: "mosquito-repellent", label: "Mosquito repellent (Odomos)" },
      { id: "first-aid", label: "Basic First Aid (Band-aids, Antiseptic)" },
      { id: "medications", label: "Essential meds (Paracetamol, Antacids)" },
      { id: "water-purification", label: "Water purification tablets (optional)" }
    ]
  },
  {
    category: "Miscellaneous",
    items: [
      { id: "sunglasses", label: "Sunglasses (for brief sunny spells)" },
      { id: "sunscreen", label: "Sunscreen" },
      { id: "cash", label: "Sufficient cash (ATMs may be sparse/down)" },
      { id: "offline-maps", label: "Offline Google Maps downloaded" }
    ]
  }
];

export const weatherForecast = [
  { date: "15 Jul", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "90%" },
  { date: "16 Jul", iconType: "CloudLightning", temp: "27°", condition: "Thunderstorms", rainChance: "100%" },
  { date: "17 Jul", iconType: "CloudDrizzle", temp: "29°", condition: "Light Rain", rainChance: "60%" },
  { date: "18 Jul", iconType: "CloudRain", temp: "28°", condition: "Heavy Rain", rainChance: "85%" },
  { date: "19 Jul", iconType: "Cloud", temp: "30°", condition: "Overcast", rainChance: "40%" }
];
