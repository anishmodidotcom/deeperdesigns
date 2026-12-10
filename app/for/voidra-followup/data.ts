// Sample data for the Voidra follow-up demo. Every buyer, vendor, order and
// message below is invented. Nothing here is a real client or a real result.

export type Channel = "WhatsApp" | "Email" | "Call";
export type Step = {
  when: string;
  channel: Channel;
  to: "Vendor" | "Buyer";
  text: string;
  result: string;
  quiet?: boolean;
};
export type Photo = "waiting" | "look" | "passed";
export type Order = {
  id: string;
  item: string;
  buyer: string;
  vendor: string;
  status: string;
  tone: "ok" | "wait" | "need";
  steps: Step[];
  photo: Photo;
  photoNote: string;
};

export const ORDERS: Order[] = [
  {
    id: "o1",
    item: "200 embroidered polos",
    buyer: "Halden Coffee",
    vendor: "Panipat Knits",
    status: "Vendor is quiet",
    tone: "wait",
    steps: [
      { when: "Mon 10:00", channel: "WhatsApp", to: "Vendor", text: "Can you confirm the sample date for the 200 polos?", result: "No reply", quiet: true },
      { when: "Mon 17:00", channel: "Email", to: "Vendor", text: "Same question, with the buyer's logo file attached.", result: "No reply", quiet: true },
      { when: "Tue 09:30", channel: "Call", to: "Vendor", text: "Rang twice.", result: "No answer", quiet: true },
      { when: "Tue 09:45", channel: "WhatsApp", to: "Buyer", text: "Your sample is a day late. A new date follows today.", result: "Read" },
      { when: "Tue 14:00", channel: "WhatsApp", to: "Vendor", text: "Sample still not confirmed. At 6 pm the order goes to the next vendor on the list.", result: "Vendor replied: ready tomorrow" },
    ],
    photo: "waiting",
    photoNote: "Waiting for sample photos from the vendor.",
  },
  {
    id: "o2",
    item: "500 printed cotton totes",
    buyer: "Kite & Co",
    vendor: "Kolkata Jute Works",
    status: "On track",
    tone: "ok",
    steps: [
      { when: "Mon 10:00", channel: "WhatsApp", to: "Vendor", text: "Please send a photo of the print proof.", result: "Replied within the hour, photo attached" },
      { when: "Mon 11:30", channel: "Email", to: "Buyer", text: "Print proof attached. Please approve.", result: "Approved the same day" },
      { when: "Tue 09:00", channel: "WhatsApp", to: "Vendor", text: "Buyer approved. Please start production.", result: "Confirmed" },
    ],
    photo: "passed",
    photoNote: "Photos received and checked. Ready to dispatch.",
  },
  {
    id: "o3",
    item: "120 monogram stoles",
    buyer: "Aarav & Tara",
    vendor: "Surat Looms",
    status: "Check the photos",
    tone: "need",
    steps: [
      { when: "Mon 11:00", channel: "WhatsApp", to: "Vendor", text: "Before dispatch, please send photos of the finished stoles.", result: "Photos sent next morning" },
      { when: "Tue 10:00", channel: "WhatsApp", to: "Vendor", text: "Photos received, thank you. One more of the monogram up close, please.", result: "Sent" },
      { when: "Tue 12:00", channel: "WhatsApp", to: "Buyer", text: "Your stoles are being checked. Dispatch follows once they pass.", result: "Read" },
    ],
    photo: "look",
    photoNote: "The monogram spacing looks uneven in some photos. Your call before dispatch.",
  },
  {
    id: "o4",
    item: "80 towel and robe sets",
    buyer: "Birch Stay",
    vendor: "Panipat Home Textile",
    status: "Buyer is quiet",
    tone: "need",
    steps: [
      { when: "Mon 10:00", channel: "Email", to: "Buyer", text: "The revised price for the 80 sets, with the new delivery date.", result: "No reply", quiet: true },
      { when: "Wed 10:00", channel: "WhatsApp", to: "Buyer", text: "A reminder, with photos of a similar order we delivered.", result: "Read, no reply", quiet: true },
      { when: "Thu 11:00", channel: "Call", to: "Buyer", text: "Rang once.", result: "No answer", quiet: true },
    ],
    photo: "waiting",
    photoNote: "Production starts after the buyer says yes to the price.",
  },
  {
    id: "o5",
    item: "300 printed hoodies",
    buyer: "Northbound Club",
    vendor: "Ludhiana Fleece",
    status: "Vendor is slow",
    tone: "need",
    steps: [
      { when: "Mon 10:00", channel: "WhatsApp", to: "Vendor", text: "Can you start the hoodies this week?", result: "No reply", quiet: true },
      { when: "Tue 10:00", channel: "Email", to: "Vendor", text: "Same question, with the buyer's date.", result: "No reply", quiet: true },
      { when: "Wed 10:00", channel: "Call", to: "Vendor", text: "Rang twice.", result: "No answer", quiet: true },
      { when: "Wed 11:00", channel: "WhatsApp", to: "Buyer", text: "We are confirming the start date and will update you today.", result: "Read" },
    ],
    photo: "waiting",
    photoNote: "Nothing to check yet. Production has not started.",
  },
];

export type Vendor = {
  name: string;
  replies: string;
  inspection: string;
  quality: string;
  score: "Good" | "Watch" | "Slow";
  note?: string;
};

export const VENDORS: Vendor[] = [
  { name: "Kolkata Jute Works", replies: "Within the hour", inspection: "Usually on time", quality: "Always passes", score: "Good" },
  { name: "Surat Looms", replies: "Next morning", inspection: "Usually on time", quality: "Mostly passes", score: "Watch" },
  { name: "Panipat Knits", replies: "After a day", inspection: "Sometimes late", quality: "Mostly passes", score: "Watch", note: "Slow when demand is high" },
  { name: "Ludhiana Fleece", replies: "Often no reply", inspection: "Often late", quality: "Not enough orders to tell", score: "Slow", note: "Flagged. Offer fewer orders." },
];

export type Today = { id: string; order: string; text: string; action: string; done: string };

export const TODAY: Today[] = [
  { id: "t1", order: "o5", text: "Hoodies: the vendor has not replied for three days. A backup vendor is ready to quote.", action: "Approve the backup", done: "Backup vendor asked to quote" },
  { id: "t2", order: "o3", text: "Stoles: check the monogram photos before they dispatch.", action: "Look at the photos", done: "Photos reviewed" },
  { id: "t3", order: "o4", text: "Towel sets: the buyer has not answered the new price. A short call from you may do it.", action: "Mark as called", done: "Call noted" },
];
