// Sample content for the GDG RVCE design entry. Chapter description, domains and
// past event titles come from the public chapter page; people, dates of upcoming
// events and all contact details are made up, as the challenge rules require.

export const CHAPTER = {
  name: "GDG on Campus RV College of Engineering",
  short: "GDG RVCE",
  city: "Bengaluru, India",
  tagline: "Powered by Google, and driven by innovation",
  communityUrl:
    "https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/",
};

export type Track =
  | "AI/ML"
  | "Cloud"
  | "Development"
  | "Open Source"
  | "Competitive Programming"
  | "Research"
  | "Cybersecurity"
  | "Career";

export type GColor = "blue" | "red" | "yellow" | "green";

export const TRACK_COLOR: Record<Track, GColor> = {
  "AI/ML": "blue",
  Cloud: "blue",
  Development: "green",
  "Open Source": "green",
  "Competitive Programming": "yellow",
  Research: "yellow",
  Cybersecurity: "red",
  Career: "red",
};

export type EventMode = "In person" | "Online" | "Hybrid";

export type GdgEvent = {
  slug: string;
  title: string;
  track: Track;
  /** Calendar date in IST, YYYY-MM-DD */
  date: string;
  /** Start instant with IST offset, used for countdowns and past/upcoming */
  startsAt: string;
  time: string;
  mode: EventMode;
  venue: string;
  onlineNote?: string;
  summary: string;
  description: string[];
  agenda: { time: string; item: string }[];
  host: string;
  bring?: string[];
  registrationUrl: string;
  recap?: { headline: string; takeaways: string[] };
};

const REG = CHAPTER.communityUrl;

export const EVENTS: GdgEvent[] = [
  {
    slug: "build-with-gemini-study-jam",
    title: "Build with Gemini: Study Jam",
    track: "AI/ML",
    date: "2026-12-05",
    startsAt: "2026-12-05T10:00:00+05:30",
    time: "10:00 AM – 1:30 PM IST",
    mode: "In person",
    venue: "CSE Seminar Hall, RVCE Campus, Mysuru Road",
    summary:
      "A hands-on morning where you go from a blank notebook to a working Gemini-powered mini app.",
    description: [
      "Bring a laptop and an idea. We start with prompt design basics, then wire the Gemini API into a tiny web app you can show off by lunch.",
      "Mentors from the AI/ML vertical will float around the room to help you debug, and every team leaves with a starter repo to keep building.",
    ],
    agenda: [
      { time: "10:00", item: "Welcome + what we're building" },
      { time: "10:20", item: "Prompting 101 in Google AI Studio" },
      { time: "11:15", item: "Hands-on: wiring the API into a web app" },
      { time: "12:45", item: "Show & tell lightning demos" },
    ],
    host: "AI/ML vertical",
    bring: ["Laptop + charger", "A Google account", "One idea you'd love to automate"],
    registrationUrl: REG,
  },
  {
    slug: "cloud-run-from-zero",
    title: "Cloud Run from Zero",
    track: "Cloud",
    date: "2026-12-12",
    startsAt: "2026-12-12T18:00:00+05:30",
    time: "6:00 PM – 7:30 PM IST",
    mode: "Online",
    venue: "Online",
    onlineNote: "Live session link is shared with registered members on the morning of the event.",
    summary:
      "Containerise a tiny API and ship it to the cloud in one evening, no prior cloud experience needed.",
    description: [
      "We'll take a small API, wrap it in a container and deploy it to a serverless platform, step by step.",
      "Perfect for first-years who have heard the word 'Docker' and want to finally see what the fuss is about.",
    ],
    agenda: [
      { time: "18:00", item: "Containers in 10 minutes" },
      { time: "18:15", item: "Live build: from repo to running service" },
      { time: "19:10", item: "Q&A + what to try next" },
    ],
    host: "Cloud vertical",
    bring: ["Laptop with a modern browser"],
    registrationUrl: REG,
  },
  {
    slug: "winter-code-sprint",
    title: "Winter Code Sprint",
    track: "Competitive Programming",
    date: "2026-12-19",
    startsAt: "2026-12-19T14:00:00+05:30",
    time: "2:00 PM – 5:00 PM IST",
    mode: "Hybrid",
    venue: "Lab Block 2, RVCE + online",
    onlineNote:
      "Remote participants solve on the contest platform; the link is shared after registration.",
    summary:
      "Three hours, eight problems, one leaderboard. A friendly contest with editorial walk-throughs after.",
    description: [
      "Problems range from 'warm-up' to 'why did I sign up for this'. Solve solo, then stay back for editorial walk-throughs of every problem.",
    ],
    agenda: [
      { time: "14:00", item: "Contest begins" },
      { time: "17:00", item: "Contest ends" },
      { time: "17:15", item: "Editorial walk-through" },
    ],
    host: "CP vertical",
    registrationUrl: REG,
  },
  {
    slug: "paper-to-prototype",
    title: "Paper to Prototype: Research Circle",
    track: "Research",
    date: "2027-01-09",
    startsAt: "2027-01-09T16:00:00+05:30",
    time: "4:00 PM – 6:00 PM IST",
    mode: "In person",
    venue: "Library Discussion Room, RVCE",
    summary:
      "Read one recent paper together, then sketch how you would turn its core idea into a weekend prototype.",
    description: [
      "No PhD required. We pick an approachable paper, break it into plain language, and brainstorm small experiments you could actually run.",
    ],
    agenda: [
      { time: "16:00", item: "Paper walkthrough" },
      { time: "16:45", item: "Breakout: idea to experiment" },
      { time: "17:30", item: "Share-out" },
    ],
    host: "Research vertical",
    registrationUrl: REG,
  },
  {
    slug: "capture-the-flag-101",
    title: "Capture the Flag 101",
    track: "Cybersecurity",
    date: "2027-01-23",
    startsAt: "2027-01-23T10:00:00+05:30",
    time: "10:00 AM – 4:00 PM IST",
    mode: "In person",
    venue: "Main Auditorium, RVCE",
    summary:
      "Learn to think like an attacker, then put it to work in a beginner-friendly capture-the-flag.",
    description: [
      "A morning of short, practical talks on web security and forensics, followed by an afternoon CTF built for first-timers.",
    ],
    agenda: [
      { time: "10:00", item: "Talks: web, crypto, forensics" },
      { time: "12:30", item: "Lunch break" },
      { time: "13:30", item: "Beginner CTF" },
    ],
    host: "Cybersecurity vertical",
    registrationUrl: REG,
  },
  {
    slug: "resume-building-overleaf-ai-studio",
    title: "Resume Building with Overleaf & Google AI Studio",
    track: "Career",
    date: "2026-10-16",
    startsAt: "2026-10-16T16:00:00+05:30",
    time: "4:00 PM – 6:00 PM IST",
    mode: "In person",
    venue: "ECE Seminar Hall, RVCE",
    summary:
      "Turning a messy resume into a clean, ATS-friendly one using LaTeX templates and AI-assisted feedback.",
    description: [
      "We walked through Overleaf templates, wrote bullet points that actually say something, and used AI Studio to get instant feedback on wording.",
    ],
    agenda: [
      { time: "16:00", item: "What recruiters skim for" },
      { time: "16:30", item: "Overleaf template walkthrough" },
      { time: "17:15", item: "AI-assisted review clinic" },
    ],
    host: "Events vertical",
    registrationUrl: REG,
    recap: {
      headline: "Resumes went from 'Word doc from 2nd PUC' to crisp one-pagers in two hours.",
      takeaways: [
        "One page, one story: every bullet should start with a verb and end with an impact.",
        "LaTeX templates keep formatting consistent so you can focus on content.",
        "Use AI feedback as a second pair of eyes, not a ghost-writer.",
      ],
    },
  },
  {
    slug: "under-the-floodlights",
    title: "Under the Floodlights",
    track: "Development",
    date: "2026-08-28",
    startsAt: "2026-08-28T17:00:00+05:30",
    time: "5:00 PM – 7:00 PM IST",
    mode: "In person",
    venue: "Open Air Theatre, RVCE",
    summary: "Our evening showcase where every vertical demoed what they built over the summer.",
    description: ["Live demos, quick talks and a lot of cheering as each vertical took the stage."],
    agenda: [
      { time: "17:00", item: "Vertical showcases" },
      { time: "18:30", item: "Open mic demos" },
    ],
    host: "Core team",
    registrationUrl: REG,
  },
  {
    slug: "the-google-arsenal",
    title: "The Google Arsenal",
    track: "Cloud",
    date: "2026-08-28",
    startsAt: "2026-08-28T14:00:00+05:30",
    time: "2:00 PM – 3:30 PM IST",
    mode: "In person",
    venue: "CSE Seminar Hall, RVCE",
    summary: "A tour of developer tools from Google that students can start using today, for free.",
    description: [
      "From Firebase to Colab to AI Studio: what each tool is for and when to reach for it.",
    ],
    agenda: [{ time: "14:00", item: "Tool tour + live demos" }],
    host: "Cloud vertical",
    registrationUrl: REG,
  },
  {
    slug: "the-open-source-odyssey",
    title: "The Open-Source Odyssey",
    track: "Open Source",
    date: "2026-08-28",
    startsAt: "2026-08-28T11:00:00+05:30",
    time: "11:00 AM – 12:30 PM IST",
    mode: "In person",
    venue: "Lab Block 1, RVCE",
    summary:
      "Your first pull request, start to finish: finding issues, forking, and getting merged.",
    description: [
      "We paired up and every pair opened a real first pull request before the session ended.",
    ],
    agenda: [{ time: "11:00", item: "Git basics → first PR" }],
    host: "Open Source vertical",
    registrationUrl: REG,
  },
];

export function isUpcoming(e: GdgEvent, now: Date = new Date()) {
  return new Date(e.startsAt).getTime() > now.getTime();
}

export function sortEvents(list: GdgEvent[], now: Date = new Date()) {
  const upcoming = list
    .filter((e) => isUpcoming(e, now))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const past = list
    .filter((e) => !isUpcoming(e, now))
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  return { upcoming, past };
}

export function filterEvents(
  list: GdgEvent[],
  opts: { query?: string; track?: Track | "All"; mode?: EventMode | "All" },
) {
  const q = (opts.query ?? "").trim().toLowerCase();
  return list.filter((e) => {
    if (opts.track && opts.track !== "All" && e.track !== opts.track) return false;
    if (opts.mode && opts.mode !== "All" && e.mode !== opts.mode) return false;
    if (!q) return true;
    return [e.title, e.summary, e.track, e.venue, e.host].some((f) => f.toLowerCase().includes(q));
  });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Timezone-independent date parts (avoids SSR/browser mismatch). */
export function dateParts(date: string) {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return {
    day: String(d).padStart(2, "0"),
    month: MONTHS[m - 1] ?? "",
    year: String(y),
    weekday: WEEKDAYS[wd] ?? "",
  };
}

export type Member = {
  id: string;
  name: string;
  role: string;
  group:
    | "Organizers"
    | "AI/ML"
    | "Cloud"
    | "Development"
    | "Research"
    | "Competitive Programming"
    | "Cybersecurity"
    | "Open Source"
    | "Events";
  bio: string;
  color: GColor;
  emoji: string;
  links: { github?: string; linkedin?: string };
};

export const TEAM: Member[] = [
  {
    id: "ananya",
    name: "Ananya Rao",
    role: "GDGoC Organizer",
    group: "Organizers",
    color: "blue",
    emoji: "🧭",
    bio: "Keeps the ship pointed in the right direction. Believes every event should end with someone building something.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "kavya",
    name: "Kavya Menon",
    role: "Organizer · Cloud Lead",
    group: "Cloud",
    color: "blue",
    emoji: "☁️",
    bio: "Deploys side projects faster than she names them. Will happily explain containers with a lunchbox analogy.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "rohan",
    name: "Rohan Bhat",
    role: "Organizer · AI/ML Lead",
    group: "AI/ML",
    color: "yellow",
    emoji: "🧠",
    bio: "Fine-tunes models by day, over-tunes his chai recipe by night. Runs the Study Jams.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "meera",
    name: "Meera Iyer",
    role: "Research Lead",
    group: "Research",
    color: "green",
    emoji: "📚",
    bio: "Turns dense papers into whiteboard doodles anyone can follow.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "arjun",
    name: "Arjun Shenoy",
    role: "Research Lead",
    group: "Research",
    color: "red",
    emoji: "🔬",
    bio: "Asks 'but why?' one more time than everyone else. That's usually where the good ideas are.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "tanvi",
    name: "Tanvi Desai",
    role: "Competitive Programming Lead",
    group: "Competitive Programming",
    color: "yellow",
    emoji: "⚡",
    bio: "Writes contest problems with suspiciously friendly names. Editorials are her love language.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "nikhil",
    name: "Nikhil Gowda",
    role: "Development Lead",
    group: "Development",
    color: "green",
    emoji: "🛠️",
    bio: "Ships the club's internal tools and reviews pull requests with emoji-only comments.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "zoya",
    name: "Zoya Khan",
    role: "Development Lead",
    group: "Development",
    color: "blue",
    emoji: "🎨",
    bio: "Design-minded front-end dev. Will notice if your button is 1px off.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "siddharth",
    name: "Siddharth Pai",
    role: "Cybersecurity Lead",
    group: "Cybersecurity",
    color: "red",
    emoji: "🛡️",
    bio: "Breaks things responsibly. Runs the CTF nights and the 'don't reuse passwords' campaign.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "riya",
    name: "Riya Nair",
    role: "Events Lead",
    group: "Events",
    color: "red",
    emoji: "🎤",
    bio: "The reason our events start on time and end with snacks.",
    links: { github: "#", linkedin: "#" },
  },
  {
    id: "varun",
    name: "Varun Prasad",
    role: "Open Source Lead",
    group: "Open Source",
    color: "green",
    emoji: "🌱",
    bio: "Has helped more first-timers open their first PR than he can count. Maintainer of too many READMEs.",
    links: { github: "#", linkedin: "#" },
  },
];

export const DOMAINS: { name: string; blurb: string; color: GColor }[] = [
  {
    name: "Machine Learning",
    blurb: "Study jams, model-building nights and AI Studio deep dives.",
    color: "blue",
  },
  {
    name: "Open Source",
    blurb: "First PRs, maintainers' circles and contribution sprints.",
    color: "green",
  },
  {
    name: "Competitive Programming",
    blurb: "Weekly problem sets and friendly contests.",
    color: "yellow",
  },
  { name: "Research", blurb: "Paper circles and research-driven projects.", color: "red" },
  { name: "Cloud", blurb: "Deploy, scale and break things safely.", color: "blue" },
  { name: "Cybersecurity", blurb: "CTFs and secure-by-default habits.", color: "red" },
  {
    name: "Development",
    blurb: "Web, mobile and the tools that hold it together.",
    color: "green",
  },
];

export const COMMUNITY_LINKS: { label: string; href: string; note: string; color: GColor }[] = [
  {
    label: "GDG community page",
    href: CHAPTER.communityUrl,
    note: "Join the chapter & register",
    color: "blue",
  },
  { label: "Instagram", href: "#", note: "@gdg.rvce (sample)", color: "red" },
  { label: "LinkedIn", href: "#", note: "Chapter updates (sample)", color: "green" },
  { label: "GitHub", href: "#", note: "Club repos (sample)", color: "yellow" },
];
