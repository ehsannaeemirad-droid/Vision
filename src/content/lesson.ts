export type NavItem = {
  id: string;
  label: string;
  page: string;
};

export type LessonId = 1 | 2 | 3;

export type LessonMeta = {
  id: LessonId;
  title: string;
  fa: string;
  pages: string;
  nav: NavItem[];
};

export const navItems: NavItem[] = [
  { id: "get-ready", label: "Get Ready", page: "17" },
  { id: "conversation", label: "Conversation", page: "19" },
  { id: "new-words", label: "New Words", page: "21" },
  { id: "reading", label: "Reading", page: "24" },
  { id: "collocations", label: "Collocations", page: "27" },
  { id: "passive-voice", label: "Passive Voice", page: "29" },
  { id: "tag-questions", label: "Tag Questions", page: "31" },
  { id: "listening", label: "Listening & Speaking", page: "32" },
  { id: "writing", label: "Writing", page: "34" },
  { id: "what-you-learned", label: "What You Learned", page: "40" },
];

export const lessons: LessonMeta[] = [
  {
    id: 1,
    title: "Sense of Appreciation",
    fa: "درس اول · برای دانش‌آموزان فارسی‌زبان",
    pages: "15–41",
    nav: navItems,
  },
  {
    id: 2,
    title: "Look it Up!",
    fa: "درس دوم · برای دانش‌آموزان فارسی‌زبان",
    pages: "42–69",
    nav: [
      { id: "l2-get-ready", label: "Get Ready", page: "45" },
      { id: "l2-conversation", label: "Conversation", page: "47" },
      { id: "l2-new-words", label: "New Words", page: "49" },
      { id: "l2-reading", label: "Reading", page: "52" },
      { id: "l2-word-parts", label: "Word Part Families", page: "55" },
      { id: "l2-relative-clauses", label: "Relative Clauses", page: "57" },
      { id: "l2-conditionals", label: "Conditionals", page: "60" },
      { id: "l2-speaking", label: "Speaking & Listening", page: "61" },
      { id: "l2-writing", label: "Writing", page: "63" },
      { id: "l2-what-you-learned", label: "What You Learned", page: "68" },
    ],
  },
  {
    id: 3,
    title: "Renewable Energy",
    fa: "درس سوم · برای دانش‌آموزان فارسی‌زبان",
    pages: "70–99",
    nav: [
      { id: "l3-get-ready", label: "Get Ready", page: "73" },
      { id: "l3-conversation", label: "Conversation", page: "75" },
      { id: "l3-new-words", label: "New Words", page: "77" },
      { id: "l3-reading", label: "Reading", page: "80" },
      { id: "l3-proverbs", label: "Proverbs", page: "83" },
      { id: "l3-passive-modals", label: "Passive with Modals", page: "86" },
      { id: "l3-past-perfect", label: "Past Perfect", page: "88" },
      { id: "l3-speaking", label: "Speaking & Listening", page: "89" },
      { id: "l3-writing", label: "Writing", page: "91" },
      { id: "l3-what-you-learned", label: "What You Learned", page: "98" },
    ],
  },
];
