// Sample data for the Voidra communications agent demo. Every buyer, vendor,
// order, message and team name below is invented. Nothing here is a real
// client or a real result.

export type Channel = "WhatsApp" | "SMS" | "Email" | "Call";
export type Who = "Agent" | "Vendor" | "Buyer" | "Team";
export type Msg = {
  when: string;
  channel: Channel;
  who: Who;
  text: string;
  read?: string; // what the agent understood from a reply
  quiet?: boolean;
};
export type Draft = {
  channel: Channel;
  to: string;
  text: string;
  holdReason?: string; // why it waits for approval
  auto?: boolean; // the agent sends this kind on its own
};
export type Tag = "Call today" | "Approve" | "Check photos" | "Agent handled" | "Watch";
export type Thread = {
  id: string;
  rank: number;
  name: string;
  role: "Buyer" | "Vendor";
  order: string;
  tag: Tag;
  why: string;
  score: string;
  msgs: Msg[];
  draft: Draft;
};

export const THREADS: Thread[] = [
  {
    id: "t1",
    rank: 1,
    name: "Birch Stay",
    role: "Buyer",
    order: "80 towel and robe sets",
    tag: "Call today",
    why: "Quiet since the new price. Three messages, no reply.",
    score: "Goes quiet after a price. A call works better than a message.",
    msgs: [
      { when: "Mon 10:00", channel: "Email", who: "Agent", text: "The revised price for the 80 sets, with the new delivery date." },
      { when: "Wed 10:00", channel: "WhatsApp", who: "Agent", text: "A reminder, with photos of a similar order we delivered.", read: "Read, no reply", quiet: true },
      { when: "Thu 11:00", channel: "Call", who: "Agent", text: "Rang once.", read: "No answer", quiet: true },
    ],
    draft: {
      channel: "Call",
      to: "Birch Stay",
      text: "Reminder for the team: call Birch Stay this afternoon. Ask if the new price works and if the date is the problem. Notes from the thread are attached.",
      holdReason: "A price talk always waits for you.",
    },
  },
  {
    id: "t2",
    rank: 2,
    name: "Ludhiana Fleece",
    role: "Vendor",
    order: "300 printed hoodies",
    tag: "Approve",
    why: "No reply for three days. A backup vendor is ready to quote.",
    score: "Slow. Often no reply, inspection often late.",
    msgs: [
      { when: "Mon 10:00", channel: "WhatsApp", who: "Agent", text: "Can you start the hoodies this week?", read: "No reply", quiet: true },
      { when: "Tue 10:00", channel: "Email", who: "Agent", text: "Same question, with the buyer's date.", read: "No reply", quiet: true },
      { when: "Wed 10:00", channel: "Call", who: "Agent", text: "Rang twice.", read: "No answer", quiet: true },
      { when: "Wed 11:00", channel: "WhatsApp", who: "Agent", text: "To the buyer, Northbound Club: we are confirming the start date and will update you today." },
    ],
    draft: {
      channel: "WhatsApp",
      to: "Backup vendor, Jaipur Prints",
      text: "Hello. We have an order for 300 printed hoodies. Can you quote and give a start date? Print file attached.",
      holdReason: "Changing a vendor waits for you.",
    },
  },
  {
    id: "t3",
    rank: 3,
    name: "Surat Looms",
    role: "Vendor",
    order: "120 monogram stoles",
    tag: "Check photos",
    why: "Photos are in. The monogram spacing looks uneven in some.",
    score: "Replies the next morning. Quality mostly passes.",
    msgs: [
      { when: "Mon 11:00", channel: "WhatsApp", who: "Agent", text: "Before dispatch, please send photos of the finished stoles." },
      { when: "Tue 09:30", channel: "WhatsApp", who: "Vendor", text: "Photos sent.", read: "Photos received. Spacing looks uneven in 3 of 8 shots." },
      { when: "Tue 10:00", channel: "WhatsApp", who: "Agent", text: "Photos received, thank you. One close photo of the monogram, please." },
      { when: "Tue 12:00", channel: "WhatsApp", who: "Agent", text: "To the buyer, Aarav & Tara: your stoles are being checked. Dispatch follows once they pass." },
    ],
    draft: {
      channel: "WhatsApp",
      to: "Surat Looms",
      text: "The monogram spacing looks uneven on a few pieces. Please check all 120 and send a close photo of five before dispatch.",
      holdReason: "A quality complaint waits for you.",
    },
  },
  {
    id: "t4",
    rank: 4,
    name: "Panipat Knits",
    role: "Vendor",
    order: "200 embroidered polos",
    tag: "Watch",
    why: "Replied after a day: sample ready tomorrow. The agent checks again at 10 am.",
    score: "Replies after a day. Slow when demand is high.",
    msgs: [
      { when: "Mon 10:00", channel: "WhatsApp", who: "Agent", text: "Can you confirm the sample date for the 200 polos?", read: "No reply", quiet: true },
      { when: "Mon 17:00", channel: "Email", who: "Agent", text: "Same question, with the buyer's logo file attached.", read: "No reply", quiet: true },
      { when: "Tue 09:30", channel: "Call", who: "Agent", text: "Rang twice.", read: "No answer", quiet: true },
      { when: "Tue 14:00", channel: "WhatsApp", who: "Agent", text: "Sample still not confirmed. At 6 pm the order goes to the next vendor on the list." },
      { when: "Tue 16:20", channel: "WhatsApp", who: "Vendor", text: "Ready tomorrow.", read: "A date was promised: Wed. Order stays here." },
    ],
    draft: {
      channel: "WhatsApp",
      to: "Panipat Knits",
      text: "Good morning. Is the sample ready today as promised? Please send a photo.",
      auto: true,
    },
  },
  {
    id: "t5",
    rank: 5,
    name: "Kite & Co",
    role: "Buyer",
    order: "500 printed cotton totes",
    tag: "Agent handled",
    why: "Print proof approved. Dispatch update goes out on its own.",
    score: "Replies fast and approves quickly.",
    msgs: [
      { when: "Mon 10:00", channel: "WhatsApp", who: "Agent", text: "To the vendor: please send a photo of the print proof.", read: "Replied within the hour, photo attached" },
      { when: "Mon 11:30", channel: "Email", who: "Agent", text: "To the buyer: print proof attached. Please approve.", read: "Approved the same day" },
      { when: "Tue 09:00", channel: "WhatsApp", who: "Agent", text: "To the vendor: buyer approved. Please start production.", read: "Confirmed" },
    ],
    draft: {
      channel: "SMS",
      to: "Kite & Co",
      text: "Your 500 printed totes are in production. Dispatch photos will follow before they leave.",
      auto: true,
    },
  },
];

export const VENDOR_SCORES = [
  { name: "Kolkata Jute Works", label: "Good", note: "Replies within the hour. Always passes." },
  { name: "Surat Looms", label: "Watch", note: "Replies next morning. Mostly passes." },
  { name: "Panipat Knits", label: "Watch", note: "Slow when demand is high." },
  { name: "Ludhiana Fleece", label: "Slow", note: "Flagged. Offer fewer orders." },
] as const;

export const BUYER_SCORES = [
  { name: "Kite & Co", label: "Good", note: "Replies fast, approves quickly." },
  { name: "Aarav & Tara", label: "Good", note: "Replies the same day." },
  { name: "Birch Stay", label: "Watch", note: "Goes quiet after a price." },
] as const;

export const INSIGHTS = [
  "Vendors reply faster to a photo request than to a date request.",
  "Buyers who go quiet after a price answer a call, not a third message.",
  "Two vendors are slow for the same reason: too many open orders at once.",
];

export const REMINDERS = [
  { who: "Riya", text: "Call Birch Stay this afternoon", due: "Today" },
  { who: "Karan", text: "Review the stole photos with Surat Looms", due: "Today" },
];
