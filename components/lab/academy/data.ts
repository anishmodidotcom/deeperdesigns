import { type Currency, fill } from "../money";

// v41: Academy OS, from first message to certificate. Built on the
// operating system we run for a multi-centre education business, with
// every name, programme and number replaced by sample data. One student,
// one term, seven stages; each stage names the agent that does the work
// and shows the screen the institute's staff see.

type Place = { centre: string; pay: string; lang2: string; counsellor: string };

const PLACES: Record<Currency, Place> = {
  INR: { centre: "Powai centre", pay: "UPI", lang2: "Hindi", counsellor: "Ms Rao" },
  AED: { centre: "Al Barsha centre", pay: "card link", lang2: "Arabic", counsellor: "Ms Rao" },
};

export function L(s: string, cur: Currency): string {
  const p = PLACES[cur];
  return fill(
    s
      .replace(/\{centre\}/g, p.centre)
      .replace(/\{pay\}/g, p.pay)
      .replace(/\{lang2\}/g, p.lang2)
      .replace(/\{counsellor\}/g, p.counsellor),
    cur,
  );
}

export type Msg = { from: "parent" | "academy" | "note"; at: string; text: string };

export type StageKey = "enquiry" | "counsel" | "enrol" | "fees" | "learn" | "test" | "cert";

export type Stage = {
  key: StageKey;
  name: string;
  agent: string;
  did: string;
  chat: Msg[];
  // Which funnel step this stage moves, if any.
  funnel?: number;
};

export const STAGES: Stage[] = [
  {
    key: "enquiry",
    name: "Enquiry",
    agent: "Front desk agent",
    did: "Answered in under a minute, logged the lead, offered a session",
    funnel: 0,
    chat: [
      { from: "parent", at: "Tue 18:41", text: "Hi, my son is in Class 6. Do you have maths olympiad classes? Weekend batch?" },
      {
        from: "academy",
        at: "Tue 18:41",
        text: "Hello! Yes: Olympiad maths, Level 2, for Classes 5 to 7. Saturday batches at 10:00 and 16:00 at our {centre}. {m:18000} for 24 classes, in three instalments if you prefer. Would you like a free counselling session with a short aptitude check first?",
      },
      { from: "parent", at: "Tue 18:44", text: "Yes please. Saturday morning works." },
    ],
  },
  {
    key: "counsel",
    name: "Counselling",
    agent: "Booking agent",
    did: "Booked the session, sent the reminder, filed the counsellor's notes",
    funnel: 1,
    chat: [
      {
        from: "academy",
        at: "Tue 18:44",
        text: "Booked: Saturday 5 Dec, 10:30, {centre}, with {counsellor}. To change or cancel, use this link: [manage booking]",
      },
      { from: "academy", at: "Fri 18:00", text: "A reminder for tomorrow, 10:30 at the {centre}. Please bring a pencil; the aptitude check takes 25 minutes." },
      { from: "note", at: "Sat 11:20", text: "Counsellor's notes saved: aptitude 34 of 40, strong number sense, geometry needs work. Level 2 recommended." },
    ],
  },
  {
    key: "enrol",
    name: "Enrolment",
    agent: "Enrolment agent",
    did: "Sent the form, created the student record, held the seat",
    funnel: 2,
    chat: [
      {
        from: "academy",
        at: "Sat 11:24",
        text: "Thank you for coming in. {counsellor} recommends Level 2. The Saturday 10:00 batch has 4 seats left. Enrol here and we hold the seat for 48 hours: [enrolment form]",
      },
      { from: "parent", at: "Sat 13:05", text: "Done, form filled." },
      { from: "academy", at: "Sat 13:05", text: "Enrolled. Admission number ADM-26-0412, batch L2-SAT-A, seat 15 of 18. First class Saturday 12 Dec, 10:00." },
    ],
  },
  {
    key: "fees",
    name: "Fees",
    agent: "Fees agent",
    did: "Sent the instalment link, issued the receipt, scheduled two reminders",
    funnel: 3,
    chat: [
      { from: "academy", at: "Sat 13:06", text: "First instalment: {m:6000}. Pay by {pay} here: [pay]. The next two fall on 7 Jan and 7 Feb." },
      { from: "parent", at: "Sat 13:11", text: "Paid." },
      { from: "academy", at: "Sat 13:11", text: "Received {m:6000}, thank you. Receipt R-26-1187 attached. We will remind you three days before each instalment, in English or {lang2}." },
    ],
  },
  {
    key: "learn",
    name: "Learning",
    agent: "Progress agent",
    did: "Tracked attendance and lessons, sent the parent a weekly summary",
    chat: [
      {
        from: "academy",
        at: "Sun 19:00",
        text: "This week: Ishaan attended Saturday's class and finished 2 of 2 online lessons. Homework on fractions is due Thursday. Attendance so far: 6 of 6.",
      },
      { from: "parent", at: "Sun 19:12", text: "Thank you, very helpful." },
    ],
  },
  {
    key: "test",
    name: "Test",
    agent: "Test agent",
    did: "Marked the mid-term, found the weak topic, booked extra practice",
    chat: [
      {
        from: "academy",
        at: "Sat 13:30",
        text: "Mid-term result: 31 of 40. Strong in number sense and algebra. Geometry was 6 of 10, so we have added two practice sets and a doubt session on Thursday at 17:00. Full report: [report]",
      },
    ],
  },
  {
    key: "cert",
    name: "Certificate",
    agent: "Certificate agent",
    did: "Issued the certificate with a verify code, offered the next level",
    funnel: 4,
    chat: [
      {
        from: "academy",
        at: "Sat 12:15",
        text: "Congratulations! Ishaan has completed Olympiad maths, Level 2, with 84%. His certificate: [certificate]. Anyone can check it with code 7Q4K-2M9P. Level 3 starts 5 April; enrolling early keeps his Saturday seat.",
      },
      { from: "parent", at: "Sat 12:20", text: "Wonderful. Please enrol him for Level 3." },
    ],
  },
];

export const FUNNEL = [
  { label: "Enquiries", value: 411 },
  { label: "Counselled", value: 167 },
  { label: "Enrolled", value: 73 },
  { label: "Paying on time", value: 66 },
  { label: "Certified", value: 57 },
];

export const LEADS = [
  { who: "Parent, Class 4", what: "Abacus, Level 1", src: "Website", status: "Session booked" },
  { who: "Parent, Class 8", what: "Science olympiad", src: "Walk-in", status: "Enrolled" },
  { who: "Student, Class 11", what: "Coding, Python", src: "Instagram", status: "Follow-up Thu" },
  { who: "Parent, Class 5", what: "Olympiad maths L1", src: "Referral", status: "Counselled" },
  { who: "Parent, Class 7", what: "Spoken English", src: "WhatsApp", status: "Not a fit" },
];

export const TOPICS = [
  { name: "Number sense", got: 9, of: 10 },
  { name: "Algebra", got: 9, of: 10 },
  { name: "Geometry", got: 6, of: 10 },
  { name: "Data and probability", got: 7, of: 10 },
];

export const MODULES = [
  { name: "Fractions and ratios", done: 4, of: 4 },
  { name: "Patterns and sequences", done: 3, of: 4 },
  { name: "Area and perimeter", done: 2, of: 4 },
  { name: "Logical reasoning", done: 1, of: 4 },
];
