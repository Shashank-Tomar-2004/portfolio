export const personalInfo = {
  name: "Shashank Tomar",
  email: "ambrosedean351@gmail.com",
  phone: "+91 8115868573",
  linkedin: "https://www.linkedin.com/in/iamshashanktomar",
  github: "https://github.com/shashank-tomar-2004",
  resume: "/Shashank_Tomar.pdf",
  intro:
    "Computer Science undergraduate, mentor, competitive programmer, and practical builder focused on shipping interfaces that make technical depth easy to understand.",
};

export const education = [
  {
    degree: "B.Tech in Computer Science",
    score: "8.02 CGPA",
    status: "Undergraduate",
  },
];

export const experiences = [
  {
    role: "Course Mentor Intern",
    company: "GeeksforGeeks",
    period: "Aug 2025 - Present",
    points: [
      "Teach DSA through live coding and structured doubt support.",
      "Worked with 350+ learners in guided problem-solving sessions.",
      "Turned complex concepts into repeatable teaching flows recruiters can trust.",
    ],
  },
  {
    role: "Mentor",
    company: "GirlScript Summer of Code",
    period: "May 2024 - Aug 2024",
    points: [
      "Improved contributor completion rates by 40% with better guidance.",
      "Unblocked contributors across onboarding, reviews, and architecture questions.",
      "Balanced code quality with community support and momentum.",
    ],
  },
  {
    role: "Teaching Assistant",
    company: "Frienducation",
    period: "Oct 2023 - Jan 2024",
    points: [
      "Supported DSA and competitive programming learners remotely.",
      "Raised contest participation and follow-through via post-contest debriefs.",
      "Helped students build confidence, not just solve one problem.",
    ],
  },
];

export const achievements = [
  "ICPC Chennai Regionals qualifier",
  "Codeforces Expert",
  "CodeChef 4-star",
  "LeetCode Knight",
  "Meta Hacker Cup Round 2 qualifier",
];

export const skills = [
  "Go",
  "Java",
  "C++",
  "React",
  "Linux",
  "DSA",
  "Mentoring",
  "GenAI workflows",
];

export const projects = [
  {
    id: "algoradar",
    title: "AlgoRadar",
    description:
      "A platform to track algorithmic problem-solving progress and consistency for DSA preparation.",
    link: "https://github.com/shashank-tomar-2004/algoradar",
  },
  {
    id: "pokedex",
    title: "Pokedex Golang",
    description:
      "A Golang Pokedex with generated JSON data and clean search-oriented structure.",
    link: "https://github.com/shashank-tomar-2004/pokedex",
  },
  {
    id: "frienducation",
    title: "Hacktoberfest Contributions",
    description:
      "Algorithm and repository improvements contributed across open-source learning repos.",
    link: "https://github.com/Frienducation/DSA",
  },
];

export const rawSourceUrls = {
  "src/App.js": "https://raw.githubusercontent.com/shashank-tomar-2004/portfolio-master/main/src/App.js",
  "public/index.html": "https://raw.githubusercontent.com/shashank-tomar-2004/portfolio-master/main/public/index.html",
  "package.json": "https://raw.githubusercontent.com/shashank-tomar-2004/portfolio-master/main/package.json",
};

export const sourceCode = {
  "src/App.js": `export default function PortfolioOS() {
  return (
    <DesktopShell
      modes={["recruiter", "engineer", "explore"]}
      apps={apps}
      settings={sharedPreferences}
    />
  );
}`,
  "src/apps/Browser.jsx": `const BrowserApp = () => {
  const [address, setAddress] = useState("https://www.google.com/webhp?igu=1");
  const open = (value) => setAddress(normalizeUrl(value));

  return <iframe title="Browser" src={address} />;
};`,
  "src/apps/Settings.jsx": `const settings = {
  theme: "dark",
  surfaceMode: "opaque",
  brightness: 86,
  sound: true,
  dockMagnify: true,
};`,
  "src/apps/Weather.jsx": `fetch("https://api.open-meteo.com/v1/forecast")
  .then((response) => response.json())
  .then(renderLiveWeather);`,
  "src/games/Snake.jsx": `const nextHead = {
  x: (head.x + direction.x + gridSize) % gridSize,
  y: (head.y + direction.y + gridSize) % gridSize,
};`,
  "src/games/Memory.jsx": `const cards = icons.concat(icons).sort(() => Math.random() - 0.5);
const solved = selected.length === 2 && selected[0].value === selected[1].value;`,
};

export const youtubeVideos = [
  {
    id: "2o9KfyPqQzY",
    title: "No Time to Caution",
    subtitle: "Interstellar soundtrack pick.",
  },
  {
    id: "_k-F-MMvQV4",
    title: "Fireship Meme",
    subtitle: "A short dev meme break.",
  },
  {
    id: "Y1J9_9-vNcU",
    title: "60 Overs of Hell",
    subtitle: "Highlights from the match.",
  },
];

export const weatherCities = [
  { id: "lucknow", name: "Lucknow", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata" },
  { id: "delhi", name: "Delhi", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata" },
];

export const desktopPresets = {
  recruiter: {
    title: "Recruiter Mode",
    label: "Hiring Desk",
    subtitle: "Fast signal: resume, role fit, contact, and quick proof.",
    pinned: ["launcher", "resume", "browser", "about", "contact", "settings"],
  },
  engineer: {
    title: "Engineer Mode",
    label: "Dev Bench",
    subtitle: "Source, terminal, projects, rankings, and implementation signal.",
    pinned: ["launcher", "vscode", "terminal", "browser", "resume", "settings"],
  },
  explore: {
    title: "Explore Mode",
    label: "Full OS",
    subtitle: "Apps, media, browser, settings, and little playful extras.",
    pinned: [
      "launcher",
      "browser",
      "spotify",
      "youtube",
      "weather",
      "notes",
      "calendar",
      "snake",
      "memory",
      "reflex",
      "trash",
      "settings",
    ],
  },
};
