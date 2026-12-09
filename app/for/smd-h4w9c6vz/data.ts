// Sample data for the Studio Manasi Doshi demo. Every brand, outlet, person,
// review and number here is invented for the demo. No real brand, client or
// store is named. Nothing is sourced from Manasi's own client list.

export type BrandId = "tilmil" | "kadak" | "dhaan";

export const DIMS = ["Positioning", "Audience", "Tone", "Promise", "Pillars", "Logo", "Colour", "Type"] as const;
export const STRATEGY_DIMS = 5;

export type Brand = {
  id: BrandId;
  name: string;
  category: string;
  positioning: string;
  audience: string;
  tone: string;
  promise: string;
  pillars: string[];
  logo: string;
  colours: { name: string; hex: string }[];
  type: string;
  never: string[];
  // Words that show a caption is on-strategy (used by the caption check).
  promiseWords: string[];
  audienceWords: string[];
  pillarWords: string[][];
  display: "serif" | "black" | "sans";
};

export const BRANDS: Brand[] = [
  {
    id: "tilmil",
    name: "Tilmil",
    category: "Packaged snacks, FMCG",
    positioning: "The honest snack for the afternoon slump: sesame and millet, nothing hidden.",
    audience: "Working parents and office-goers, 25 to 40, metro and tier 1, who read labels.",
    tone: "Warm, plain-spoken, a little cheeky. Short sentences. No health claims, no shouting.",
    promise: "Real grain, real crunch, a label you can read in one breath.",
    pillars: ["Honest ingredients", "Everyday crunch", "Small-batch roots"],
    logo: "Seed mark top left. Clear space of one seed width. Never on busy photos.",
    colours: [
      { name: "Sesame cream", hex: "#F3E7CF" },
      { name: "Toasted brown", hex: "#5A3A1E" },
      { name: "Chilli red", hex: "#D2432A" },
    ],
    type: "Fraunces for headlines, Inter for body.",
    never: ["superfood", "detox", "guilt-free", "miracle", "best ever"],
    promiseWords: ["label", "ingredient", "grain", "crunch", "list", "breath", "real"],
    audienceWords: ["4pm", "afternoon", "office", "lunchbox", "desk", "slump", "kids", "tiffin"],
    pillarWords: [
      ["sesame", "millet", "jaggery", "ingredient", "honest", "nothing hidden"],
      ["crunch", "everyday", "snack"],
      ["small batch", "small-batch", "roots", "kitchen", "made in"],
    ],
    display: "serif",
  },
  {
    id: "kadak",
    name: "Kadak & Co.",
    category: "Chai cafes, F&B, 14 outlets",
    positioning: "The neighbourhood chai counter, done properly.",
    audience: "Students and early-career people, 18 to 30, who meet over chai.",
    tone: "Casual, light Hinglish, funny, never salesy.",
    promise: "A proper kadak cup in under four minutes, at every outlet, every time.",
    pillars: ["Proper chai", "Same cup everywhere", "Your neighbourhood spot"],
    logo: "Kettle mark. Always on the saffron or black field. Never stretched.",
    colours: [
      { name: "Kettle black", hex: "#1E1E1E" },
      { name: "Saffron", hex: "#F2A71B" },
      { name: "Milk", hex: "#FFF6E5" },
    ],
    type: "Archivo Black for headlines, Karla for body.",
    never: ["premium beverage", "kindly", "solutions", "world-class", "synergy"],
    promiseWords: ["four minutes", "4 minutes", "kadak", "every time", "proper"],
    audienceWords: ["yaar", "bro", "exam", "campus", "friends", "adda", "bunk", "hostel"],
    pillarWords: [
      ["chai", "kadak", "ginger", "elaichi", "proper"],
      ["every outlet", "same", "every time", "everywhere"],
      ["neighbourhood", "your", "gali", "nukkad", "local"],
    ],
    display: "black",
  },
  {
    id: "dhaan",
    name: "Dhaan Pantry",
    category: "D2C staples",
    positioning: "Staples from named farms, delivered like a subscription you forget about.",
    audience: "Urban households, 30 to 50, who plan the month's groceries ahead.",
    tone: "Calm, informative, respectful of the cook. No hype, no discount shouting.",
    promise: "Know the farm behind every bag.",
    pillars: ["Named farms", "Monthly ease", "Cook-first recipes"],
    logo: "Grain-head mark, centred above the name on packs, left on screens.",
    colours: [
      { name: "Paddy green", hex: "#3F6B3A" },
      { name: "Husk", hex: "#E8DDB5" },
      { name: "Field ink", hex: "#1F2A1C" },
    ],
    type: "Fraunces for headlines, DM Sans for body.",
    never: ["mega sale", "hurry", "limited stock", "flat 50%", "cheapest"],
    promiseWords: ["farm", "farmer", "grown", "village", "bag"],
    audienceWords: ["month", "household", "family", "kitchen", "plan"],
    pillarWords: [
      ["farm", "farmer", "grown", "named"],
      ["monthly", "subscription", "delivered", "every month"],
      ["recipe", "cook", "kitchen", "dal", "khichdi"],
    ],
    display: "serif",
  },
];

export type Asset = {
  id: string;
  brand: BrandId;
  kind: "Instagram post" | "Ad" | "Pack" | "Deck slide" | "Menu board" | "Recipe card";
  title: string;
  caption: string;
  look: { bg: string; fg: string; font: "brand" | "off"; mark: boolean };
  dims: number[];
  notes: { kind: "good" | "fix"; text: string }[];
};

export const ASSETS: Asset[] = [
  {
    id: "t1",
    brand: "tilmil",
    kind: "Instagram post",
    title: "Three ingredients. You can say them all.",
    caption: "Sesame, millet, jaggery. That is the whole list. Your 4pm crunch, sorted.",
    look: { bg: "#F3E7CF", fg: "#5A3A1E", font: "brand", mark: true },
    dims: [92, 88, 95, 90, 94, 96, 95, 92],
    notes: [
      { kind: "good", text: "The promise lands in the first line: a label you can say in one breath." },
      { kind: "good", text: "Tone is short, plain and a little cheeky, as the strategy asks." },
      { kind: "fix", text: "Small-batch roots is the quiet pillar here. One line on where it is made would round it out." },
    ],
  },
  {
    id: "t2",
    brand: "tilmil",
    kind: "Ad",
    title: "The superfood snack that detoxes your afternoon!!",
    caption: "India's BEST guilt-free superfood crunch! Detox your 4pm now!!!",
    look: { bg: "#27C46B", fg: "#FFFFFF", font: "off", mark: true },
    dims: [46, 40, 20, 34, 36, 82, 26, 30],
    notes: [
      { kind: "fix", text: "Uses superfood, detox and guilt-free. All three are on the never-say list. Say what is in the pack instead." },
      { kind: "fix", text: "Two exclamation marks in the headline and three in the caption. The tone is warm and plain, so it should be said at normal volume." },
      { kind: "fix", text: "The green is not in the palette (cream, brown, chilli red). Use the sesame cream field." },
      { kind: "fix", text: "Headline is not set in Fraunces. Swap the typeface back." },
      { kind: "good", text: "Seed mark is placed correctly, top left, with clear space." },
    ],
  },
  {
    id: "t3",
    brand: "tilmil",
    kind: "Pack",
    title: "Back of pack: Read this in one breath.",
    caption: "Sesame. Millet. Jaggery. Salt. That is all of it. Read it in one breath.",
    look: { bg: "#F3E7CF", fg: "#5A3A1E", font: "brand", mark: true },
    dims: [85, 80, 84, 90, 90, 68, 86, 88],
    notes: [
      { kind: "good", text: "The ingredient list stays short, which is the promise." },
      { kind: "fix", text: "Logo clear space on the right edge is under one seed width. Move the mark in by 4 mm." },
      { kind: "fix", text: "The small-batch line is missing. The third pillar does not appear on this panel." },
    ],
  },
  {
    id: "k1",
    brand: "kadak",
    kind: "Instagram post",
    title: "Chai is ready. Are you?",
    caption: "Exam kal hai? Chai aaj hai. Four minutes, kadak, at your nukkad outlet.",
    look: { bg: "#F2A71B", fg: "#1E1E1E", font: "brand", mark: true },
    dims: [90, 92, 94, 88, 84, 92, 95, 90],
    notes: [
      { kind: "good", text: "Casual, funny and light on the Hinglish, as the tone asks." },
      { kind: "good", text: "Speaks to students in exam season. The audience is right." },
      { kind: "fix", text: "Same cup everywhere is not shown. Add the all-outlets line to the next one." },
    ],
  },
  {
    id: "k2",
    brand: "kadak",
    kind: "Menu board",
    title: "New menu board, outlet 4",
    caption: "Kindly select your beverage. Premium beverage solutions, all day.",
    look: { bg: "#F26A1B", fg: "#1E1E1E", font: "brand", mark: true },
    dims: [64, 60, 30, 62, 66, 58, 40, 72],
    notes: [
      { kind: "fix", text: "Kindly and premium beverage are on the never-say list. The tone turns formal; it should sound like a friend." },
      { kind: "fix", text: "The orange here is #F26A1B. The palette saffron is #F2A71B. This is the same drift the outlets are repeating." },
      { kind: "fix", text: "Prices lead and the neighbourhood-spot pillar is absent. Add the outlet name and a local line." },
      { kind: "good", text: "Archivo Black is used correctly for the item names." },
    ],
  },
  {
    id: "k3",
    brand: "kadak",
    kind: "Deck slide",
    title: "Franchise partner deck: scale with us",
    caption: "World-class beverage solutions at scale. Join the Kadak network.",
    look: { bg: "#1E1E1E", fg: "#FFF6E5", font: "brand", mark: true },
    dims: [42, 34, 36, 44, 48, 86, 82, 76],
    notes: [
      { kind: "fix", text: "Reads like a generic franchise deck, far from a neighbourhood chai counter. World-class and solutions are on the never-say list." },
      { kind: "fix", text: "The audience here is a franchise partner, so the student brief does not fit. Tag this as partner-facing and it is checked against the partner brief." },
      { kind: "good", text: "Logo, colour and type are all correct." },
    ],
  },
  {
    id: "d1",
    brand: "dhaan",
    kind: "Instagram post",
    title: "Meet the farm behind this bag",
    caption: "This month's toor dal is grown by one family in a village near Latur. Their name is on the bag.",
    look: { bg: "#E8DDB5", fg: "#1F2A1C", font: "brand", mark: true },
    dims: [90, 86, 92, 94, 90, 90, 88, 92],
    notes: [
      { kind: "good", text: "Names the farm. That is the promise, said in one sentence." },
      { kind: "good", text: "Calm and informative, as the tone asks." },
      { kind: "fix", text: "Monthly ease is not mentioned. A line on next month's delivery would complete the set." },
    ],
  },
  {
    id: "d2",
    brand: "dhaan",
    kind: "Ad",
    title: "MEGA SALE: flat 50% off all staples",
    caption: "Hurry! Limited stock! Cheapest dal in town. Order now!!",
    look: { bg: "#E53935", fg: "#FFFFFF", font: "off", mark: false },
    dims: [30, 32, 14, 16, 20, 30, 18, 28],
    notes: [
      { kind: "fix", text: "Mega sale, hurry, limited stock and cheapest are all on the never-say list. The tone is calm; this shouts." },
      { kind: "fix", text: "No farm is named, so the promise is missing entirely." },
      { kind: "fix", text: "Red is not in the palette and the logo is absent. Use the husk field and the grain-head mark." },
    ],
  },
  {
    id: "d3",
    brand: "dhaan",
    kind: "Recipe card",
    title: "Khichdi for a slow Sunday",
    caption: "One cup moong from the Dewas farm, one cup rice, ghee, cumin. Twenty unhurried minutes.",
    look: { bg: "#E8DDB5", fg: "#3F6B3A", font: "brand", mark: true },
    dims: [86, 84, 90, 80, 88, 92, 90, 90],
    notes: [
      { kind: "good", text: "Cook-first recipes pillar, with the farm still named." },
      { kind: "fix", text: "Name the farmer as well as the place, to match the other posts." },
    ],
  },
];

export function assetScore(dims: number[]) {
  const s = dims.slice(0, STRATEGY_DIMS);
  const v = dims.slice(STRATEGY_DIMS);
  const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
  return Math.round(avg(s) * 0.7 + avg(v) * 0.3);
}

export type LogPost = { title: string; kind: string; day: string; score: number };

// Posts already tracked before the demo starts. Oldest first.
export const SEED_LOG: Record<BrandId, LogPost[]> = {
  tilmil: [
    { title: "Launch carousel", kind: "Instagram post", day: "Nov 3", score: 88 },
    { title: "Back to desk lunchbox reel", kind: "Instagram post", day: "Nov 6", score: 84 },
    { title: "Festive gift pack", kind: "Pack", day: "Nov 9", score: 79 },
    { title: "Marketplace banner", kind: "Ad", day: "Nov 12", score: 66 },
    { title: "Distributor flyer", kind: "Ad", day: "Nov 15", score: 61 },
    { title: "Jaggery explainer", kind: "Instagram post", day: "Nov 18", score: 90 },
    { title: "Retailer shelf strip", kind: "Pack", day: "Nov 21", score: 77 },
    { title: "Weekend promo", kind: "Ad", day: "Nov 24", score: 58 },
    { title: "Founder note", kind: "Instagram post", day: "Nov 27", score: 91 },
    { title: "Sampling stall banner", kind: "Ad", day: "Nov 30", score: 64 },
  ],
  kadak: [
    { title: "Opening week poster", kind: "Instagram post", day: "Nov 2", score: 91 },
    { title: "Exam special", kind: "Instagram post", day: "Nov 5", score: 89 },
    { title: "Outlet 2 board", kind: "Menu board", day: "Nov 8", score: 82 },
    { title: "Outlet 3 board", kind: "Menu board", day: "Nov 11", score: 74 },
    { title: "Cup sleeve v2", kind: "Pack", day: "Nov 14", score: 80 },
    { title: "Outlet 5 board", kind: "Menu board", day: "Nov 17", score: 69 },
    { title: "Weekend reel", kind: "Instagram post", day: "Nov 20", score: 93 },
    { title: "Outlet 6 board", kind: "Menu board", day: "Nov 23", score: 66 },
    { title: "Campus poster", kind: "Ad", day: "Nov 26", score: 85 },
    { title: "Outlet 7 board", kind: "Menu board", day: "Nov 29", score: 63 },
  ],
  dhaan: [
    { title: "Farm series 1", kind: "Instagram post", day: "Nov 4", score: 92 },
    { title: "Subscription explainer", kind: "Instagram post", day: "Nov 7", score: 88 },
    { title: "Festival offer", kind: "Ad", day: "Nov 10", score: 62 },
    { title: "Farm series 2", kind: "Instagram post", day: "Nov 13", score: 93 },
    { title: "Recipe card: dal", kind: "Recipe card", day: "Nov 16", score: 89 },
    { title: "Marketplace banner", kind: "Ad", day: "Nov 19", score: 70 },
    { title: "Farm series 3", kind: "Instagram post", day: "Nov 22", score: 91 },
    { title: "Pack refresh", kind: "Pack", day: "Nov 25", score: 86 },
    { title: "Recipe card: rice", kind: "Recipe card", day: "Nov 28", score: 90 },
    { title: "Weekend offer", kind: "Ad", day: "Nov 30", score: 66 },
  ],
};

export type Month = { m: string; avg: number; posts: number };
export const MONTHS: Record<BrandId, Month[]> = {
  tilmil: [
    { m: "Aug", avg: 64, posts: 12 },
    { m: "Sep", avg: 69, posts: 15 },
    { m: "Oct", avg: 73, posts: 18 },
    { m: "Nov", avg: 77, posts: 21 },
    { m: "Dec", avg: 81, posts: 9 },
  ],
  kadak: [
    { m: "Aug", avg: 82, posts: 10 },
    { m: "Sep", avg: 80, posts: 14 },
    { m: "Oct", avg: 76, posts: 19 },
    { m: "Nov", avg: 72, posts: 24 },
    { m: "Dec", avg: 70, posts: 11 },
  ],
  dhaan: [
    { m: "Aug", avg: 78, posts: 8 },
    { m: "Sep", avg: 80, posts: 11 },
    { m: "Oct", avg: 83, posts: 13 },
    { m: "Nov", avg: 84, posts: 16 },
    { m: "Dec", avg: 85, posts: 7 },
  ],
};

// Average per dimension in the latest month, in DIMS order.
export const LATEST_DIMS: Record<BrandId, number[]> = {
  tilmil: [84, 80, 78, 82, 79, 88, 70, 76],
  kadak: [78, 74, 68, 72, 70, 76, 56, 71],
  dhaan: [88, 84, 90, 88, 84, 86, 82, 85],
};

export const DRIFT: Record<BrandId, string> = {
  tilmil: "Paid ads and distributor flyers pull the score down. They lean on health words that are on the never-say list.",
  kadak: "Menu boards drift outlet by outlet. Each new board uses a more orange saffron than the palette.",
  dhaan: "Steady. Only discount ads fall below the line, and they all break the calm tone.",
};

export const CHECKLIST = [
  "Does the post say the brand promise, or clearly point to it?",
  "Would the audience in the strategy recognise themselves in it?",
  "Read it aloud. Does it sound like the tone words in the strategy?",
  "Does it show at least one pillar, and not contradict any?",
  "Is any word on the never-say list in the copy or the image?",
  "Is the logo the right version, with its clear space?",
  "Are the colours exactly the palette hex values, with no near matches?",
  "Are the typefaces the brand's own?",
  "Is it for a different audience, such as partners or staff? Then tag it, and check it against that brief.",
  "Would you be happy if this was the only thing someone saw from the brand this week?",
];

// ---------- Launch system ----------

export type Step = {
  id: string;
  track: "Digital" | "Physical";
  title: string;
  owner: string;
  due: number;
  done: boolean;
  proof: { photo: string; ok: boolean; reply: string; check: string; fix?: string };
};

export const LAUNCH: Record<"kadak" | "tilmil", { name: string; line: string; steps: Step[] }> = {
  kadak: {
    name: "Kadak & Co.",
    line: "14 chai outlets, new brand delivered on Day 0",
    steps: [
      { id: "k-d1", track: "Digital", title: "Website live with the new brand", owner: "Meera, web", due: 7, done: true, proof: { photo: "Home page", ok: true, reply: "Live. Link sent.", check: "Colours, type and logo match." } },
      { id: "k-d2", track: "Digital", title: "Instagram, Google Business and WhatsApp Business profiles", owner: "Karan, social", due: 9, done: true, proof: { photo: "Three profiles", ok: true, reply: "All three updated.", check: "Handle, bio and mark match." } },
      { id: "k-d3", track: "Digital", title: "Delivery app listings for all 14 outlets", owner: "Karan, social", due: 14, done: false, proof: { photo: "App listing", ok: true, reply: "Listings done for 14 of 14.", check: "Logo and cover match. Names correct." } },
      { id: "k-d4", track: "Digital", title: "Email signature and invoice template", owner: "Pooja, accounts", due: 12, done: true, proof: { photo: "Invoice", ok: true, reply: "Done.", check: "Matches the template." } },
      { id: "k-p1", track: "Physical", title: "Cups and sleeves at the printer", owner: "Imran, purchase", due: 15, done: false, proof: { photo: "Printer proof", ok: true, reply: "Proof is on my desk, sending a photo.", check: "Saffron #F2A71B, kettle mark clear. Approved." } },
      { id: "k-p2", track: "Physical", title: "Outlet signage, all 14 outlets", owner: "Ravi, operations", due: 21, done: false, proof: { photo: "Outlet 4 signage", ok: false, reply: "Outlet 4 sign is up. Photo attached.", check: "Saffron reads #F26A1B. The palette says #F2A71B.", fix: "Reprint request drafted for the sign maker, with the exact hex. Outlet 4 stays open until the new photo." } },
      { id: "k-p3", track: "Physical", title: "Menu boards", owner: "Ravi, operations", due: 24, done: false, proof: { photo: "Menu board", ok: true, reply: "Boards fixed at outlets 1 to 3.", check: "Tone and prices fine. Outlet name present." } },
      { id: "k-p4", track: "Physical", title: "Staff uniforms and aprons", owner: "Pooja, HR", due: 28, done: false, proof: { photo: "Team photo", ok: true, reply: "Team in the new aprons.", check: "Mark placement matches the guide." } },
      { id: "k-p5", track: "Physical", title: "Franchise partner kit", owner: "Imran, purchase", due: 30, done: false, proof: { photo: "Kit contents", ok: true, reply: "Kit packed.", check: "All eight items present." } },
      { id: "k-p6", track: "Physical", title: "Delivery bikes and bags", owner: "Ravi, operations", due: 35, done: false, proof: { photo: "Bike with decal", ok: true, reply: "First bike done.", check: "Decal size and position match." } },
    ],
  },
  tilmil: {
    name: "Tilmil",
    line: "A snack brand reaching shelves in three cities, delivered on Day 0",
    steps: [
      { id: "t-d1", track: "Digital", title: "Website and store live with the new brand", owner: "Meera, web", due: 8, done: true, proof: { photo: "Home page", ok: true, reply: "Live.", check: "Match." } },
      { id: "t-d2", track: "Digital", title: "Social profiles and WhatsApp catalogue", owner: "Karan, social", due: 10, done: true, proof: { photo: "Profiles", ok: true, reply: "Done.", check: "Match." } },
      { id: "t-d3", track: "Digital", title: "Marketplace listings, both marketplaces", owner: "Karan, social", due: 16, done: false, proof: { photo: "Listing", ok: true, reply: "Both listings updated.", check: "Pack shot is the new pack. Description is on tone." } },
      { id: "t-p1", track: "Physical", title: "Pack artwork at the printer", owner: "Imran, purchase", due: 14, done: false, proof: { photo: "Printer proof", ok: false, reply: "Proof received, photo attached.", check: "The cream prints greyer than the palette. Chilli red is correct.", fix: "Colour correction note drafted for the printer with the Pantone reference. Print waits for a new proof." } },
      { id: "t-p2", track: "Physical", title: "Shipper cartons", owner: "Imran, purchase", due: 20, done: false, proof: { photo: "Carton", ok: true, reply: "Cartons delivered to the warehouse.", check: "Mark and colour match." } },
      { id: "t-p3", track: "Physical", title: "Shelf strips and shelf-talkers", owner: "Ravi, sales", due: 24, done: false, proof: { photo: "Shelf", ok: true, reply: "Strips are up in 12 stores.", check: "Placement and colour match." } },
      { id: "t-p4", track: "Physical", title: "Distributor kit", owner: "Ravi, sales", due: 26, done: false, proof: { photo: "Kit", ok: true, reply: "Kits sent to 6 distributors.", check: "All items present." } },
      { id: "t-p5", track: "Physical", title: "Sales team uniforms and ID cards", owner: "Pooja, HR", due: 30, done: false, proof: { photo: "Team", ok: true, reply: "Done.", check: "Match." } },
      { id: "t-p6", track: "Physical", title: "Delivery vehicles", owner: "Ravi, sales", due: 36, done: false, proof: { photo: "Van", ok: true, reply: "First van done.", check: "Match." } },
    ],
  },
};

// ---------- Three more ideas ----------

export const SHELF = [
  { store: "Store 1, Andheri", state: "new", pct: 100, note: "All 12 facings are the new pack." },
  { store: "Store 2, Bandra", state: "mixed", pct: 60, note: "Top shelf is still the old pack, 5 facings.", fix: "Ask the distributor to swap 5 facings. Photo by Friday." },
  { store: "Store 3, Powai", state: "new", pct: 100, note: "New pack on the eye-level shelf, all facings." },
  { store: "Store 4, Thane", state: "old", pct: 0, note: "No new stock has reached this store.", fix: "Escalate to the distributor. New stock is in the warehouse." },
  { store: "Store 5, Vashi", state: "mixed", pct: 75, note: "Old shelf strip still up, new pack on the shelf.", fix: "Send a fresh shelf strip. Strip is the old brand." },
  { store: "Store 6, Dadar", state: "new", pct: 100, note: "All facings new, strip correct." },
] as const;

export const REVIEWS = [
  { outlet: "Outlet 3", text: "Chai was lukewarm today, and the boy was nice about it.", theme: "Temperature" },
  { outlet: "Outlet 6", text: "Waited ten minutes for one cup at 6pm.", theme: "Wait time" },
  { outlet: "Outlet 6", text: "Cold chai again. Third time this month.", theme: "Temperature" },
  { outlet: "Outlet 2", text: "Love the place. Seating is too cramped after 5.", theme: "Seating" },
  { outlet: "Outlet 6", text: "Queue for the counter, nobody at the second till.", theme: "Wait time" },
  { outlet: "Outlet 4", text: "Washroom was not clean.", theme: "Cleanliness" },
  { outlet: "Outlet 6", text: "Order took forever, then it was lukewarm.", theme: "Temperature" },
  { outlet: "Outlet 1", text: "Best kadak in the area.", theme: "Praise" },
] as const;

export const FIXES: Record<string, { fix: string; owner: string; due: string }> = {
  Temperature: { fix: "Outlet 6 and Outlet 3: check the holding flask and set a 20 minute re-brew rule.", owner: "Area manager", due: "Day 7" },
  "Wait time": { fix: "Outlet 6: open the second till from 5 to 7pm and add one person on the counter.", owner: "Outlet 6 manager", due: "Day 3" },
  Seating: { fix: "Outlet 2: move two tables to the wall and mark a standing counter.", owner: "Ops lead", due: "Day 10" },
  Cleanliness: { fix: "Outlet 4: add washroom checks to the hourly sheet, with a photo at close.", owner: "Outlet 4 manager", due: "Day 2" },
  Praise: { fix: "Share Outlet 1's review with the team and ask what they are doing differently.", owner: "Area manager", due: "Day 5" },
};
