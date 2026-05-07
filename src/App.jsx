import React, { useState, useEffect, createContext, useContext, useMemo } from "react";
import {
  Plane, PlaneTakeoff, PlaneLanding, MapPin, Waves, ShoppingBag, Sparkles,
  Sun, Cloud, CloudRain, Hotel, Wallet, Luggage, CheckCircle2, Circle,
  Anchor, UtensilsCrossed, Moon, Camera, Info, Coffee, Sunrise,
  Bus, Footprints, Volume2, Languages, Pill, Shirt, Plug, Bath, Star,
  Mountain, Ship, Banknote, KeyRound, Backpack, Lightbulb,
  AlertTriangle, ThumbsUp, Cookie, Gift,
} from "lucide-react";

// ---------- Storage helpers ----------
const safeGet = async (key) => {
  try {
    const r = await window.storage.get(key);
    return r ? JSON.parse(r.value) : null;
  } catch { return null; }
};
const safeSet = async (key, value) => {
  try { await window.storage.set(key, JSON.stringify(value)); } catch {}
};

// ---------- Theme ----------
const palette = {
  ink: "#0B2A33", deep: "#0E3A47", sea: "#0E7C86",
  lagoon: "#3FB6BD", sand: "#F4ECD8", paper: "#FBF7EC",
  coral: "#E36A4A", sun: "#F2B33D", cliff: "#2B4A52", mist: "#D7E5E6",
};

// ---------- Hero images (Unsplash CDN) ----------
const heroImg = {
  day1: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=900&q=80",
  day2: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=900&q=80",
  day3: "https://images.unsplash.com/photo-1563492065-1a5b4ba63b6e?w=900&q=80",
  day4: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=900&q=80",
};

// ---------- Trip data ----------
const trip = {
  title: "Krabi Escape",
  subtitle: "Hong Island • Ao Nang • Beach Town Bliss",
  flights: {
    out: { label: "KUL → KBV", date: "Sat, Jun 20", depart: "11:30 AM" },
    back: { label: "KBV → KUL", date: "Tue, Jun 23", depart: "1:00 PM" },
  },
};

const days = [
  {
    id: 1,
    date: "Sat, Jun 20",
    title: "Arrival & Ao Nang Sunset",
    image: heroImg.day1,
    weather: { hi: 31, lo: 26, icon: "rain", note: "Green season — pack light rain layer" },
    items: [
      { id: "d1-1", time: "11:30", icon: "takeoff",
        title: "Depart KUL on AirAsia/MAS to Krabi",
        detail: "Approx 1h 25m flight. Krabi is GMT+7 (1 hour behind KUL). Set watch back on landing.",
        tip: "Eat before boarding — short flights rarely have meals." },
      { id: "d1-2", time: "12:00", icon: "landing",
        title: "Land at Krabi Airport (KBV)",
        detail: "Small, efficient airport. Walk to immigration → baggage → arrival hall.",
        tip: "Grab AIS or TrueMove SIM at airport (~299 THB / 8 days unlimited). Withdraw THB at airport ATMs (~220 THB fee — withdraw max)." },
      { id: "d1-3", time: "13:00", icon: "bus",
        title: "Transfer to Panan Krabi Resort",
        detail: "~40 min drive through limestone-dotted countryside. Hotel private transfer 900 THB/car (book ahead) or airport taxi 600–700 THB.",
        tip: "Cheaper option: shared minivan ~150 THB/pax — book at airport counter. Adds 30 min for hotel drops." },
      { id: "d1-4", time: "14:00", icon: "hotel",
        title: "Check in & cool down at Panan",
        detail: "Standard check-in 2 PM. Drop bags, shower off airport stickiness, change into beach clothes.",
        tip: "Rooftop pool has happy hour 5–7 PM. Don't crash — push through to beat jet lag." },
      { id: "d1-5", time: "16:00", icon: "coffee",
        title: "Iced Thai tea + scout the strip",
        detail: "Walk Soi Ao Nang main strip. Map your favourite spots: 7-Eleven, ATMs, foot massage shops, restaurants you'll return to." },
      { id: "d1-6", time: "16:45", icon: "beach",
        title: "Ao Nang Beach sunset stroll",
        detail: "5-min walk from Panan. Walk south along the promenade past longtail boats lined up in colourful rows. Sunset around 6:45 PM.",
        tip: "The cliff-framed view from the south end (towards Centara) is the best photo spot." },
      { id: "d1-7", time: "18:30", icon: "food",
        title: "Dinner at Krua Thara (seafood institution)",
        detail: "5-min taxi to Nopparat Thara. Local favourite — pick your seafood by the kilo. Try crab in yellow curry, grilled prawns, steamed fish with lime.",
        tip: "Walkable alternative: Lae Lay Grill on the hill (book ahead, killer view) or May & Mark House on the strip (international comfort food)." },
      { id: "d1-8", time: "20:30", icon: "market",
        title: "Ao Nang Landmark Night Market",
        detail: "Right on your doorstep. Mango sticky rice, fresh young coconut (50 THB), Thai pancakes (roti), grilled satay, fisherman pants & sarongs.",
        tip: "Skip ladyboy show touts — overpriced. The food court behind Landmark Plaza is where locals eat." },
      { id: "d1-9", time: "22:00", icon: "spa",
        title: "Foot massage to wind down",
        detail: "60 min foot massage ~250–300 THB at any shop on Soi Ao Nang 4. Look for ones busy with locals.",
        tip: "Tip 50 THB if you enjoyed it. Helps you sleep through jet lag." },
      { id: "d1-10", time: "23:30", icon: "moon",
        title: "Lights out — big day tomorrow",
        detail: "Set alarm for 6:30 AM. Hong Island awaits." },
    ],
  },
  {
    id: 2,
    date: "Sun, Jun 21",
    title: "Hong Island Day",
    image: heroImg.day2,
    weather: { hi: 31, lo: 26, icon: "sun", note: "Best day weather-wise — go EARLY for calm seas" },
    items: [
      { id: "d2-1", time: "06:45", icon: "sunrise",
        title: "Early wake — sunrise over Andaman",
        detail: "Step onto the rooftop or beach for golden hour. Quick photo, then breakfast." },
      { id: "d2-2", time: "07:15", icon: "coffee",
        title: "Quick breakfast at the resort",
        detail: "Buffet opens early. Eat light — boat rides + heat = no fun on a full stomach. Hit the fruit, eggs, congee. Skip the heavy Western stuff." },
      { id: "d2-3", time: "08:00", icon: "ship",
        title: "Hotel pickup for Hong Island tour",
        detail: "Book the SPEEDBOAT tour (faster, less choppy in green season). Pickup right at Panan lobby.",
        tip: "Book the day before via Klook/GetYourGuide or hotel concierge. ~1,300–1,500 THB pp incl. national park fee + lunch + snorkel gear. Take seasickness pill 30 min before boarding if you're prone." },
      { id: "d2-4", time: "09:00", icon: "anchor",
        title: "Stop 1 — Koh Lao Lading",
        detail: "Smaller, prettier 'Paradise Island' with a famous swing tree. Photo stop, quick swim. ~30–45 min." },
      { id: "d2-5", time: "10:00", icon: "fish",
        title: "Stop 2 — Pakbia Island snorkelling",
        detail: "Snorkel between two beaches. Lots of tropical fish, sometimes baby reef sharks (harmless). Mask + snorkel provided." },
      { id: "d2-6", time: "11:00", icon: "anchor",
        title: "Stop 3 — Hong Island main beach",
        detail: "The icon. Crystal-clear water, white sand, framed by limestone cliffs. Settle in for a couple hours." },
      { id: "d2-7", time: "11:30", icon: "mountain",
        title: "OPTIONAL: 360° Viewpoint hike",
        detail: "419 steep steps to the top — sweaty but EPIC reward. Total time ~45 min round trip.",
        tip: "Wear actual shoes (not flip-flops), bring water. Don't go in flip-flops — you'll regret it." },
      { id: "d2-8", time: "12:30", icon: "food",
        title: "Thai buffet lunch on the beach",
        detail: "Curry, pad thai, stir-fried veg, rice, fresh fruit. Halal options usually available — flag dietary stuff at booking." },
      { id: "d2-9", time: "13:30", icon: "anchor",
        title: "Stop 4 — Hong Lagoon",
        detail: "The hidden emerald lagoon enclosed by towering limestone walls. Boat enters through a narrow gap. Unreal scenery — phone pics don't do it justice.",
        tip: "Lagoon access depends on tide — your boat captain decides timing." },
      { id: "d2-10", time: "15:30", icon: "ship",
        title: "Speedboat back to mainland",
        detail: "Quick ride back. Most operators drop you at Nopparat Thara Pier and shuttle to your hotel." },
      { id: "d2-11", time: "16:30", icon: "hotel",
        title: "Drop-off at Panan — recover",
        detail: "Rinse off salt, nap if you need, hit the rooftop pool to cool down. Aloe vera on shoulders." },
      { id: "d2-12", time: "18:30", icon: "food",
        title: "Dinner at Wang Sai Seafood (Nopparat Thara)",
        detail: "Beachfront, no-frills, fresh seafood at honest prices. Order a whole grilled fish + glass-noodle stir fry.",
        tip: "Walkable alt: Soi Ao Nang Center has 30+ options. Try Carnivore for grilled meats if you're seafood'd out." },
      { id: "d2-13", time: "20:30", icon: "spa",
        title: "Le Panan Spa — 90 min Thai massage",
        detail: "Onsite at the resort. Book at reception in the morning. ~1,200 THB for 90 min Thai or oil massage. You earned it." },
      { id: "d2-14", time: "22:30", icon: "moon",
        title: "Sleep deeply",
        detail: "Best sleep of the trip incoming." },
    ],
  },
  {
    id: 3,
    date: "Mon, Jun 22",
    title: "Krabi Town & Big C",
    image: heroImg.day3,
    weather: { hi: 31, lo: 26, icon: "cloud", note: "Possible afternoon shower — keep poncho handy" },
    items: [
      { id: "d3-1", time: "08:30", icon: "coffee",
        title: "Slow breakfast at the resort",
        detail: "Take it slow — yesterday was a big one. Maximum buffet damage. Try the Thai congee station with all the toppings." },
      { id: "d3-2", time: "10:00", icon: "beach",
        title: "Morning at the beach or pool",
        detail: "Swim, read, recover. Or rent a kayak from the beach (~300 THB/hr) and paddle around the cliffs.",
        tip: "Kayak to nearby beaches like Pai Plong (Centara's beach) — not crowded, looks like a postcard." },
      { id: "d3-3", time: "12:30", icon: "food",
        title: "Lunch: Som Tum Krabi or street food",
        detail: "Try papaya salad (som tum) + grilled chicken (gai yang) + sticky rice. The holy trinity. ~150 THB pp.",
        tip: "Say 'mai pet' (not spicy) or 'pet nit noi' (a little spicy). 'Pet mak' = death." },
      { id: "d3-4", time: "14:00", icon: "bus",
        title: "Songthaew or Grab to Krabi Town",
        detail: "Songthaew (white pickup truck) is the local bus — flag one on the main road, ~60 THB pp. Grab works too, ~250 THB total. ~25 min ride." },
      { id: "d3-5", time: "14:30", icon: "shop",
        title: "Big C Krabi — the souvenir mothership",
        detail: "Maharaj Road. Stock up on snacks (Pocky, Lay's Thai flavours), tom yum paste, curry pastes, dried mango, instant noodles, beauty products, sarongs.",
        tip: "Hit the supermarket level FIRST. Best gift haul: tom yum paste, Roi Thai cooking sauces, dried mango, MAMA tom yum noodles. Way cheaper than night markets or airport." },
      { id: "d3-6", time: "16:00", icon: "temple",
        title: "Wat Kaew Korawaram",
        detail: "Stunning all-white temple in Krabi Town. 10 min from Big C. Free entry, photogenic. Climb the stairs to the main hall.",
        tip: "Dress modestly: cover shoulders + knees. Sarongs available at entrance if needed. Remove shoes before entering main hall." },
      { id: "d3-7", time: "17:00", icon: "footprints",
        title: "Wander Krabi Town centre",
        detail: "Krabi Town is sleepy and authentic. Walk along the riverside, find the famous 'traffic light' statues (giant monkeys)." },
      { id: "d3-8", time: "17:30", icon: "market",
        title: "Krabi Town Walking Street Night Market",
        detail: "On Maharaj Soi 8 — only Fri/Sat/Sun nights. PERFECT timing. Live music stage, tons of street food, local crafts, super cheap.",
        tip: "Try kanom krok (coconut pancakes), roti gluay (banana roti), Thai milk tea, grilled pork skewers (moo ping). Bring small notes (20s/100s)." },
      { id: "d3-9", time: "20:00", icon: "bus",
        title: "Head back to Panan",
        detail: "Grab is most reliable at this hour. ~25 min, ~250 THB." },
      { id: "d3-10", time: "21:30", icon: "spa",
        title: "Last-night foot massage",
        detail: "Soi Ao Nang 4 again. 60 min, ~250 THB. End the trip the right way.",
        tip: "Or if Le Panan Spa was magic, book one more there." },
    ],
  },
  {
    id: 4,
    date: "Tue, Jun 23",
    title: "Slow Morning & Fly Home",
    image: heroImg.day4,
    weather: { hi: 31, lo: 26, icon: "sun", note: "Last day — keep it light" },
    items: [
      { id: "d4-1", time: "08:00", icon: "coffee",
        title: "Final resort breakfast",
        detail: "Fuel up properly — airport food is mid and expensive. Try anything you haven't yet." },
      { id: "d4-2", time: "09:00", icon: "luggage",
        title: "Pack & checkout prep",
        detail: "Standard checkout 12:00 noon. If you want pool time, request late checkout (often free up to 1 PM).",
        tip: "Last chance to grab forgotten souvenirs from the strip — fisherman pants, elephant pants, Thai snacks at 7-Eleven." },
      { id: "d4-3", time: "09:30", icon: "beach",
        title: "Quick beach walk + last iced coffee",
        detail: "One final lap. Hit a café for a Thai iced coffee (oliang) — strong, sweet, with condensed milk." },
      { id: "d4-4", time: "10:30", icon: "bus",
        title: "Depart for Krabi Airport",
        detail: "Pre-book Panan transfer (900 THB) or Grab. Allow 40 min drive + buffer for traffic." },
      { id: "d4-5", time: "11:15", icon: "landing",
        title: "Arrive KBV — check in",
        detail: "Small airport, fast. 1.5 hr buffer is plenty. Use last THB on snacks at 7-Eleven (cheaper than airside)." },
      { id: "d4-6", time: "12:30", icon: "footprints",
        title: "Boarding",
        detail: "Most flights board 30 min before departure." },
      { id: "d4-7", time: "13:00", icon: "takeoff",
        title: "Depart KBV → KUL",
        detail: "Set watch +1 hour on landing. Welcome home 🇲🇾" },
    ],
  },
];

const packing = [
  { id: "p1", cat: "Essentials", item: "Passport (6+ months validity)" },
  { id: "p2", cat: "Essentials", item: "Flight bookings (printed + digital)" },
  { id: "p3", cat: "Essentials", item: "Hotel confirmation (Panan Krabi)" },
  { id: "p4", cat: "Essentials", item: "Travel insurance details" },
  { id: "p5", cat: "Essentials", item: "Vaccination certs (if required)" },
  { id: "p6", cat: "Essentials", item: "Emergency contacts list" },

  { id: "m1", cat: "Money", item: "THB cash (~5,000 THB to start)" },
  { id: "m2", cat: "Money", item: "Credit/debit cards (notify bank)" },
  { id: "m3", cat: "Money", item: "Backup card (separate location)" },
  { id: "m4", cat: "Money", item: "Some MYR for KLIA + return" },
  { id: "m5", cat: "Money", item: "Money belt or hidden pouch" },

  { id: "b1", cat: "Beach & Water", item: "Swimwear (2 sets — one always drying)" },
  { id: "b2", cat: "Beach & Water", item: "Reef-safe sunscreen SPF 50+" },
  { id: "b3", cat: "Beach & Water", item: "Lip balm with SPF" },
  { id: "b4", cat: "Beach & Water", item: "Quick-dry microfibre towel" },
  { id: "b5", cat: "Beach & Water", item: "Water shoes (Hong Island has rocks!)" },
  { id: "b6", cat: "Beach & Water", item: "Snorkel mask (optional — provided on tour)" },
  { id: "b7", cat: "Beach & Water", item: "Dry bag (10–20L) for boat day" },
  { id: "b8", cat: "Beach & Water", item: "Beach hat / cap" },
  { id: "b9", cat: "Beach & Water", item: "Sunglasses with strap" },
  { id: "b10", cat: "Beach & Water", item: "Rashguard (if you burn easily)" },
  { id: "b11", cat: "Beach & Water", item: "Waterproof phone pouch" },
  { id: "b12", cat: "Beach & Water", item: "GoPro or action camera (optional)" },

  { id: "c1", cat: "Clothes", item: "Light cotton tees x4–5" },
  { id: "c2", cat: "Clothes", item: "Shorts x3" },
  { id: "c3", cat: "Clothes", item: "1 nice outfit for dinner" },
  { id: "c4", cat: "Clothes", item: "Long pants + shirt (temple visit)" },
  { id: "c5", cat: "Clothes", item: "Underwear + socks (4 days +1)" },
  { id: "c6", cat: "Clothes", item: "Light rain jacket / poncho" },
  { id: "c7", cat: "Clothes", item: "Flip flops + walking sandals" },
  { id: "c8", cat: "Clothes", item: "Sneakers (for the 419-step climb)" },
  { id: "c9", cat: "Clothes", item: "Sleepwear" },
  { id: "c10", cat: "Clothes", item: "Light cardigan (cold flights/AC)" },
  { id: "c11", cat: "Clothes", item: "Sarong (covers shoulders/knees at temples)" },

  { id: "t1", cat: "Toiletries", item: "Toothbrush + toothpaste" },
  { id: "t2", cat: "Toiletries", item: "Deodorant" },
  { id: "t3", cat: "Toiletries", item: "Travel shampoo + conditioner" },
  { id: "t4", cat: "Toiletries", item: "Body wash / soap" },
  { id: "t5", cat: "Toiletries", item: "Razor + shaving cream" },
  { id: "t6", cat: "Toiletries", item: "Skincare basics (cleanser, moisturiser)" },
  { id: "t7", cat: "Toiletries", item: "Hairbrush / comb" },
  { id: "t8", cat: "Toiletries", item: "Hair ties / headband" },
  { id: "t9", cat: "Toiletries", item: "Contact lenses + solution / glasses" },
  { id: "t10", cat: "Toiletries", item: "Feminine hygiene products" },
  { id: "t11", cat: "Toiletries", item: "Nail clippers" },

  { id: "te1", cat: "Tech", item: "Phone + charger" },
  { id: "te2", cat: "Tech", item: "Power bank (10,000 mAh+)" },
  { id: "te3", cat: "Tech", item: "Travel adapter (Thai sockets)" },
  { id: "te4", cat: "Tech", item: "eSIM activated OR plan for local SIM" },
  { id: "te5", cat: "Tech", item: "Camera + memory cards (optional)" },
  { id: "te6", cat: "Tech", item: "Headphones / earbuds" },
  { id: "te7", cat: "Tech", item: "Charging cables (USB-C, Lightning, etc)" },

  { id: "h1", cat: "Health", item: "Mosquito repellent (DEET 30%+)" },
  { id: "h2", cat: "Health", item: "Paracetamol / Panadol" },
  { id: "h3", cat: "Health", item: "Imodium (food adventures = belly risks)" },
  { id: "h4", cat: "Health", item: "Antihistamine (allergies, jellyfish stings)" },
  { id: "h5", cat: "Health", item: "Motion sickness pills (Hong boat day!)" },
  { id: "h6", cat: "Health", item: "Aloe vera / after-sun gel" },
  { id: "h7", cat: "Health", item: "Hand sanitiser + wet wipes" },
  { id: "h8", cat: "Health", item: "Plasters / band-aids" },
  { id: "h9", cat: "Health", item: "Antiseptic cream (Betadine etc)" },
  { id: "h10", cat: "Health", item: "Personal prescription meds (+ extra)" },
  { id: "h11", cat: "Health", item: "Rehydration salts (heat / hangover)" },
  { id: "h12", cat: "Health", item: "Eye drops (sea salt + dust)" },

  { id: "x1", cat: "Extras", item: "Reusable water bottle" },
  { id: "x2", cat: "Extras", item: "Daypack / small backpack" },
  { id: "x3", cat: "Extras", item: "Packing cubes (life-changing)" },
  { id: "x4", cat: "Extras", item: "Laundry bag (dirty clothes)" },
  { id: "x5", cat: "Extras", item: "Ziploc bags (snacks, wet swimwear)" },
  { id: "x6", cat: "Extras", item: "Book / Kindle (pool reading)" },
  { id: "x7", cat: "Extras", item: "Pen (immigration form)" },
  { id: "x8", cat: "Extras", item: "Snacks for flight" },
];

// ---------- Budget: RM 700 pp x 2 = RM 1,400 total ≈ THB 10,640 ----------
const budget = [
  { id: "b1", cat: "Transport", item: "KBV airport transfer (return, shared)", est: 500 },
  { id: "b2", cat: "Transport", item: "Songthaew/Grab to Krabi Town & back", est: 350 },
  { id: "b3", cat: "Transport", item: "Local songthaews around Ao Nang", est: 200 },
  { id: "b4", cat: "Tours", item: "Hong Island speedboat tour (2 pax)", est: 2400 },
  { id: "b5", cat: "Tours", item: "National Park fee (2 pax)", est: 600 },
  { id: "b6", cat: "Food", item: "Lunch x3 (2 pax, ~250 THB each)", est: 750 },
  { id: "b7", cat: "Food", item: "Dinner x3 (2 pax, ~600 THB each)", est: 1800 },
  { id: "b8", cat: "Food", item: "Night market snacks & drinks", est: 500 },
  { id: "b9", cat: "Food", item: "Coffee, smoothies, water", est: 300 },
  { id: "b10", cat: "Wellness", item: "Foot massage x2 (2 pax)", est: 1000 },
  { id: "b11", cat: "Wellness", item: "Le Panan Spa Thai massage 90min (2 pax)", est: 2400 },
  { id: "b12", cat: "Shopping", item: "Big C haul (snacks, sauces, gifts)", est: 1200 },
  { id: "b13", cat: "Shopping", item: "Souvenirs & night markets", est: 800 },
  { id: "b14", cat: "Buffer", item: "Tips, surprises, that-extra-cocktail", est: 700 },
];

const phrases = [
  { th: "สวัสดี", roman: "Sa-wat-dee", en: "Hello", note: "Add 'krap' (m) or 'ka' (f)" },
  { th: "ขอบคุณ", roman: "Kop-khun", en: "Thank you", note: "The ALL-purpose phrase" },
  { th: "ใช่", roman: "Chai", en: "Yes" },
  { th: "ไม่", roman: "Mai", en: "No" },
  { th: "เท่าไหร่", roman: "Tao-rai", en: "How much?", note: "Useful at every market" },
  { th: "แพงไป", roman: "Paeng pai", en: "Too expensive", note: "Bargaining starter" },
  { th: "ลดได้ไหม", roman: "Lod dai mai", en: "Can you discount?" },
  { th: "อร่อย", roman: "A-roi", en: "Delicious" },
  { th: "ไม่เผ็ด", roman: "Mai pet", en: "Not spicy", note: "ESSENTIAL — Thai 'mild' is not mild" },
  { th: "เผ็ดนิดหน่อย", roman: "Pet nit noi", en: "A little spicy" },
  { th: "ไม่ใส่ผัก", roman: "Mai sai pak", en: "No vegetables" },
  { th: "ห้องน้ำอยู่ที่ไหน", roman: "Hong-naam yoo tee nai", en: "Where is the toilet?" },
  { th: "เช็คบิล", roman: "Check bin", en: "Check please", note: "Yes, it's literally 'check bill'" },
  { th: "ขอน้ำเปล่า", roman: "Kor naam plao", en: "Plain water please" },
  { th: "ขอโทษ", roman: "Kor-toht", en: "Sorry / excuse me" },
  { th: "ไม่เป็นไร", roman: "Mai pen rai", en: "No worries / it's OK", note: "The Thai philosophy of life" },
  { th: "ช่วยด้วย", roman: "Chuay duay", en: "Help!" },
  { th: "ลาก่อน", roman: "Laa gon", en: "Goodbye" },
];

// ---------- Curated suggestions (deep-researched) ----------
const suggestions = {
  restaurants: [
    {
      name: "Krua Thara",
      tag: "Seafood",
      rating: "★★★★★",
      area: "Nopparat Thara",
      vibe: "Local seafood institution",
      why: "Pick-by-the-kilo fresh seafood. The crab in yellow curry and steamed sea bass with lime are legendary. Where Thai families come for celebration meals.",
      cost: "Mid (600–900 THB pp)",
      tip: "Go early (6 PM) — fills up by 7. Order whole grilled fish for best value.",
    },
    {
      name: "Lae Lay Grill",
      tag: "Sunset Dining",
      rating: "★★★★★",
      area: "Hilltop, Ao Nang",
      vibe: "Sunset views + free hotel pickup",
      why: "Built into the hillside above Ao Nang — panoramic Andaman views with a great Thai/Western menu. The free shuttle back to your hotel is a nice touch.",
      cost: "Mid-high (700–1,200 THB pp)",
      tip: "BOOK AHEAD. Request the 6:15 PM seating for sunset. Call for shuttle pickup from Panan.",
    },
    {
      name: "Kodam Kitchen",
      tag: "Hidden Gem",
      rating: "★★★★★",
      area: "Backstreets, Ao Nang",
      vibe: "Jungle-hut atmosphere, authentic Thai",
      why: "Tucked away from the strip in lush, potted greenery — feels like dining in a jungle. Try the Massaman gai with roti and the seafood jarn ron.",
      cost: "Low-mid (350–500 THB pp)",
      tip: "Use Google Maps to find it — easy to miss. Worth the 10-min walk.",
    },
    {
      name: "Tom Ma Yom",
      tag: "Authentic Thai",
      rating: "★★★★½",
      area: "Ao Nang strip",
      vibe: "Family-run, Krabi-local crowd",
      why: "Seafood curry served IN A FRESH COCONUT. Spicy papaya salad that'll wake your soul up. Small, no-frills, the kind of place where everything's good.",
      cost: "Low (250–400 THB pp)",
      tip: "Their tom kha gai is the best in town. Order with seafood instead of chicken.",
    },
    {
      name: "Carnivore Steak & Grill",
      tag: "Western",
      rating: "★★★★½",
      area: "Soi Ao Nang Center",
      vibe: "When you're seafood'd out",
      why: "Dutch-managed since 2003. Solid steaks, grilled meats, decent wines. The escape valve for non-Thai cravings.",
      cost: "Mid-high (700–1,000 THB pp)",
      tip: "Their imported Australian ribeye is the move if you splurge.",
    },
    {
      name: "Wang Sai Seafood",
      tag: "Beachfront",
      rating: "★★★★",
      area: "Nopparat Thara",
      vibe: "Toes-in-sand, no-frills, fresh",
      why: "Honest beachfront seafood without the tourist markup. Whole grilled fish + glass-noodle stir fry + cold beer = perfect post-Hong Island dinner.",
      cost: "Low-mid (400–600 THB pp)",
      tip: "Order their pla kapong neung manao (steamed sea bass with lime).",
    },
    {
      name: "Family Restaurant",
      tag: "Local Secret",
      rating: "★★★★",
      area: "Ao Nang Soi 6",
      vibe: "Side-street local favorite",
      why: "Easy to miss. Serves real Southern Thai dishes you won't find elsewhere — kua kling (spicy minced meat) and kung ob wun sen (clay-pot prawns).",
      cost: "Low (250–400 THB pp)",
      tip: "Ask for kua kling — it's a Southern specialty most tourist spots don't make.",
    },
    {
      name: "Café 8.98",
      tag: "Breakfast & Coffee",
      rating: "★★★★½",
      area: "Ao Nang main strip",
      vibe: "Cozy, AC, free WiFi",
      why: "Best banana pancake stack in Ao Nang. Strong coffee, pet-friendly, perfect rest stop on hot days.",
      cost: "Low (150–250 THB)",
      tip: "Skip the resort breakfast one morning and come here for the mango chia pudding.",
    },
    {
      name: "Khao Gaeng @ Masjid Ao Nang",
      tag: "Halal Street Food",
      rating: "★★★★",
      area: "Near Ao Nang Mosque",
      vibe: "Curry-and-rice shops",
      why: "Muslim-Thai khao gaeng (curry-rice) joints around the mosque. Point at what looks good, get a plate of 2-3 curries with rice. ~80 THB and divine.",
      cost: "Very low (60–100 THB pp)",
      tip: "Go for lunch — best variety. Look for orange plastic chairs on the footpath.",
    },
  ],

  massage: [
    {
      name: "SANKARA Thailand",
      tag: "Day Spa",
      rating: "★★★★★",
      area: "Ao Nang",
      vibe: "Polished, full-service",
      why: "Consistently rated the best day spa in Krabi. Ask for therapists Lala (hot stone), Cat (body scrub), or Ploy (nails). Quality products, separated beds, soothing music.",
      cost: "Mid (700–1,500 THB)",
      tip: "Walk-ins fine but book ahead Sat/Sun. Try the body scrub + hot stone combo.",
    },
    {
      name: "Royal Palm Spa",
      tag: "Luxe",
      rating: "★★★★★",
      area: "Ao Nang main road",
      vibe: "Upscale couples retreat",
      why: "Beautiful interior, private couples rooms, premium oils. The Thai + oil combo is famous. Therapists Khun Ying and Mai are the standouts.",
      cost: "Mid-high (1,000–2,000 THB)",
      tip: "Their head spa with Thai herbal scalp ritual is unique to Krabi.",
    },
    {
      name: "Nature Garden Massage",
      tag: "Unique Experience",
      rating: "★★★★★",
      area: "Outskirts of Ao Nang",
      vibe: "Open-air bamboo huts in jungle",
      why: "The most unusual massage in Krabi — outdoor 'sala' (bamboo hut) treatments surrounded by garden, fireflies at dusk, the cicadas as your soundtrack. Free pickup from Ao Nang.",
      cost: "Mid (550 THB / 2 hr combo)",
      tip: "Book the dusk slot for the firefly experience. WhatsApp them to arrange pickup.",
    },
    {
      name: "Le Panan Spa (your hotel!)",
      tag: "Onsite Convenience",
      rating: "★★★★½",
      area: "Panan Krabi Resort",
      vibe: "Walk down to your room after",
      why: "Your hotel's onsite spa — solid Thai, oil, hot stone, foot, herbal. No travel needed. Most convenient if you're tired or jet-lagged.",
      cost: "Mid (1,000–1,500 THB)",
      tip: "Book a slot via reception in the morning. Sometimes hotel-guest discounts apply.",
    },
    {
      name: "Let's Relax Spa (Wake Up hotel)",
      tag: "Chain Reliable",
      rating: "★★★★½",
      area: "Wake Up Hotel, Ao Nang",
      vibe: "Premium spa chain",
      why: "Thailand's most trusted spa chain. Predictable quality if you're not feeling adventurous. Aromatherapy and signature Thai are the safe bets.",
      cost: "Mid-high (1,200–2,500 THB)",
      tip: "Book online for 10–15% off at letsrelaxspa.com",
    },
    {
      name: "NewLife Massage",
      tag: "Budget Pick",
      rating: "★★★★",
      area: "Ao Nang Beach (near 7-Eleven)",
      vibe: "No-frills, locals' choice",
      why: "Reddit and TripAdvisor's secret weapon. Great value Thai massage from skilled therapists like Fon. Perfect for a quick fix.",
      cost: "Low (250–400 THB)",
      tip: "Walk-in only. The aloe vera massage is amazing if you got sunburn at Hong.",
    },
  ],

  shopping: [
    {
      name: "Big C Krabi",
      tag: "Souvenir Mothership",
      rating: "★★★★★",
      area: "Krabi Town, Maharaj Rd",
      vibe: "Hypermart goldmine",
      why: "Cheapest Thai snacks, cooking pastes, beauty products. Far better prices than night markets or airport. Tax refund available on receipts ≥2,000 THB.",
      cost: "Budget: 800–1,500 THB hauls",
      tip: "Hit the supermarket level FIRST. Free cardboard boxes at checkout — pack souvenirs there to save luggage space.",
    },
    {
      name: "Krabi Walking Street Night Market",
      tag: "Crafts & Food",
      rating: "★★★★★",
      area: "Maharaj Soi 8, Krabi Town",
      vibe: "Fri-Sun nights only",
      why: "Local crafts, handmade soap, Thai textiles, street food, live music. Far better than the Ao Nang Landmark for unique gifts.",
      cost: "Per item: 50–500 THB",
      tip: "Bring small notes. Best after 6 PM when food stalls open. Try the kanom krok!",
    },
    {
      name: "Ao Nang Landmark Night Market",
      tag: "Convenience",
      rating: "★★★★",
      area: "Outside your hotel!",
      vibe: "Touristy but fun",
      why: "Right at Panan's doorstep. Skip the cheap T-shirts (better at Big C) and focus on food + fisherman pants + sarongs.",
      cost: "Per item: 100–800 THB",
      tip: "Bargain hard — start at 50% of asking price. Walk away if too high; they'll often follow.",
    },
    {
      name: "7-Eleven (everywhere)",
      tag: "Snack Stockup",
      rating: "★★★★★",
      area: "All over Ao Nang",
      vibe: "24/7 lifesaver",
      why: "Iced Thai tea, sandwiches, cold drinks, sunscreen, basics — fixed prices, no haggling, AC paradise.",
      cost: "5–80 THB per item",
      tip: "Pre-airport snack stockup here vs at the airport (where prices triple).",
    },
  ],

  bigCBuys: [
    { item: "Tom Yum Goong instant noodles (MAMA)", why: "Iconic Thai souvenir. Stock up — way cheaper than back home.", icon: "cookie" },
    { item: "Roi Thai cooking sauces (Tom Yum, Green Curry, Massaman)", why: "Make authentic Thai dishes at home. ~50 THB each.", icon: "soup" },
    { item: "Goldgreen low-sugar dried mango", why: "The gold standard Thai dried mango. Premium gift.", icon: "leaf" },
    { item: "Tao Kae Noi seaweed snacks", why: "Crispy seaweed in Thai-exclusive flavors (tom yum, larb).", icon: "leaf" },
    { item: "Koh Kae coated peanuts (coconut, BBQ, wasabi)", why: "Addictive. Get a few flavors for variety.", icon: "cookie" },
    { item: "Bento squid snacks (spicy)", why: "Cult favorite. Get the spicy version — won't find at home.", icon: "flame" },
    { item: "Lay's Thai-exclusive flavors", why: "Mieng Kam, Hot Chili Squid, Nori Overload — not sold elsewhere.", icon: "cookie" },
    { item: "ChaTraMue Thai milk tea sachets", why: "The orange one is iconic. Make Thai milk tea at home.", icon: "coffee" },
    { item: "Pretz / Pocky Thai-exclusive flavors", why: "Larb, tom yum, durian — only in Thailand.", icon: "cookie" },
    { item: "Tiger Balm + green herbal balm", why: "Mosquito bites, sore muscles. Practical gift, locals' staple.", icon: "leaf" },
    { item: "Crispy chicken skin snacks (Salted egg / Original)", why: "If you've never had it, you're missing out. Big bag = ~159 THB.", icon: "cookie" },
    { item: "Coconut candy + dried longan", why: "Local treats at local prices.", icon: "leaf" },
  ],

  activities: [
    {
      name: "Hong Island day tour",
      tag: "ESSENTIAL",
      area: "Speedboat from Ao Nang",
      why: "Already in your itinerary. The headline experience. Book speedboat (faster, calmer in green season).",
      cost: "1,200–1,500 THB pp",
      tip: "Book through hotel concierge or Klook. Take seasickness pill 30 min before.",
    },
    {
      name: "Railay Beach + Phra Nang Cave",
      tag: "Half-Day",
      area: "Longtail from Ao Nang Beach",
      why: "Only reachable by boat. Phra Nang Cave Beach is breathtaking — clearest water on the mainland. Climbers' paradise.",
      cost: "100 THB longtail each way",
      tip: "Easy add-on if you have an extra few hours. Boats leave from Ao Nang Beach when full (~10 ppl).",
    },
    {
      name: "Ao Nang Monkey Trail",
      tag: "Free Hike",
      area: "South end of Ao Nang Beach",
      why: "Short jungle trail to secluded Pai Plong Beach (Centara's beach). 20-min walk, easy.",
      cost: "Free",
      tip: "Don't feed monkeys. Skip if your guides mention trail trash — was an issue recently.",
    },
    {
      name: "Muay Thai fight night",
      tag: "Authentic Local",
      area: "Krabi Boxing Stadium",
      why: "Live Muay Thai with locals + tourists. Wed/Fri/Sun nights only. Loud, intense, unforgettable.",
      cost: "1,000–1,800 THB / seat",
      tip: "Look for trucks driving with megaphones around 4 PM — they announce that night's fights.",
    },
    {
      name: "Krabi Hot Springs + Emerald Pool",
      tag: "Day Trip",
      area: "Klong Thom (45 min drive)",
      why: "Hot waterfall pools + Emerald Pool jungle swim. Very different from beaches — pure jungle vibes.",
      cost: "1,500–2,000 THB tour",
      tip: "Skip if it's raining (Emerald Pool turns murky).",
    },
    {
      name: "Tiger Cave Temple (Wat Tham Suea)",
      tag: "Adventure",
      area: "30 min from Ao Nang",
      why: "1,260 steps to a golden Buddha. The view is INSANE. Spiritual + physical challenge.",
      cost: "1,000 THB taxi round trip",
      tip: "Start by 8 AM to beat heat. Bring 2L water. Watch monkeys — they steal sunglasses.",
    },
    {
      name: "Sea kayaking at Ao Thalane",
      tag: "Active",
      area: "30 min from Ao Nang",
      why: "Kayak through mangrove tunnels and limestone caves. Quieter, slower than island hopping.",
      cost: "800–1,200 THB pp",
      tip: "Book the half-day morning tour — afternoon brings rain and mosquitoes.",
    },
  ],

  sunset: [
    { name: "REEVE Beach Club", area: "North end of Ao Nang Beach", why: "The trendy infinity-pool sunset spot. Cocktails are pricey but the vibe is the best on the strip." },
    { name: "The Last Fisherman", area: "South end of Ao Nang Beach", why: "Driftwood-built, toes-in-sand. Beach bar feels with cocktails and Thai snacks." },
    { name: "Hilltop Ao Nang", area: "Above the boxing gym", why: "Best 360° view in Ao Nang. Reserve for sunset; food is decent but go for the view." },
    { name: "Panan Rooftop Pool", area: "Your hotel!", why: "Free for guests, happy hour 5–7 PM. Quietest of the bunch." },
  ],

  scams: [
    { what: "Tuk-tuk 'special tour' at suspiciously low prices", do: "Always negotiate fixed price beforehand. Use Grab where possible — it has fixed app pricing." },
    { what: "Jet ski rentals charging for 'damage' on return", do: "Photograph EVERY scratch on the jet ski before paying. Better: skip jet skis entirely in Krabi — they're a known scam hub." },
    { what: "Fake gem 'government sale'", do: "There is NO government gem sale. Anyone telling you about one is running the scam. Walk away." },
    { what: "Overpriced 'host' restaurants on Soi Sunset", do: "Skip restaurants with pushy hosts pulling you in. The good places don't need to do that." },
    { what: "Beach-front menu prices double the normal", do: "Walk one block inland from Ao Nang Beach Road for honest prices." },
    { what: "Krabi-to-Phuket minivan scam (waiting for hours)", do: "Not your trip but FYI — book direct buses, not transfers, between cities." },
    { what: "Skim-rigged ATMs", do: "Use ATMs INSIDE bank branches or 7-Eleven (covered cameras). Avoid standalone ATMs at night." },
  ],

  hacks: [
    { tip: "Send your watch back 1 hour on landing", icon: "globe", detail: "Krabi is GMT+7, Malaysia is GMT+8. Your phone updates automatically; your watch doesn't." },
    { tip: "Buy SIM/eSIM at the airport", icon: "wifi", detail: "AIS Traveller SIM 8-day unlimited ~299 THB. Cheaper at airport than in town. Or pre-buy Airalo eSIM (~$8 for 5GB)." },
    { tip: "Withdraw THB at airport ATM (max amount)", icon: "money", detail: "Every ATM charges 220 THB fee regardless of amount. Withdraw the max (20,000 THB) to amortize the fee." },
    { tip: "Use Grab in Krabi Town, songthaew in Ao Nang", icon: "bus", detail: "Grab works well in Krabi Town. In Ao Nang, songthaews are 1/3 the price for short rides." },
    { tip: "Take seasickness pill 30 min BEFORE Hong tour", icon: "pill", detail: "Even if you're not normally seasick, June seas can be choppy. Stugeron or Bonine. Ginger candy as backup." },
    { tip: "Book Hong Island via hotel concierge", icon: "ticket", detail: "Same price as Klook/GetYourGuide but hotel handles cancellations and pickup confirmation." },
    { tip: "Always say 'mai pet' (not spicy)", icon: "flame", detail: "Thai 'mild' is your hot. 'Mai pet' = no spicy. 'Pet nit noi' = a little spicy. 'Pet mak' = death." },
    { tip: "Pre-airport: stockup snacks at 7-Eleven, not airport", icon: "shop", detail: "Airport prices are 2–3× normal. Buy water, snacks, gum at any 7-Eleven before heading to KBV." },
    { tip: "Use the Big C cardboard boxes for souvenirs", icon: "gift", detail: "Free at checkout. Pack snacks/souvenirs in them and check as luggage — saves carry-on space." },
    { tip: "Reef-safe sunscreen only", icon: "leaf", detail: "Thailand BANS regular sunscreens at marine parks. Hong Island can fine you. Look for 'reef safe' / zinc oxide / titanium dioxide." },
    { tip: "Tip 50–100 THB at massage / restaurants", icon: "heart", detail: "Not required but appreciated. Round up bills. For amazing massage: 100 THB tip = a lot in Thailand." },
    { tip: "Don't drink tap water — even brushing teeth", icon: "water", detail: "Bottled water is 10–20 THB everywhere. Use it for toothbrushing too." },
    { tip: "Carry tissue/toilet paper", icon: "info", detail: "Many public/market toilets don't provide it. Some charge 5 THB to use." },
    { tip: "Dress modest at temples — no shoulders/knees", icon: "shirt", detail: "Wat Kaew Korawaram is strict. Sarongs available at entrance for ~50 THB if needed." },
    { tip: "Smile, say 'sawat-dee', say 'kop khun'", icon: "heart", detail: "Thais are generally friendly and forgiving — basic politeness goes very far. A smile fixes most awkward moments." },
    { tip: "Don't step on Thai currency", icon: "money", detail: "It bears the King's image. Stepping on it is technically a criminal offense (lèse-majesté laws). Pick up dropped coins." },
  ],

  avoid: [
    "DON'T do the 4-Island Tour during peak hours — it's a circus. If you must, book private longtail at 7 AM.",
    "DON'T eat at Soi Sunset 'seafood street' — overpriced glorified alley. Walk further to Nopparat Thara.",
    "DON'T rent jet skis. Krabi's jet ski scam is well-documented.",
    "DON'T buy gems, ANY gems, from anyone on the street.",
    "DON'T take elephant tourism rides (rideable elephant attractions are unethical). Visit Krabi Elephant Sanctuary instead — observation only.",
    "DON'T flash large THB notes at markets. Pay with small bills.",
    "DON'T touch monks (especially women). Don't sit higher than them.",
    "DON'T trust 'highly-rated' restaurants only — some pay for reviews. Cross-check Google + TripAdvisor.",
  ],
};

const iconMap = {
  plane: Plane, takeoff: PlaneTakeoff, landing: PlaneLanding,
  hotel: Hotel, beach: Waves, food: UtensilsCrossed, market: ShoppingBag,
  spa: Sparkles, boat: Anchor, anchor: Anchor, view: Camera, shop: ShoppingBag,
  bus: Bus, coffee: Coffee, sunrise: Sunrise, moon: Moon,
  footprints: Footprints, ship: Ship, fish: Waves, mountain: Mountain,
  temple: Star, luggage: Luggage,
};

const weatherIcon = { sun: Sun, cloud: Cloud, rain: CloudRain };

const catIcon = {
  Essentials: KeyRound, Money: Banknote, "Beach & Water": Waves,
  Clothes: Shirt, Toiletries: Bath, Tech: Plug, Health: Pill, Extras: Backpack,
};

// ---------- Router ----------
const RouterCtx = createContext({ route: "trip", go: () => {} });
const useRouter = () => useContext(RouterCtx);

function useHashRoute() {
  const [route, setRoute] = useState(() =>
    typeof window !== "undefined" && window.location.hash
      ? window.location.hash.slice(1) : "trip"
  );
  useEffect(() => {
    const onHash = () =>
      setRoute(window.location.hash ? window.location.hash.slice(1) : "trip");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = (r) => { window.location.hash = r; };
  return { route, go };
}

// ---------- App ----------
export default function App() {
  const router = useHashRoute();
  return (
    <RouterCtx.Provider value={router}>
      <div
        style={{
          minHeight: "100vh",
          background: `linear-gradient(180deg, ${palette.paper} 0%, ${palette.mist} 100%)`,
          fontFamily: "'Sora', system-ui, sans-serif",
          color: palette.ink,
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Sora:wght@100;200;300;400;500;600;700;800&display=swap');
          * { box-sizing: border-box; font-family: 'Sora', system-ui, sans-serif; }
          body { margin: 0; }
          .scroll-x { scrollbar-width: none; }
          .scroll-x::-webkit-scrollbar { display: none; }
          @keyframes wave { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-4px);} }
          .wave { animation: wave 3s ease-in-out infinite; }
          @keyframes pulse-ring {
            0% { transform: scale(0.95); opacity: 0.7; }
            70% { transform: scale(1.4); opacity: 0; }
            100% { transform: scale(0.95); opacity: 0; }
          }
          .pulse-ring { position: relative; }
          .pulse-ring::after {
            content: ''; position: absolute; inset: 0; border-radius: 50%;
            background: ${palette.lagoon};
            animation: pulse-ring 1.2s ease-out infinite;
            z-index: -1;
          }
          .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
          .card-hover:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(11,42,51,0.12); }
          .tab-btn { transition: all 0.2s ease; }
          .check-pop { transition: transform 0.15s ease; }
          .check-pop:active { transform: scale(0.92); }
          .img-cover { object-fit: cover; width: 100%; height: 100%; display: block; }
          .fade-bottom::after {
            content: ''; position: absolute; inset: 0;
            background: linear-gradient(180deg, transparent 0%, transparent 40%, rgba(11,42,51,0.85) 100%);
            pointer-events: none;
          }
        `}</style>
        <Header />
        <Nav />
        <main style={{ maxWidth: 880, margin: "0 auto", padding: "0 20px 80px" }}>
          {router.route === "trip" && <TripView />}
          {router.route === "tips" && <TipsView />}
          {router.route === "packing" && <PackingView />}
          {router.route === "budget" && <BudgetView />}
          {router.route === "phrases" && <PhrasesView />}
        </main>
        <Footer />
      </div>
    </RouterCtx.Provider>
  );
}

// ---------- Header ----------
function Header() {
  return (
    <header
      style={{
        background: `linear-gradient(135deg, ${palette.deep} 0%, ${palette.sea} 100%)`,
        color: palette.paper,
        padding: "32px 20px 28px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <svg viewBox="0 0 800 100" preserveAspectRatio="none"
        style={{ position: "absolute", bottom: -1, left: 0, right: 0, width: "100%", height: 60, opacity: 0.15 }}>
        <path d="M0,100 L0,60 L60,40 L90,55 L130,30 L170,50 L210,25 L260,55 L310,35 L360,60 L420,30 L470,55 L520,40 L580,65 L640,35 L700,55 L750,40 L800,55 L800,100 Z" fill={palette.paper} />
      </svg>
      <div style={{ maxWidth: 880, margin: "0 auto", position: "relative" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.25em", opacity: 0.7, marginBottom: 8, fontWeight: 500 }}>
          JUN 20 — JUN 23 · 2026
        </div>
        <h1 style={{ margin: 0, fontSize: "clamp(38px, 7vw, 56px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
          {trip.title}
        </h1>
        <div style={{ marginTop: 10, fontSize: 14, opacity: 0.85, letterSpacing: "0.02em", fontWeight: 400 }}>
          {trip.subtitle}
        </div>
        <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }}>
          <HeaderPill icon={<PlaneTakeoff size={13} />} label={trip.flights.out.label} sub={trip.flights.out.depart} />
          <HeaderPill icon={<Hotel size={13} />} label="Panan Krabi" sub="Ao Nang" />
          <HeaderPill icon={<PlaneLanding size={13} />} label={trip.flights.back.label} sub={trip.flights.back.depart} />
        </div>
      </div>
    </header>
  );
}

function HeaderPill({ icon, label, sub }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "8px 14px",
      background: "rgba(255,255,255,0.12)",
      borderRadius: 999,
      border: "1px solid rgba(255,255,255,0.2)",
      backdropFilter: "blur(6px)",
    }}>
      <span style={{ display: "flex", color: palette.lagoon }}>{icon}</span>
      <span style={{ fontWeight: 600 }}>{label}</span>
      <span style={{ opacity: 0.7, fontWeight: 400 }}>· {sub}</span>
    </div>
  );
}

// ---------- Nav ----------
function Nav() {
  const { route, go } = useRouter();
  const tabs = [
    { id: "trip", label: "Itinerary", icon: <MapPin size={15} /> },
    { id: "tips", label: "Tips", icon: <Lightbulb size={15} /> },
    { id: "packing", label: "Packing", icon: <Luggage size={15} /> },
    { id: "budget", label: "Budget", icon: <Wallet size={15} /> },
    { id: "phrases", label: "Thai", icon: <Languages size={15} /> },
  ];
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 10,
      background: palette.paper,
      borderBottom: `1px solid ${palette.mist}`,
      boxShadow: "0 2px 10px rgba(11,42,51,0.04)",
    }}>
      <div className="scroll-x" style={{
        maxWidth: 880, margin: "0 auto",
        display: "flex", gap: 4,
        padding: "10px 16px", overflowX: "auto",
      }}>
        {tabs.map((t) => {
          const active = route === t.id;
          return (
            <button key={t.id} onClick={() => go(t.id)} className="tab-btn"
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "10px 16px",
                background: active ? palette.ink : "transparent",
                color: active ? palette.paper : palette.cliff,
                border: "none", borderRadius: 999,
                fontSize: 13, fontWeight: 600,
                cursor: "pointer", whiteSpace: "nowrap",
              }}>
              {t.icon}{t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

// ---------- Trip view ----------
function TripView() {
  const [activeDay, setActiveDay] = useState(1);
  const [done, setDone] = useState({});

  useEffect(() => {
    (async () => {
      const stored = await safeGet("krabi:done");
      if (stored) setDone(stored);
    })();
  }, []);

  const toggle = (id) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    safeSet("krabi:done", next);
  };

  const day = days.find((d) => d.id === activeDay);
  const completedCount = day.items.filter((i) => done[i.id]).length;
  const progress = (completedCount / day.items.length) * 100;
  const WIcon = weatherIcon[day.weather.icon] || Sun;

  return (
    <section style={{ paddingTop: 28 }}>
      {/* Day tabs */}
      <div className="scroll-x" style={{
        display: "flex", gap: 10, overflowX: "auto",
        paddingBottom: 8, marginBottom: 20,
      }}>
        {days.map((d) => {
          const active = activeDay === d.id;
          return (
            <button key={d.id} onClick={() => setActiveDay(d.id)} className="card-hover"
              style={{
                flexShrink: 0, padding: "14px 18px",
                background: active ? palette.ink : "white",
                color: active ? palette.paper : palette.ink,
                border: `1.5px solid ${active ? palette.ink : palette.mist}`,
                borderRadius: 14, cursor: "pointer", textAlign: "left",
                minWidth: 130, fontFamily: "Sora, sans-serif",
              }}>
              <div style={{ fontSize: 10, letterSpacing: "0.2em", opacity: 0.7, marginBottom: 4, fontWeight: 600 }}>
                DAY {d.id}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{d.date}</div>
            </button>
          );
        })}
      </div>

      {/* Day hero image */}
      <div className="fade-bottom" style={{
        position: "relative", height: 200,
        borderRadius: 18, overflow: "hidden",
        marginBottom: 20, background: palette.mist,
      }}>
        <img src={day.image} alt={day.title} className="img-cover"
          onError={(e) => { e.target.style.display = 'none'; }} />
        <div style={{ position: "absolute", bottom: 16, left: 18, right: 18, color: "white", zIndex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", opacity: 0.85 }}>
            DAY {day.id} · {day.date.toUpperCase()}
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, marginTop: 2, letterSpacing: "-0.02em" }}>
            {day.title}
          </div>
        </div>
      </div>

      {/* Day stats card */}
      <div style={{
        background: "white", borderRadius: 18, padding: 20, marginBottom: 24,
        border: `1px solid ${palette.mist}`,
        boxShadow: "0 4px 16px rgba(11,42,51,0.04)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "8px 14px", background: palette.sand,
            borderRadius: 12, fontSize: 12,
          }}>
            <WIcon size={16} color={palette.sun} />
            <span style={{ fontWeight: 700 }}>{day.weather.hi}° / {day.weather.lo}°</span>
            <span style={{ opacity: 0.7, fontWeight: 400 }}>· {day.weather.note}</span>
          </div>
          <div style={{ fontSize: 12, color: palette.cliff, fontWeight: 600 }}>
            {completedCount} / {day.items.length} done · {Math.round(progress)}%
          </div>
        </div>
        <div style={{
          marginTop: 12, height: 6,
          background: palette.mist, borderRadius: 999, overflow: "hidden",
        }}>
          <div style={{
            height: "100%", width: `${progress}%`,
            background: `linear-gradient(90deg, ${palette.lagoon}, ${palette.sea})`,
            transition: "width 0.4s ease",
          }} />
        </div>
      </div>

      {/* Timeline */}
      <div style={{ position: "relative" }}>
        {day.items.map((item, idx) => (
          <TimelineItem key={item.id} item={item}
            isLast={idx === day.items.length - 1}
            done={!!done[item.id]} onToggle={() => toggle(item.id)} />
        ))}
      </div>
    </section>
  );
}

function TimelineItem({ item, isLast, done, onToggle }) {
  const Icon = iconMap[item.icon] || MapPin;
  return (
    <div style={{ display: "flex", gap: 16, position: "relative" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 6 }}>
        <button onClick={onToggle} className="check-pop"
          style={{
            width: 38, height: 38, borderRadius: "50%",
            border: `2px solid ${done ? palette.sea : palette.mist}`,
            background: done ? palette.sea : "white",
            color: done ? "white" : palette.cliff,
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0, zIndex: 1,
            boxShadow: done ? `0 4px 12px ${palette.sea}40` : "none",
            transition: "all 0.3s ease",
          }}>
          {done ? <CheckCircle2 size={18} /> : <Icon size={16} />}
        </button>
        {!isLast && (
          <div style={{
            width: 2, flex: 1,
            background: done ? palette.sea : palette.mist,
            marginTop: 4, minHeight: 30,
            transition: "background 0.3s ease",
          }} />
        )}
      </div>

      <div style={{ flex: 1, paddingBottom: 24 }}>
        <div className="card-hover" style={{
          background: "white", borderRadius: 14,
          padding: "16px 18px",
          border: `1px solid ${palette.mist}`,
          opacity: done ? 0.6 : 1,
          transition: "opacity 0.3s ease",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
            <h3 style={{
              margin: 0, fontSize: 15, fontWeight: 700,
              color: palette.ink,
              textDecoration: done ? "line-through" : "none",
              letterSpacing: "-0.01em",
            }}>{item.title}</h3>
            <span style={{
              fontSize: 11, color: palette.sea,
              fontWeight: 700, whiteSpace: "nowrap",
              letterSpacing: "0.05em",
            }}>{item.time}</span>
          </div>
          <p style={{
            margin: 0, fontSize: 13,
            color: palette.cliff, lineHeight: 1.55, fontWeight: 400,
          }}>{item.detail}</p>
          {item.tip && (
            <div style={{
              marginTop: 10, padding: "8px 12px",
              background: palette.sand,
              borderLeft: `3px solid ${palette.sun}`,
              borderRadius: 6, fontSize: 12,
              color: palette.ink,
              display: "flex", gap: 8, lineHeight: 1.5, fontWeight: 400,
            }}>
              <Info size={14} style={{ flexShrink: 0, marginTop: 2, color: palette.sun }} />
              <span><strong style={{ fontWeight: 700 }}>Tip:</strong> {item.tip}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Packing ----------
function PackingView() {
  const [packed, setPacked] = useState({});

  useEffect(() => {
    (async () => {
      const stored = await safeGet("krabi:packed");
      if (stored) setPacked(stored);
    })();
  }, []);

  const toggle = (id) => {
    const next = { ...packed, [id]: !packed[id] };
    setPacked(next);
    safeSet("krabi:packed", next);
  };

  const cats = useMemo(() => {
    const grouped = {};
    packing.forEach((p) => {
      if (!grouped[p.cat]) grouped[p.cat] = [];
      grouped[p.cat].push(p);
    });
    return grouped;
  }, []);

  const total = packing.length;
  const done = Object.values(packed).filter(Boolean).length;
  const pct = Math.round((done / total) * 100);

  return (
    <section style={{ paddingTop: 28 }}>
      <SectionHeader eyebrow="GET READY" title="Packing List"
        subtitle={`${done} of ${total} packed · ${pct}%`} />

      <div style={{ marginBottom: 28, height: 8, background: palette.mist, borderRadius: 999, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: `linear-gradient(90deg, ${palette.lagoon}, ${palette.sea})`,
          transition: "width 0.4s ease",
        }} />
      </div>

      {Object.entries(cats).map(([cat, items]) => {
        const CatIcon = catIcon[cat] || Luggage;
        const catDone = items.filter((i) => packed[i.id]).length;
        return (
          <div key={cat} style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 12px" }}>
              <CatIcon size={14} color={palette.sea} />
              <h3 style={{
                fontSize: 11, letterSpacing: "0.25em",
                color: palette.sea, margin: 0, fontWeight: 700,
              }}>{cat.toUpperCase()}</h3>
              <span style={{
                fontSize: 11, color: palette.cliff,
                fontWeight: 600, marginLeft: "auto",
              }}>{catDone}/{items.length}</span>
            </div>
            <div style={{
              background: "white", borderRadius: 14,
              border: `1px solid ${palette.mist}`,
              overflow: "hidden",
            }}>
              {items.map((it, i) => (
                <button key={it.id} onClick={() => toggle(it.id)} className="check-pop"
                  style={{
                    width: "100%",
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "14px 16px",
                    background: "transparent", border: "none",
                    borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
                    cursor: "pointer", textAlign: "left",
                    fontSize: 14,
                    color: packed[it.id] ? palette.cliff : palette.ink,
                    textDecoration: packed[it.id] ? "line-through" : "none",
                    opacity: packed[it.id] ? 0.55 : 1,
                    fontFamily: "Sora, sans-serif", fontWeight: 400,
                  }}>
                  {packed[it.id] ? <CheckCircle2 size={18} color={palette.sea} /> : <Circle size={18} color={palette.mist} />}
                  {it.item}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

// ---------- Budget ----------
function BudgetView() {
  const total = budget.reduce((s, b) => s + b.est, 0);
  const myr = (total / 7.6).toFixed(0);
  const usd = (total / 33).toFixed(0);
  const myrPP = (total / 7.6 / 2).toFixed(0);

  const targetTHB = 10640; // RM 1,400 = THB 10,640
  const overBy = total - targetTHB;
  const onBudget = total <= targetTHB;

  const cats = useMemo(() => {
    const grouped = {};
    budget.forEach((b) => {
      if (!grouped[b.cat]) grouped[b.cat] = { items: [], sum: 0 };
      grouped[b.cat].items.push(b);
      grouped[b.cat].sum += b.est;
    });
    return grouped;
  }, []);

  return (
    <section style={{ paddingTop: 28 }}>
      <SectionHeader eyebrow="ESTIMATE" title="Budget"
        subtitle="Total for 2 people, in Thai Baht" />

      <div style={{
        background: `linear-gradient(135deg, ${palette.deep}, ${palette.sea})`,
        color: palette.paper, borderRadius: 18, padding: 24,
        marginBottom: 16, boxShadow: "0 8px 24px rgba(14,58,71,0.2)",
      }}>
        <div style={{ fontSize: 11, letterSpacing: "0.25em", opacity: 0.7, fontWeight: 600 }}>
          ESTIMATED TOTAL · 2 PAX
        </div>
        <div style={{
          fontSize: 48, fontWeight: 700,
          letterSpacing: "-0.03em",
          margin: "8px 0 0", lineHeight: 1,
        }}>
          ฿ {total.toLocaleString()}
        </div>
        <div style={{ fontSize: 13, opacity: 0.85, marginTop: 10, fontWeight: 400 }}>
          ≈ RM {myr} total · RM {myrPP} per person · ≈ US$ {usd}
        </div>
      </div>

      <div style={{
        background: onBudget ? "#E8F4ED" : "#FDECE6",
        border: `1px solid ${onBudget ? "#86C7A0" : "#F0B299"}`,
        borderRadius: 14, padding: 16, marginBottom: 28,
        fontSize: 13, color: palette.ink, lineHeight: 1.55,
      }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          Your target: RM 1,400 (RM 700 × 2 pax) ≈ ฿ {targetTHB.toLocaleString()}
        </div>
        {onBudget ? (
          <span>
            ✓ You're <strong>under budget</strong> by ฿ {(targetTHB - total).toLocaleString()} (~RM {((targetTHB - total) / 7.6).toFixed(0)}). Wiggle room for one fancy dinner or extra spa session.
          </span>
        ) : (
          <span>
            ⚠ Estimate is <strong>over by ฿ {overBy.toLocaleString()}</strong> (~RM {(overBy / 7.6).toFixed(0)}). To trim: skip 1 spa session (-฿2,400), choose foot massages over Le Panan (-฿1,400), or book a longtail boat instead of speedboat for Hong Island (-฿800).
          </span>
        )}
      </div>

      {Object.entries(cats).map(([cat, { items, sum }]) => (
        <div key={cat} style={{ marginBottom: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
            <h3 style={{
              fontSize: 11, letterSpacing: "0.25em",
              color: palette.sea, margin: 0, fontWeight: 700,
            }}>{cat.toUpperCase()}</h3>
            <span style={{ fontSize: 13, color: palette.ink, fontWeight: 700 }}>
              ฿ {sum.toLocaleString()}
            </span>
          </div>
          <div style={{
            background: "white", borderRadius: 14,
            border: `1px solid ${palette.mist}`, overflow: "hidden",
          }}>
            {items.map((it, i) => (
              <div key={it.id} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "13px 16px",
                borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
                fontSize: 13,
              }}>
                <span style={{ color: palette.ink, fontWeight: 400 }}>{it.item}</span>
                <span style={{ color: palette.cliff, fontWeight: 700, letterSpacing: "0.02em" }}>
                  ฿ {it.est.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{
        marginTop: 28, padding: 16,
        background: palette.sand, borderRadius: 12,
        fontSize: 12, color: palette.cliff,
        lineHeight: 1.6, fontWeight: 400,
      }}>
        <strong style={{ fontWeight: 700 }}>Money-saving moves:</strong> Take the airport shared minivan (-฿200), skip the speedboat for a longtail tour (-฿800), share large dishes family-style at dinner, drink at 7-Eleven not bars (Chang beer 50 vs 150 THB), and load up on Big C snacks instead of restaurant breakfasts.
      </div>
    </section>
  );
}

// ---------- Phrases (with audio!) ----------
function PhrasesView() {
  const [speaking, setSpeaking] = useState(null);
  const [voicesReady, setVoicesReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const load = () => setVoicesReady(true);
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }, []);

  const speak = (text, id) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Sorry, your browser doesn't support audio playback. Try Chrome or Safari.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "th-TH";
    u.rate = 0.85;
    u.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const thaiVoice = voices.find((v) => v.lang && v.lang.startsWith("th"));
    if (thaiVoice) u.voice = thaiVoice;

    u.onstart = () => setSpeaking(id);
    u.onend = () => setSpeaking(null);
    u.onerror = () => setSpeaking(null);
    window.speechSynthesis.speak(u);
  };

  return (
    <section style={{ paddingTop: 28 }}>
      <SectionHeader eyebrow="LOCAL TONGUE" title="Thai Cheat Sheet"
        subtitle="Tap the speaker icon to hear the pronunciation" />

      <div style={{
        background: "white", borderRadius: 14,
        border: `1px solid ${palette.mist}`,
        overflow: "hidden", marginBottom: 28,
      }}>
        {phrases.map((p, i) => {
          const isPlaying = speaking === p.roman;
          return (
            <div key={p.roman} style={{
              padding: "16px 18px",
              borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
              display: "flex", alignItems: "center", gap: 14,
            }}>
              <button onClick={() => speak(p.th, p.roman)}
                aria-label={`Pronounce ${p.en}`}
                className={isPlaying ? "pulse-ring" : ""}
                style={{
                  width: 44, height: 44, borderRadius: "50%",
                  border: "none",
                  background: isPlaying
                    ? `linear-gradient(135deg, ${palette.sea}, ${palette.lagoon})`
                    : palette.sand,
                  color: isPlaying ? "white" : palette.sea,
                  cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.2s ease",
                  boxShadow: isPlaying ? `0 4px 12px ${palette.sea}55` : "none",
                }}>
                <Volume2 size={18} />
              </button>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 12, color: palette.cliff,
                  fontWeight: 600, marginBottom: 2,
                }}>{p.en}</div>
                <div style={{
                  fontSize: 20, color: palette.deep,
                  fontWeight: 700, letterSpacing: "-0.01em",
                  lineHeight: 1.2,
                }}>{p.th}</div>
                {p.note && (
                  <div style={{
                    fontSize: 11, color: palette.cliff,
                    marginTop: 4, fontStyle: "italic", fontWeight: 400,
                  }}>{p.note}</div>
                )}
              </div>
              <div style={{
                fontSize: 12, color: palette.sea,
                background: palette.sand,
                padding: "6px 12px", borderRadius: 8,
                fontWeight: 700, whiteSpace: "nowrap",
                letterSpacing: "0.02em",
              }}>{p.roman}</div>
            </div>
          );
        })}
      </div>

      {!voicesReady && (
        <div style={{
          padding: 12, background: palette.sand, borderRadius: 10,
          fontSize: 12, color: palette.cliff,
          marginBottom: 28, fontWeight: 400,
        }}>
          <Info size={13} style={{ display: "inline", marginRight: 6, verticalAlign: "middle" }} />
          Audio uses your device's text-to-speech. For best Thai pronunciation, use Chrome or Safari with a Thai language pack installed.
        </div>
      )}

      <SectionHeader eyebrow="GOOD TO KNOW" title="Quick Tips" />
      <div style={{
        background: "white", borderRadius: 14,
        border: `1px solid ${palette.mist}`,
        padding: "20px 22px",
      }}>
        {[
          ["Currency", "Thai Baht (฿). 1 RM ≈ 7.6 THB. ATMs everywhere; ~220 THB withdrawal fee — withdraw max."],
          ["SIM", "AIS Traveller SIM 8-day ~299 THB. Buy at airport. Or eSIM via Airalo before flying."],
          ["Transport", "Songthaew (white pickup) is the local bus — ~40–60 THB anywhere in Ao Nang. Grab works in Krabi Town."],
          ["Tipping", "Not required, but rounding up or 20–50 THB at restaurants is appreciated."],
          ["Tap water", "Don't drink. Bottled water is everywhere, ~10–20 THB."],
          ["Bargaining", "Yes at markets, no at 7-Eleven/Big C. Smile, start at 60% of asking price."],
          ["Time zone", "GMT+7 — that's 1 hour BEHIND Malaysia. Set your watch back on landing."],
          ["Plug type", "Type A/B/C — your Malaysian 3-pin won't fit. Bring an adapter."],
        ].map(([k, v], i) => (
          <div key={k} style={{
            paddingTop: i === 0 ? 0 : 14,
            paddingBottom: 14,
            borderBottom: i < 7 ? `1px solid ${palette.mist}` : "none",
          }}>
            <div style={{
              fontSize: 10, letterSpacing: "0.25em",
              color: palette.sea, fontWeight: 700, marginBottom: 4,
            }}>{k.toUpperCase()}</div>
            <div style={{ fontSize: 13, color: palette.ink, lineHeight: 1.55, fontWeight: 400 }}>
              {v}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- Tips & Suggestions ----------
function TipsView() {
  const [section, setSection] = useState("eat");

  const sections = [
    { id: "eat", label: "Eat", icon: <UtensilsCrossed size={14} /> },
    { id: "spa", label: "Massage", icon: <Sparkles size={14} /> },
    { id: "shop", label: "Shop", icon: <ShoppingBag size={14} /> },
    { id: "do", label: "Activities", icon: <Mountain size={14} /> },
    { id: "sunset", label: "Sunset", icon: <Sun size={14} /> },
    { id: "hacks", label: "Hacks", icon: <Lightbulb size={14} /> },
    { id: "avoid", label: "Avoid", icon: <AlertTriangle size={14} /> },
  ];

  return (
    <section style={{ paddingTop: 28 }}>
      <SectionHeader
        eyebrow="DEEP-RESEARCHED"
        title="Tips & Suggestions"
        subtitle="Real recommendations from local guides, traveller reviews, and food blogs"
      />

      {/* Sub-nav */}
      <div className="scroll-x" style={{
        display: "flex", gap: 8, overflowX: "auto",
        paddingBottom: 8, marginBottom: 20,
      }}>
        {sections.map((s) => {
          const active = section === s.id;
          return (
            <button key={s.id} onClick={() => setSection(s.id)}
              style={{
                flexShrink: 0, padding: "8px 14px",
                background: active ? palette.sea : "white",
                color: active ? "white" : palette.cliff,
                border: `1px solid ${active ? palette.sea : palette.mist}`,
                borderRadius: 999,
                fontSize: 12, fontWeight: 600,
                cursor: "pointer", whiteSpace: "nowrap",
                fontFamily: "Sora, sans-serif",
                display: "flex", alignItems: "center", gap: 6,
                transition: "all 0.2s ease",
              }}>
              {s.icon}{s.label}
            </button>
          );
        })}
      </div>

      {section === "eat" && <EatSection />}
      {section === "spa" && <SpaSection />}
      {section === "shop" && <ShopSection />}
      {section === "do" && <ActivitiesSection />}
      {section === "sunset" && <SunsetSection />}
      {section === "hacks" && <HacksSection />}
      {section === "avoid" && <AvoidSection />}
    </section>
  );
}

function PlaceCard({ place, accent }) {
  return (
    <div style={{
      background: "white", borderRadius: 14,
      border: `1px solid ${palette.mist}`,
      padding: "16px 18px", marginBottom: 12,
      borderLeft: `4px solid ${accent || palette.sea}`,
    }} className="card-hover">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px" }}>
          <h3 style={{
            margin: 0, fontSize: 16, fontWeight: 700,
            color: palette.ink, letterSpacing: "-0.01em",
            lineHeight: 1.2,
          }}>{place.name}</h3>
          <div style={{ fontSize: 11, color: palette.cliff, marginTop: 2, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
            <MapPin size={11} />{place.area}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <span style={{
            fontSize: 10, padding: "3px 8px",
            background: palette.sand, color: palette.deep,
            borderRadius: 999, fontWeight: 700, letterSpacing: "0.05em",
          }}>{place.tag}</span>
          {place.rating && (
            <span style={{ fontSize: 11, color: palette.sun, fontWeight: 700 }}>
              {place.rating}
            </span>
          )}
        </div>
      </div>
      {place.vibe && (
        <div style={{ fontSize: 12, color: palette.sea, fontWeight: 600, marginBottom: 6, fontStyle: "italic" }}>
          {place.vibe}
        </div>
      )}
      <p style={{ margin: 0, fontSize: 13, color: palette.cliff, lineHeight: 1.55, fontWeight: 400 }}>
        {place.why}
      </p>
      {place.cost && (
        <div style={{ fontSize: 11, color: palette.cliff, marginTop: 8, fontWeight: 600 }}>
          <Wallet size={11} style={{ display: "inline", verticalAlign: "middle", marginRight: 4 }} />
          {place.cost}
        </div>
      )}
      {place.tip && (
        <div style={{
          marginTop: 10, padding: "8px 12px",
          background: palette.sand,
          borderLeft: `3px solid ${palette.sun}`,
          borderRadius: 6, fontSize: 12,
          color: palette.ink,
          display: "flex", gap: 8, lineHeight: 1.5, fontWeight: 400,
        }}>
          <Lightbulb size={14} style={{ flexShrink: 0, marginTop: 2, color: palette.sun }} />
          <span><strong style={{ fontWeight: 700 }}>Insider:</strong> {place.tip}</span>
        </div>
      )}
    </div>
  );
}

function EatSection() {
  return (
    <div>
      <SubHeader icon={<UtensilsCrossed size={14} />} text="WHERE TO EAT" />
      {suggestions.restaurants.map((r) => (
        <PlaceCard key={r.name} place={r} accent={palette.coral} />
      ))}
    </div>
  );
}

function SpaSection() {
  return (
    <div>
      <SubHeader icon={<Sparkles size={14} />} text="MASSAGE & SPA" />
      <p style={{
        fontSize: 13, color: palette.cliff, lineHeight: 1.55,
        marginBottom: 16, padding: "12px 14px",
        background: palette.sand, borderRadius: 10,
        fontWeight: 400,
      }}>
        Ao Nang has more massage shops per square meter than anywhere in southern Thailand. These are the standouts — from luxury spas to authentic local joints.
      </p>
      {suggestions.massage.map((m) => (
        <PlaceCard key={m.name} place={m} accent={palette.lagoon} />
      ))}
    </div>
  );
}

function ShopSection() {
  return (
    <div>
      <SubHeader icon={<ShoppingBag size={14} />} text="WHERE TO SHOP" />
      {suggestions.shopping.map((s) => (
        <PlaceCard key={s.name} place={s} accent={palette.sun} />
      ))}

      <SubHeader icon={<Gift size={14} />} text="MUST-BUY AT BIG C" />
      <div style={{
        background: "white", borderRadius: 14,
        border: `1px solid ${palette.mist}`,
        overflow: "hidden",
      }}>
        {suggestions.bigCBuys.map((b, i) => (
          <div key={b.item} style={{
            padding: "14px 16px",
            borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
            display: "flex", gap: 12, alignItems: "flex-start",
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: palette.sand,
              color: palette.coral,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <Cookie size={14} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: palette.ink, lineHeight: 1.3 }}>
                {b.item}
              </div>
              <div style={{ fontSize: 12, color: palette.cliff, marginTop: 3, lineHeight: 1.5, fontWeight: 400 }}>
                {b.why}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivitiesSection() {
  return (
    <div>
      <SubHeader icon={<Mountain size={14} />} text="THINGS TO DO" />
      {suggestions.activities.map((a) => (
        <PlaceCard key={a.name} place={a} accent={palette.sea} />
      ))}
    </div>
  );
}

function SunsetSection() {
  return (
    <div>
      <SubHeader icon={<Sun size={14} />} text="SUNSET SPOTS" />
      <p style={{
        fontSize: 13, color: palette.cliff, lineHeight: 1.55,
        marginBottom: 16, padding: "12px 14px",
        background: palette.sand, borderRadius: 10, fontWeight: 400,
      }}>
        Sunset in Krabi is around <strong>6:45 PM</strong>. Arrive 30 min early for the best seat. From most touristy to most chill:
      </p>
      {suggestions.sunset.map((s, i) => (
        <div key={s.name} style={{
          background: "white", borderRadius: 14,
          border: `1px solid ${palette.mist}`,
          padding: "16px 18px", marginBottom: 12,
        }} className="card-hover">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span style={{
              width: 24, height: 24, borderRadius: "50%",
              background: palette.sun, color: "white",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700,
            }}>{i + 1}</span>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: palette.ink }}>{s.name}</h3>
          </div>
          <div style={{ fontSize: 11, color: palette.cliff, marginBottom: 6, paddingLeft: 34, fontWeight: 500 }}>
            <MapPin size={11} style={{ display: "inline", verticalAlign: "middle", marginRight: 4 }} />
            {s.area}
          </div>
          <div style={{ fontSize: 13, color: palette.cliff, lineHeight: 1.55, paddingLeft: 34, fontWeight: 400 }}>
            {s.why}
          </div>
        </div>
      ))}
    </div>
  );
}

function HacksSection() {
  return (
    <div>
      <SubHeader icon={<Lightbulb size={14} />} text="LIFE HACKS" />
      <div style={{
        background: "white", borderRadius: 14,
        border: `1px solid ${palette.mist}`,
        overflow: "hidden",
      }}>
        {suggestions.hacks.map((h, i) => (
          <div key={h.tip} style={{
            padding: "14px 16px",
            borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
            display: "flex", gap: 12, alignItems: "flex-start",
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: `${palette.lagoon}20`,
              color: palette.sea,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <Lightbulb size={15} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: palette.ink, lineHeight: 1.3 }}>
                {h.tip}
              </div>
              <div style={{ fontSize: 12, color: palette.cliff, marginTop: 4, lineHeight: 1.55, fontWeight: 400 }}>
                {h.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AvoidSection() {
  return (
    <div>
      <SubHeader icon={<AlertTriangle size={14} />} text="SCAMS & TOURIST TRAPS" accent={palette.coral} />
      <div style={{
        background: "white", borderRadius: 14,
        border: `1px solid ${palette.mist}`,
        overflow: "hidden", marginBottom: 24,
      }}>
        {suggestions.scams.map((s, i) => (
          <div key={s.what} style={{
            padding: "14px 16px",
            borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
          }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 6 }}>
              <AlertTriangle size={15} color={palette.coral} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: palette.ink, lineHeight: 1.3 }}>
                {s.what}
              </div>
            </div>
            <div style={{ fontSize: 12, color: palette.cliff, marginLeft: 25, lineHeight: 1.55, fontWeight: 400 }}>
              <strong style={{ color: palette.sea, fontWeight: 700 }}>What to do:</strong> {s.do}
            </div>
          </div>
        ))}
      </div>

      <SubHeader icon={<ThumbsUp size={14} />} text="HARD DON'TS" />
      <div style={{
        background: "white", borderRadius: 14,
        border: `1px solid ${palette.mist}`,
        overflow: "hidden",
      }}>
        {suggestions.avoid.map((a, i) => (
          <div key={i} style={{
            padding: "13px 16px",
            borderTop: i === 0 ? "none" : `1px solid ${palette.mist}`,
            fontSize: 13, color: palette.ink, lineHeight: 1.55, fontWeight: 400,
            display: "flex", gap: 10, alignItems: "flex-start",
          }}>
            <Circle size={6} fill={palette.coral} stroke="none" style={{ flexShrink: 0, marginTop: 7 }} />
            <span>{a}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SubHeader({ icon, text, accent }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "20px 0 12px" }}>
      <span style={{ color: accent || palette.sea }}>{icon}</span>
      <h3 style={{
        fontSize: 11, letterSpacing: "0.25em",
        color: accent || palette.sea, margin: 0, fontWeight: 700,
      }}>{text}</h3>
    </div>
  );
}

// ---------- Helpers ----------
function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{
        fontSize: 11, letterSpacing: "0.3em",
        color: palette.sea, fontWeight: 700, marginBottom: 6,
      }}>{eyebrow}</div>
      <h2 style={{
        margin: 0, fontSize: 36, fontWeight: 700,
        letterSpacing: "-0.03em", color: palette.deep, lineHeight: 1.1,
      }}>{title}</h2>
      {subtitle && (
        <div style={{ fontSize: 13, color: palette.cliff, marginTop: 6, fontWeight: 400 }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer style={{
      textAlign: "center", padding: "24px 20px 40px", color: palette.cliff,
    }}>
      <div className="wave" style={{ display: "inline-block" }}>
        <Waves size={22} color={palette.lagoon} />
      </div>
      <div style={{
        fontSize: 10, letterSpacing: "0.25em",
        marginTop: 8, opacity: 0.6, fontWeight: 600,
      }}>
        SAFE TRAVELS · เที่ยวให้สนุก
      </div>
    </footer>
  );
}
