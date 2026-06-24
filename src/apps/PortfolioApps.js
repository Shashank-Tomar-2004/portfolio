import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft, ArrowRight, CheckCircle2, Download, ExternalLink, File, FileText,
  Github, Home, Linkedin, Monitor, Palette, RefreshCw, Search, Settings, Shield,
  Trash2, Volume2, X, Youtube
} from "lucide-react";
import { personalInfo, education, experiences, achievements, skills, projects, rawSourceUrls, sourceCode, youtubeVideos, weatherCities, desktopPresets } from "../data/portfolioData";
import { callGeminiAPI, calculateExpression, normalizeUrl } from "../utils/shellUtils";
import { SectionCard } from "../components/primitives";

export const CommandPaletteApp = ({ onOpenApp, onVisitorModeChange, toggleTheme }) => {
  const commands = [
    ["Open Resume", () => onOpenApp?.("resume")],
    ["Open Projects", () => onOpenApp?.("projects")],
    ["Open VS Code", () => onOpenApp?.("vscode")],
    ["Open Weather", () => onOpenApp?.("weather")],
    ["Switch To Recruiter", () => onVisitorModeChange("recruiter")],
    ["Switch To Engineer", () => onVisitorModeChange("engineer")],
    ["Toggle Theme", toggleTheme],
  ];
  return (
    <div className="h-full bg-slate-950 p-5 text-white">
      <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Command Palette</p>
      <h1 className="mt-2 text-2xl font-bold">Quick actions</h1>
      <div className="mt-5 space-y-2">
        {commands.map(([label, action]) => (
          <button key={label} onClick={action} className="flex w-full items-center justify-between rounded-2xl bg-white/8 px-4 py-3 text-left hover:bg-cyan-400/12">
            <span>{label}</span>
            <span className="text-xs text-white/45">Run</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export const NotificationsApp = ({ onOpenApp }) => (
  <div className="h-full bg-slate-950 p-5 text-white">
    <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Notifications</p>
    <h1 className="mt-2 text-2xl font-bold">Portfolio activity</h1>
    <div className="mt-5 space-y-3">
      {[
        ["Resume ready", "PDF viewer and download are available.", "resume"],
        ["Projects separated", "Open the Projects app for focused proof.", "projects"],
        ["VS Code upgraded", "Curated files with GitHub raw fallback.", "vscode"],
      ].map(([title, body, id]) => (
        <button key={title} onClick={() => onOpenApp?.(id)} className="w-full rounded-2xl border border-white/10 bg-white/8 p-4 text-left hover:bg-white/12">
          <p className="font-semibold">{title}</p>
          <p className="mt-1 text-sm text-white/65">{body}</p>
        </button>
      ))}
    </div>
  </div>
);

export const AboutApp = () => (
  <div className="h-full overflow-y-auto bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
    <div className="mx-auto max-w-5xl p-5 md:p-7 space-y-5">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
          About
        </p>
        <h1 className="mt-3 text-4xl font-bold">{personalInfo.name}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
          {personalInfo.intro}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-sm dark:border-white/10 dark:bg-white/5"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold">Experience</h2>
          <div className="mt-5 space-y-5">
            {experiences.map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="border-l-2 border-cyan-500/70 pl-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{item.role}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.period}</p>
                </div>
                <p className="mt-1 text-sm text-cyan-700 dark:text-cyan-300">
                  {item.company}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-semibold">Education</h2>
            <div className="mt-4 space-y-3">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-white/10 dark:bg-black/20"
                >
                  <p className="font-semibold">{item.degree}</p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">
                    {item.score} · {item.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-semibold">Achievements</h2>
            <div className="mt-4 space-y-3">
              {achievements.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-white/10 dark:bg-black/20"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-semibold">Projects</h2>
            <div className="mt-4 space-y-4">
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-black/20"
                >
                  <p className="font-semibold">{project.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ProjectsApp = () => (
  <div className="h-full overflow-y-auto bg-slate-50 p-6 text-slate-900 dark:bg-slate-900 dark:text-white">
    <div className="mx-auto max-w-5xl">
      <p className="text-sm uppercase tracking-[0.26em] text-cyan-600 dark:text-cyan-300">Projects</p>
      <h1 className="mt-2 text-3xl font-bold">Builds worth opening</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {projects.map((project, index) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-white/5"
          >
            <div className="flex items-center justify-between gap-3">
              <Github className="h-5 w-5 text-cyan-500" />
              <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-200">
                Open
              </span>
            </div>
            <h2 className="mt-4 text-xl font-semibold">{project.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                index === 0 ? "DSA" : index === 1 ? "Go" : "Open Source",
                index === 0 ? "Tracking" : index === 1 ? "CLI/Data" : "Contribution",
                "GitHub",
              ].map((tag) => (
                <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  </div>
);

export const ResumeApp = () => (
  <div className="h-full bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-white flex flex-col">
    <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-black/20">
      <div className="flex items-center gap-2 font-semibold">
        <FileText className="h-5 w-5 text-cyan-500" />
        Shashank_Tomar.pdf
      </div>
      <div className="flex gap-2">
        <a
          href={personalInfo.resume}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-200 px-3 py-2 text-sm dark:bg-white/10"
        >
          <ExternalLink className="h-4 w-4" />
          Open
        </a>
        <a
          href={personalInfo.resume}
          download
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-3 py-2 text-sm text-white"
        >
          <Download className="h-4 w-4" />
          Download
        </a>
      </div>
    </div>
    <iframe title="Resume" src={personalInfo.resume} className="h-full w-full border-0" />
  </div>
);

export const ContactApp = () => (
  <div className="flex h-full items-center justify-center bg-slate-50 p-6 dark:bg-slate-900">
    <div className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white">
      <p className="text-sm uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">
        Contact
      </p>
      <h2 className="mt-3 text-3xl font-bold">{personalInfo.name}</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Open to internships, mentoring, developer-facing roles, and thoughtful product work.
      </p>
      <div className="mt-6 grid gap-3 text-left">
        {[
          ["Email", personalInfo.email, `mailto:${personalInfo.email}`],
          ["Phone", personalInfo.phone, `tel:${personalInfo.phone}`],
          ["LinkedIn", "iamshashanktomar", personalInfo.linkedin],
          ["GitHub", "shashank-tomar-2004", personalInfo.github],
        ].map(([label, value, href]) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-white/10 dark:bg-black/20"
          >
            <span className="text-slate-500 dark:text-slate-400">{label}</span>
            <span className="font-medium">{value}</span>
          </a>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-slate-900 p-3 text-white dark:bg-white dark:text-slate-900"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-slate-900 p-3 text-white dark:bg-white dark:text-slate-900"
        >
          <Github className="h-5 w-5" />
        </a>
      </div>
    </div>
  </div>
);

export const NotesApp = () => {
  const defaultNote = "Interview prep\n\n- Resume opened\n- Projects checked\n- VS Code proof reviewed";
  const [note, setNote] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-os-note") || defaultNote;
    } catch {
      return defaultNote;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem("portfolio-os-note", note);
    } catch {}
  }, [note]);
  return (
    <div className="flex h-full bg-[#f5e7bd] text-slate-900 dark:bg-slate-950 dark:text-white">
      <aside className="w-48 border-r border-black/10 bg-black/5 p-4 dark:border-white/10 dark:bg-white/5">
        <p className="text-xs uppercase tracking-[0.24em] opacity-60">Notes</p>
        {["Interview", "Follow-up", "Ideas"].map((item) => (
          <div key={item} className="mt-3 rounded-2xl bg-white/55 p-3 text-sm font-semibold shadow-sm dark:bg-white/10">
            {item}
          </div>
        ))}
      </aside>
      <textarea
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="m-5 flex-1 resize-none rounded-[28px] border border-black/10 bg-[#fff8dc] p-6 text-base leading-7 text-slate-900 shadow-inner outline-none dark:border-white/10 dark:bg-slate-900 dark:text-amber-50"
      />
    </div>
  );
};

export const CalendarApp = () => {
  const today = new Date();
  const days = Array.from({ length: 35 }, (_, index) => index + 1);
  return (
    <div className="h-full bg-slate-50 p-6 text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <p className="text-sm uppercase tracking-[0.26em] text-cyan-600 dark:text-cyan-300">Calendar</p>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="mt-2 text-4xl font-bold">{today.toLocaleDateString([], { month: "long", year: "numeric" })}</h1>
            <p className="mt-2 text-slate-500 dark:text-slate-300">{today.toLocaleDateString([], { weekday: "long", day: "numeric" })}</p>
          </div>
          <div className="rounded-2xl bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-200">Portfolio review</div>
        </div>
        <div className="mt-6 grid grid-cols-7 gap-2 text-center text-sm">
          {["S", "M", "T", "W", "T", "F", "S"].map((day) => <p key={day} className="text-slate-400">{day}</p>)}
          {days.map((day) => (
            <div key={day} className={`rounded-2xl p-3 ${day === today.getDate() ? "bg-cyan-500 font-bold text-white" : "bg-slate-100 dark:bg-black/20"}`}>
              {day <= 31 ? day : ""}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const RecruiterChecklistApp = () => (
  <div className="h-full bg-slate-50 p-6 text-slate-900 dark:bg-slate-900 dark:text-white">
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
      <p className="text-sm uppercase tracking-[0.26em] text-cyan-600 dark:text-cyan-300">Recruiter Checklist</p>
      <h1 className="mt-2 text-3xl font-bold">Fast screening path</h1>
      <div className="mt-5 grid gap-3">
        {["Resume is one click away", "Projects are separated", "Contact links are ready", "VS Code has copyable proof", "AI Counselor can answer portfolio questions"].map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-black/20">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            <span className="text-sm">{item}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const TrashApp = () => {
  const initialItems = [
    "oldresume.docx",
    "phpisagoodlang.docx",
    "meme_folder.zip",
    "internet_explorer_setup.exe",
  ];
  const [items, setItems] = useState(initialItems);
  const [selected, setSelected] = useState("");

  return (
    <div className="flex h-full flex-col bg-slate-50 p-4 dark:bg-slate-900 dark:text-white">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
            Trash
          </p>
          <h2 className="mt-1 text-2xl font-semibold">Recovered Bin</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              if (!selected) return;
              setItems((current) => current.filter((item) => item !== selected));
              setSelected("");
            }}
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-medium text-white"
          >
            Restore
          </button>
          <button
            onClick={() => {
              setItems([]);
              setSelected("");
            }}
            className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white"
          >
            Empty
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto rounded-[24px] border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5">
        {items.length ? (
          <div className="space-y-2">
            {items.map((item) => (
              <button
                key={item}
                onClick={() => setSelected(item)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left ${
                  selected === item
                    ? "bg-cyan-50 text-slate-900 dark:bg-cyan-500/10 dark:text-white"
                    : "bg-slate-50 dark:bg-black/20"
                }`}
              >
                <Trash2 className="h-4 w-4 text-slate-500 dark:text-slate-300" />
                <span className="text-sm">{item}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-slate-500 dark:text-slate-400">
            <Trash2 className="h-16 w-16" />
            <p className="mt-3 text-sm">Trash is empty again.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export const BrowserApp = () => {
  const defaultUrl = "https://www.google.com/webhp?igu=1";
  const [address, setAddress] = useState(defaultUrl);
  const [currentUrl, setCurrentUrl] = useState(defaultUrl);
  const [history, setHistory] = useState([defaultUrl]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const goToUrl = useCallback(
    (rawValue) => {
      const url = normalizeUrl(rawValue);
      if (!url) return;
      setCurrentUrl(url);
      setAddress(url);
      setHistory((current) => [...current.slice(0, historyIndex + 1), url]);
      setHistoryIndex((current) => current + 1);
    },
    [historyIndex]
  );

  const navigateHistory = (direction) => {
    const nextIndex = historyIndex + direction;
    if (nextIndex < 0 || nextIndex >= history.length) return;
    setHistoryIndex(nextIndex);
    setCurrentUrl(history[nextIndex]);
    setAddress(history[nextIndex]);
  };

  return (
    <div className="flex h-full flex-col bg-slate-100 dark:bg-slate-900">
      <div className="border-b border-slate-200 bg-white/85 p-3 dark:border-white/10 dark:bg-black/25">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigateHistory(-1)}
            className="rounded-xl bg-slate-100 p-2 dark:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigateHistory(1)}
            className="rounded-xl bg-slate-100 p-2 dark:bg-white/10"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentUrl((value) => value)}
            className="rounded-xl bg-slate-100 p-2 dark:bg-white/10"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            onClick={() => goToUrl(defaultUrl)}
            className="rounded-xl bg-slate-100 p-2 dark:bg-white/10"
          >
            <Home className="h-4 w-4" />
          </button>
          <form
            className="flex min-w-[260px] flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-white/5"
            onSubmit={(event) => {
              event.preventDefault();
              goToUrl(address);
            }}
          >
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Paste any URL or search term"
              className="w-full bg-transparent text-sm outline-none"
            />
          </form>
          <button
            onClick={() => goToUrl(address)}
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-medium text-white"
          >
            Go
          </button>
        </div>
      </div>
      <div className="flex-1 bg-white dark:bg-slate-950">
        <iframe
          title="Portfolio Browser"
          src={currentUrl}
          className="h-full w-full border-0"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
};

export const VSCodeApp = () => {
  const [file, setFile] = useState(Object.keys(sourceCode)[0]);
  const [copied, setCopied] = useState(false);
  const [remoteCode, setRemoteCode] = useState({});
  const [status, setStatus] = useState("Curated fallback");
  const files = Object.keys(sourceCode);
  const currentCode = remoteCode[file] || sourceCode[file];

  useEffect(() => {
    let cancelled = false;
    const url = rawSourceUrls[file];
    if (!url || remoteCode[file]) {
      setStatus(remoteCode[file] ? "GitHub raw" : "Curated fallback");
      return undefined;
    }
    setStatus("Loading GitHub raw...");
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("raw unavailable");
        return response.text();
      })
      .then((text) => {
        if (cancelled) return;
        setRemoteCode((current) => ({ ...current, [file]: text }));
        setStatus("GitHub raw");
      })
      .catch(() => {
        if (!cancelled) setStatus("Curated fallback");
      });
    return () => {
      cancelled = true;
    };
  }, [file, remoteCode]);

  const copyFile = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex h-full bg-[#1e1e1e] text-white">
      <div className="flex w-12 flex-col items-center gap-4 border-r border-white/10 bg-[#181818] py-4 text-slate-400">
        {[File, Search, Github, Settings].map((Icon, index) => (
          <Icon key={index} className={`h-5 w-5 ${index === 0 ? "text-white" : ""}`} />
        ))}
      </div>
      <aside className="w-64 border-r border-white/10 bg-[#252526] p-3">
        <p className="mb-3 text-xs uppercase tracking-[0.26em] text-slate-400">Portfolio OS</p>
        <div className="mb-3 rounded-lg bg-black/25 p-2 text-xs leading-5 text-slate-300">
          Curated project tree. Files are readable and copyable like a real code walkthrough.
        </div>
        <div className="space-y-1">
          {files.map((name) => (
            <button
              key={name}
              onClick={() => setFile(name)}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${
                file === name ? "bg-white/10" : "hover:bg-white/5"
              }`}
            >
              <File className="h-4 w-4 text-cyan-300" />
              <span className="truncate">{name}</span>
            </button>
          ))}
        </div>
        <button
          onClick={() => window.open(personalInfo.github, "_blank", "noopener,noreferrer")}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/15"
        >
          <Github className="h-4 w-4" />
          Open GitHub
        </button>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex border-b border-white/10 bg-[#252526] text-xs">
          {files.slice(0, 3).map((name) => (
            <button key={name} onClick={() => setFile(name)} className={`border-r border-white/10 px-4 py-2 ${file === name ? "bg-[#1e1e1e] text-white" : "text-slate-400"}`}>
              {name.split("/").pop()}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1e1e1e] px-4 py-2 text-xs text-slate-300">
          <div>
            <span className="text-slate-100">{file}</span>
            <span className="ml-3 text-slate-500">{currentCode.split("\n").length} lines</span>
            <span className="ml-3 rounded bg-cyan-400/10 px-2 py-0.5 text-cyan-200">{status}</span>
          </div>
          <button
            onClick={copyFile}
            className="rounded-md bg-white/10 px-3 py-1.5 hover:bg-white/15"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="flex-1 overflow-auto p-5 font-mono text-sm leading-7 text-slate-200">
          <pre className="whitespace-pre-wrap">
            {currentCode.split("\n").map((line, index) => `${String(index + 1).padStart(3, " ")}  ${line}`).join("\n")}
          </pre>
        </div>
      </div>
    </div>
  );
};

export const TerminalApp = () => {
  const [history, setHistory] = useState([
    { type: "text", value: "Welcome. Commands: help, about, projects, resume, hr, tech, contact, meme, ls, whoami, date, clear" },
  ]);
  const [input, setInput] = useState("");
  const handleCommand = async (rawValue) => {
    const command = rawValue.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      return;
    }
    const lines = [{ type: "text", value: `user@portfolio:~$ ${rawValue}` }];
    if (command === "help") {
      lines.push({ type: "text", value: "Available: about, projects, resume, hr, tech, contact, ai, meme, ls, whoami, date, clear" });
    } else if (command === "about") {
      lines.push({ type: "text", value: personalInfo.intro });
    } else if (command === "projects") {
      lines.push({ type: "text", value: projects.map((item) => `${item.title}: ${item.description}`).join("\n") });
    } else if (command === "resume") {
      lines.push({ type: "text", value: `${window.location.origin}${personalInfo.resume}` });
    } else if (command === "hr") {
      lines.push({ type: "text", value: "Mentoring, communication, competitive programming proof, and fast recruiter flow are the strongest screening signals." });
    } else if (command === "tech") {
      lines.push({ type: "text", value: "Go, Java, C++, React, DSA, and product-style interface execution show up across the portfolio." });
    } else if (command === "contact") {
      lines.push({ type: "text", value: `${personalInfo.email}\n${personalInfo.linkedin}\n${personalInfo.github}` });
    } else if (command === "ai") {
      lines.push({ type: "text", value: "Try the AI Counselor app for portfolio-specific Q&A." });
    } else if (command === "meme") {
      lines.push({ type: "text", value: "Fetching random meme..." });
      try {
        const response = await fetch("https://meme-api.com/gimme");
        const meme = await response.json();
        if (meme?.url) {
          lines.push({ type: "image", value: meme.url, title: meme.title || "Random meme" });
        } else {
          lines.push({ type: "text", value: "Meme API did not return an image this time." });
        }
      } catch {
        lines.push({ type: "text", value: "Meme fetch failed. The internet has chosen silence." });
      }
    } else if (command === "ls") {
      lines.push({ type: "text", value: "about  resume  projects  vscode  weather  games  trash" });
    } else if (command === "whoami") {
      lines.push({ type: "text", value: "visitor@portfolio-os" });
    } else if (command === "date") {
      lines.push({ type: "text", value: new Date().toString() });
    } else {
      lines.push({ type: "text", value: `Command not found: ${rawValue}` });
    }
    setHistory((current) => [...current, ...lines]);
  };

  return (
    <div className="flex h-full flex-col bg-[#11161d] p-3 font-mono text-sm text-slate-200">
      <div className="flex-1 overflow-auto space-y-1">
        {history.map((line, index) => (
          <div key={`${line.value}-${index}`} className="whitespace-pre-wrap leading-6">
            {line.type === "image" ? (
              <div className="my-3 max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                <img src={line.value} alt={line.title} className="max-h-72 w-full object-contain" />
                <p className="px-3 py-2 text-xs text-white/60">{line.title}</p>
              </div>
            ) : (
              line.value
            )}
          </div>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleCommand(input);
          setInput("");
        }}
        className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3"
      >
        <span className="text-emerald-300">user@portfolio:~$</span>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="w-full bg-transparent outline-none"
        />
      </form>
    </div>
  );
};

export const SpotifyApp = () => (
  <iframe
    title="Spotify"
    src="https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator&theme=0"
    className="h-full w-full border-0"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  />
);

export const YoutubeApp = () => {
  const [video, setVideo] = useState(youtubeVideos[0]);
  const [query, setQuery] = useState("");
  const [embedUrl, setEmbedUrl] = useState(`https://www.youtube.com/embed/${youtubeVideos[0].id}`);

  const loadVideo = (item) => {
    setVideo(item);
    setEmbedUrl(`https://www.youtube.com/embed/${item.id}`);
  };

  const searchYoutube = (value) => {
    const term = value.trim();
    if (!term) return;
    setVideo({
      id: term,
      title: `Search: ${term}`,
      subtitle: "YouTube search embed",
    });
    setEmbedUrl(`https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(term)}`);
  };

  return (
    <div className="flex h-full bg-slate-100 dark:bg-slate-950">
      <div className="flex-1 p-4">
        <div className="mb-3 flex items-center gap-2 rounded-[22px] border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-white/5 dark:text-white">
          <Youtube className="h-4 w-4 text-red-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                searchYoutube(query);
              }
            }}
            placeholder="Search YouTube"
            className="w-full bg-transparent text-sm outline-none"
          />
          <button
            onClick={() => searchYoutube(query)}
            className="rounded-xl bg-red-500 px-3 py-1.5 text-xs font-medium text-white"
          >
            Search
          </button>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-black shadow-sm dark:border-white/10">
          <iframe
            title={video.title}
            src={embedUrl}
            className="aspect-video w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
      <aside className="w-80 overflow-y-auto border-l border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-black/25">
        <h3 className="text-lg font-semibold dark:text-white">YouTube</h3>
        <div className="mt-4 space-y-3">
          {youtubeVideos.map((item) => (
            <button
              key={item.id}
              onClick={() => loadVideo(item)}
              className={`w-full rounded-2xl border p-3 text-left ${
                item.id === video.id
                  ? "border-red-400 bg-red-50 dark:border-red-400/70 dark:bg-red-500/10"
                  : "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white"
              }`}
            >
              <p className="font-semibold">{item.title}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.subtitle}</p>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
};

export const WeatherApp = () => {
  const [city, setCity] = useState(weatherCities[0]);
  const [forecast, setForecast] = useState(null);
  const [status, setStatus] = useState("Loading weather...");
  const [query, setQuery] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const loadWeather = async () => {
      setStatus("Loading weather...");
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,apparent_temperature,wind_speed_10m,weather_code&hourly=temperature_2m&forecast_days=1&timezone=${city.tz}`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Weather request failed");
        const data = await response.json();
        if (cancelled) return;
        setForecast(data);
        setStatus("");
      } catch (error) {
        if (cancelled) return;
        setForecast(null);
        setStatus("Live weather is unavailable right now. The app is ready for browsers that allow the fetch.");
      }
    };
    loadWeather();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [city]);

  const searchCity = async () => {
    const term = query.trim();
    if (!term) return;
    setSearchStatus("Searching...");
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          term
        )}&count=1&language=en&format=json`
      );
      if (!response.ok) throw new Error("City search failed");
      const data = await response.json();
      const result = data.results?.[0];
      if (!result) {
        setSearchStatus("City not found");
        return;
      }
      setCity({
        id: `${result.name}-${result.latitude}-${result.longitude}`,
        name: `${result.name}${result.admin1 ? `, ${result.admin1}` : ""}`,
        lat: result.latitude,
        lon: result.longitude,
        tz: result.timezone || "auto",
      });
      setSearchStatus("");
    } catch {
      setSearchStatus("Search unavailable");
    }
  };

  const temperature = forecast?.current?.temperature_2m;
  const feelsLike = forecast?.current?.apparent_temperature;
  const wind = forecast?.current?.wind_speed_10m;

  return (
    <div className="h-full overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.28),transparent_45%),linear-gradient(180deg,#08111f,#0f172a_58%,#111827)] p-6 text-white">
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="flex gap-2 rounded-[22px] border border-white/10 bg-white/8 p-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") searchCity();
            }}
            placeholder="Search city"
            className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-white/45"
          />
          <button
            onClick={searchCity}
            className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-medium text-slate-950"
          >
            Search
          </button>
        </div>
        {searchStatus ? <p className="text-sm text-white/60">{searchStatus}</p> : null}
        <div className="flex flex-wrap gap-2">
          {weatherCities.map((item) => (
            <button
              key={item.id}
              onClick={() => setCity(item)}
              className={`rounded-full px-4 py-2 text-sm ${
                city.id === item.id ? "bg-white text-slate-900" : "bg-white/10"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <SectionCard title={city.name} eyebrow="Weather">
          {forecast ? (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-white/8 p-5">
                <p className="text-5xl font-bold">{Math.round(temperature)}°C</p>
                <p className="mt-2 text-sm text-white/70">Current temperature</p>
              </div>
              <div className="rounded-2xl bg-white/8 p-5">
                <p className="text-3xl font-semibold">{Math.round(feelsLike)}°C</p>
                <p className="mt-2 text-sm text-white/70">Feels like</p>
              </div>
              <div className="rounded-2xl bg-white/8 p-5">
                <p className="text-3xl font-semibold">{Math.round(wind)} km/h</p>
                <p className="mt-2 text-sm text-white/70">Wind speed</p>
              </div>
            </div>
          ) : (
            <p className="text-sm leading-6 text-white/75">{status}</p>
          )}
        </SectionCard>
      </div>
    </div>
  );
};

export const SnakeApp = () => {
  const gridSize = 14;
  const initialSnake = [
    { x: 6, y: 7 },
    { x: 5, y: 7 },
  ];
  const [snake, setSnake] = useState(initialSnake);
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [food, setFood] = useState({ x: 9, y: 7 });
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const onKeyDown = (event) => {
      const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
      };
      if (map[event.key]) {
        event.preventDefault();
        setDirection(map[event.key]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setSnake((current) => {
        const head = current[0];
        const nextHead = {
          x: (head.x + direction.x + gridSize) % gridSize,
          y: (head.y + direction.y + gridSize) % gridSize,
        };
        if (current.some((segment) => segment.x === nextHead.x && segment.y === nextHead.y)) {
          setRunning(false);
          return current;
        }
        const nextSnake = [nextHead, ...current];
        if (nextHead.x === food.x && nextHead.y === food.y) {
          setScore((value) => value + 1);
          setFood({
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize),
          });
          return nextSnake;
        }
        nextSnake.pop();
        return nextSnake;
      });
    }, 180);
    return () => clearInterval(timer);
  }, [direction, food.x, food.y, running]);

  const reset = () => {
    setSnake(initialSnake);
    setDirection({ x: 1, y: 0 });
    setFood({ x: 9, y: 7 });
    setScore(0);
    setRunning(true);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 bg-[#07130f] p-6 text-white">
      <div className="flex w-full max-w-xl items-center justify-between rounded-2xl border border-lime-400/20 bg-black/30 px-4 py-3">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-lime-300/70">Snake</p>
          <p className="text-lg font-semibold">Score {score}</p>
        </div>
        <button
          onClick={reset}
          className="rounded-xl bg-lime-400 px-4 py-2 text-sm font-semibold text-slate-950"
        >
          Restart
        </button>
      </div>
      <div
        className="grid gap-1 rounded-[28px] border border-lime-400/20 bg-black/40 p-4"
        style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: gridSize * gridSize }).map((_, index) => {
          const x = index % gridSize;
          const y = Math.floor(index / gridSize);
          const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={`${x}-${y}`}
              className={`h-5 w-5 rounded-[6px] ${
                isSnake ? "bg-lime-400" : isFood ? "bg-rose-400" : "bg-white/5"
              }`}
            />
          );
        })}
      </div>
      {!running ? (
        <p className="text-sm text-rose-300">Game over. Restart and try a tighter turn.</p>
      ) : (
        <p className="text-sm text-white/65">Use arrow keys. This one exists purely for recruiter morale.</p>
      )}
    </div>
  );
};

export const MemoryApp = () => {
  const icons = ["React", "Go", "DSA", "AI", "UI", "OS"];
  const makeDeck = () =>
    icons
      .flatMap((value) => [value, value])
      .map((value, index) => ({ id: `${value}-${index}-${Math.random()}`, value }))
      .sort(() => Math.random() - 0.5);
  const [cards, setCards] = useState(makeDeck);
  const [picked, setPicked] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (picked.length !== 2) return undefined;
    const [first, second] = picked;
    setMoves((value) => value + 1);
    const timer = window.setTimeout(() => {
      if (first.value === second.value) {
        setMatched((current) => [...current, first.id, second.id]);
      }
      setPicked([]);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [picked]);

  const reset = () => {
    setCards(makeDeck());
    setPicked([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div className="flex h-full flex-col bg-[#101827] p-5 text-white">
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Memory</p>
          <p className="text-lg font-semibold">Moves {moves}</p>
        </div>
        <button onClick={reset} className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
          Restart
        </button>
      </div>
      <div className="grid flex-1 grid-cols-4 gap-3">
        {cards.map((card) => {
          const visible = picked.some((item) => item.id === card.id) || matched.includes(card.id);
          return (
            <button
              key={card.id}
              onClick={() => {
                if (visible || picked.length === 2) return;
                setPicked((current) => [...current, card]);
              }}
              className={`rounded-2xl border text-lg font-bold transition-all ${
                visible
                  ? "border-cyan-300 bg-cyan-400 text-slate-950"
                  : "border-white/10 bg-white/8 text-white hover:bg-white/14"
              }`}
            >
              {visible ? card.value : "?"}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ReflexApp = () => {
  const [target, setTarget] = useState({ x: 42, y: 48 });
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setTimeLeft((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const start = () => {
    setScore(0);
    setTimeLeft(20);
    setRunning(true);
    setTarget({ x: 42, y: 48 });
  };

  const hit = () => {
    if (!running) return;
    setScore((value) => value + 1);
    setTarget({
      x: 8 + Math.random() * 76,
      y: 12 + Math.random() * 68,
    });
  };

  return (
    <div className="flex h-full flex-col bg-[#111827] p-5 text-white">
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-rose-200">Reflex</p>
          <p className="text-lg font-semibold">Score {score} · {timeLeft}s</p>
        </div>
        <button onClick={start} className="rounded-xl bg-rose-400 px-4 py-2 text-sm font-semibold text-slate-950">
          {running ? "Restart" : "Start"}
        </button>
      </div>
      <div className="relative flex-1 overflow-hidden rounded-[28px] border border-white/10 bg-black/30">
        {running ? (
          <button
            onClick={hit}
            className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400 shadow-[0_0_30px_rgba(251,113,133,0.65)]"
            style={{ left: `${target.x}%`, top: `${target.y}%` }}
            aria-label="Hit target"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-center text-sm text-white/70">
            Hit the moving target as many times as possible in 20 seconds.
          </div>
        )}
      </div>
    </div>
  );
};

export const CalculatorApp = () => {
  const [value, setValue] = useState("");
  const press = (token) => {
    if (token === "C") {
      setValue("");
      return;
    }
    if (token === "=") {
      try {
        setValue(calculateExpression(value.replace(/x/g, "*")));
      } catch {
        setValue("Error");
      }
      return;
    }
    setValue((current) => current + token);
  };
  const buttons = ["C", "%", "/", "x", "7", "8", "9", "-", "4", "5", "6", "+", "1", "2", "3", "0", ".", "="];
  return (
    <div className="flex h-full flex-col bg-slate-100 p-3 dark:bg-slate-900">
      <div className="mb-3 flex min-h-[120px] items-end justify-end rounded-[28px] bg-white p-4 text-right font-mono text-4xl shadow-sm dark:bg-white/5 dark:text-white">
        {value || "0"}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((button) => (
          <button
            key={button}
            onClick={() => press(button)}
            className={`rounded-2xl px-4 py-4 text-lg font-semibold ${
              ["/", "x", "-", "+", "="].includes(button)
                ? "bg-cyan-500 text-white"
                : button === "C" || button === "%"
                ? "bg-slate-300 text-slate-900 dark:bg-white/15 dark:text-white"
                : "bg-white text-slate-900 dark:bg-white/8 dark:text-white"
            } ${button === "0" ? "col-span-2" : ""}`}
          >
            {button}
          </button>
        ))}
      </div>
    </div>
  );
};

export const AICounselorApp = ({ uiPrefs }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Ask me about Shashank's portfolio, projects, mentoring work, or role fit.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || loading || !uiPrefs.aiEnabled) return;
    const userText = input.trim();
    setMessages((current) => [...current, { role: "user", text: userText }]);
    setInput("");
    setLoading(true);
    const context = JSON.stringify({ personalInfo, education, experiences, achievements, projects });
    const reply = await callGeminiAPI(`${context}\nUser question: ${userText}`);
    setMessages((current) => [...current, { role: "assistant", text: reply }]);
    setLoading(false);
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-slate-900">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {!uiPrefs.aiEnabled ? (
          <div className="rounded-2xl border border-amber-300/40 bg-amber-100/70 p-4 text-sm text-amber-900 dark:border-amber-300/20 dark:bg-amber-400/10 dark:text-amber-100">
            AI is paused in Settings right now.
          </div>
        ) : null}
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${
              message.role === "user"
                ? "ml-auto bg-cyan-500 text-white"
                : "bg-white text-slate-800 shadow-sm dark:bg-white/5 dark:text-slate-100"
            }`}
          >
            {message.text}
          </div>
        ))}
        {loading ? <div className="text-sm text-slate-500 dark:text-slate-400">Thinking...</div> : null}
      </div>
      <div className="border-t border-slate-200 p-3 dark:border-white/10">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about projects, roles, experience..."
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
          <button
            type="submit"
            className="rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-medium text-white"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export const SettingsApp = ({
  theme,
  toggleTheme,
  visitorMode,
  onVisitorModeChange,
  uiPrefs,
  onUpdatePrefs,
  onLockNow,
  onPreviewSound,
}) => {
  const sections = ["Appearance", "Devices", "Desktop", "Security"];
  const [section, setSection] = useState("Appearance");
  const accentClasses = {
    cyan: "border-cyan-400 bg-cyan-500 text-white",
    emerald: "border-emerald-400 bg-emerald-500 text-white",
    rose: "border-rose-400 bg-rose-500 text-white",
    amber: "border-amber-300 bg-amber-400 text-slate-950",
  };
  const sectionIcons = {
    Appearance: Palette,
    Devices: Volume2,
    Desktop: Monitor,
    Security: Shield,
  };

  const ToggleRow = ({ title, description, value, onToggle }) => (
    <button
      type="button"
      onMouseDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      aria-pressed={value}
      className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-4 text-left transition-colors ${
        value
          ? "border-cyan-500 bg-cyan-100 text-slate-950 shadow-[inset_4px_0_0_rgba(6,182,212,1)] hover:bg-cyan-200/80 dark:border-cyan-300/65 dark:bg-slate-900 dark:text-white dark:shadow-[inset_4px_0_0_rgba(34,211,238,1)] dark:hover:bg-slate-800"
          : "border-slate-300 bg-white text-slate-950 hover:border-cyan-400 hover:bg-white dark:border-white/15 dark:bg-slate-950 dark:text-white dark:hover:border-cyan-300/60 dark:hover:bg-slate-900"
      }`}
    >
      <div>
        <p className="font-semibold">{title}</p>
        <p className={`mt-1 text-sm ${value ? "text-slate-600 dark:text-slate-200" : "text-slate-500 dark:text-slate-400"}`}>
          {description}
        </p>
      </div>
      <span
        className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
          value
            ? "bg-cyan-600 text-white dark:bg-cyan-300 dark:text-slate-950"
            : "bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300"
        }`}
      >
        {value ? <CheckCircle2 className="h-3 w-3" /> : <X className="h-3 w-3" />}
        {value ? "On" : "Off"}
      </span>
    </button>
  );

  return (
    <div className="flex h-full w-full bg-slate-100 dark:bg-slate-950">
      <aside className="w-52 border-r border-slate-200 bg-white/80 p-4 dark:border-white/10 dark:bg-black/20">
        <p className="mb-3 text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">
          Settings
        </p>
        <div className="space-y-1">
          {sections.map((item) => (
            (() => {
              const Icon = sectionIcons[item];
              return (
                <button
                  key={item}
                  onMouseDown={(event) => event.stopPropagation()}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSection(item);
                  }}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm ${
                    section === item
                      ? "bg-cyan-500 text-white shadow-[inset_4px_0_0_rgba(255,255,255,0.45)]"
                      : "text-slate-700 hover:bg-cyan-50 dark:text-cyan-100 dark:hover:bg-white/5"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${section === item ? "text-white" : "text-cyan-600 dark:text-cyan-300"}`} strokeWidth={2.4} />
                  {item}
                </button>
              );
            })()
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1 overflow-y-auto p-5 space-y-4">
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-cyan-600 dark:text-cyan-300">
            {section}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            Make the shell yours
          </h2>
        </div>

        {section === "Appearance" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ToggleRow
              title="Dark mode"
              description="Switch between the daytime and cinematic shell."
              value={theme === "dark"}
              onToggle={toggleTheme}
            />
            <ToggleRow
              title="Wallpaper dim"
              description="Keep text readable without making dark mode overly washed out."
              value={uiPrefs.wallpaperDim}
              onToggle={() => onUpdatePrefs({ wallpaperDim: !uiPrefs.wallpaperDim })}
            />
            <ToggleRow
              title="Smooth transitions"
              description="Use slower palette fades when switching themes."
              value={uiPrefs.smoothTheme}
              onToggle={() => onUpdatePrefs({ smoothTheme: !uiPrefs.smoothTheme })}
            />
            <div className="rounded-2xl border border-slate-300 bg-white p-4 text-slate-950 dark:border-white/15 dark:bg-slate-950 dark:text-white">
              <p className="font-semibold dark:text-white">Menu surface</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Choose opaque when wallpaper/icons must not show behind menus.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  ["opaque", "Opaque"],
                  ["blur", "100% blur"],
                ].map(([mode, label]) => (
                  <button
                    key={mode}
                    onClick={() => onUpdatePrefs({ surfaceMode: mode })}
                    className={`rounded-xl border px-3 py-2 text-left text-sm font-semibold ${
                      uiPrefs.surfaceMode === mode
                        ? "border-cyan-400 bg-cyan-500 text-white"
                        : "border-slate-300 bg-slate-50 text-slate-800 hover:border-cyan-400 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-slate-900"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-300 bg-white p-4 text-slate-950 dark:border-white/15 dark:bg-slate-950 dark:text-white">
              <p className="font-semibold dark:text-white">Accent</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {["cyan", "emerald", "rose", "amber"].map((accent) => (
                  <button
                    key={accent}
                    onClick={() => onUpdatePrefs({ accent })}
                    className={`rounded-xl border px-3 py-2 text-left text-sm font-semibold capitalize transition-colors ${
                      uiPrefs.accent === accent
                        ? accentClasses[accent]
                        : "border-slate-300 bg-slate-50 text-slate-700 hover:border-cyan-400 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-slate-900"
                    }`}
                  >
                    {accent}
                  </button>
                ))}
              </div>
              <div className={`mt-3 rounded-xl border px-3 py-2 text-sm font-semibold ${accentClasses[uiPrefs.accent]}`}>
                Active accent: {uiPrefs.accent}
              </div>
            </div>
          </div>
        ) : null}

        {section === "Devices" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ToggleRow
              title="Wi-Fi"
              description="Toggle connected shell mode for the system tray and control center."
              value={uiPrefs.wifiEnabled}
              onToggle={() => onUpdatePrefs({ wifiEnabled: !uiPrefs.wifiEnabled })}
            />
            <ToggleRow
              title="Sound cues"
              description="Enable UI chimes for system interactions."
              value={uiPrefs.soundEnabled}
              onToggle={() => onUpdatePrefs({ soundEnabled: !uiPrefs.soundEnabled })}
            />
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold dark:text-white">Brightness</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Dim or brighten the full desktop overlay.
                  </p>
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {uiPrefs.brightness}%
                </span>
              </div>
              <input
                type="range"
                min="45"
                max="100"
                value={uiPrefs.brightness}
                onChange={(event) =>
                  onUpdatePrefs({ brightness: Number(event.target.value) })
                }
                className="mt-4 w-full accent-cyan-500"
              />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold dark:text-white">Volume</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Master volume for UI previews and taskbar controls.
                  </p>
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {uiPrefs.volume}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={uiPrefs.volume}
                onChange={(event) => onUpdatePrefs({ volume: Number(event.target.value) })}
                className="mt-4 w-full accent-cyan-500"
              />
              <button
                onClick={onPreviewSound}
                className="mt-4 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-medium text-white"
              >
                Test sound
              </button>
            </div>
          </div>
        ) : null}

        {section === "Desktop" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ToggleRow
              title="Dock magnification"
              description="Make taskbar icons swell on hover like a more animated desktop."
              value={uiPrefs.dockMagnify}
              onToggle={() => onUpdatePrefs({ dockMagnify: !uiPrefs.dockMagnify })}
            />
            <ToggleRow
              title="Floating chips"
              description="Show ambient labels in the themed desktop backgrounds."
              value={uiPrefs.floatingChips}
              onToggle={() => onUpdatePrefs({ floatingChips: !uiPrefs.floatingChips })}
            />
            <ToggleRow
              title="24-hour clock"
              description="Switch tray time between 24-hour and 12-hour formats."
              value={uiPrefs.use24HourClock}
              onToggle={() => onUpdatePrefs({ use24HourClock: !uiPrefs.use24HourClock })}
            />
            <ToggleRow
              title="Desktop hints"
              description="Show small helper cues inside the current mode."
              value={uiPrefs.tipsEnabled}
              onToggle={() => onUpdatePrefs({ tipsEnabled: !uiPrefs.tipsEnabled })}
            />
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 lg:col-span-2">
              <p className="font-semibold dark:text-white">Visitor mode</p>
              <div className="mt-3 grid gap-2 md:grid-cols-3">
                {Object.entries(desktopPresets).map(([key, preset]) => (
                  <button
                    key={key}
                    onClick={() => onVisitorModeChange(key)}
                    className={`rounded-2xl border p-4 text-left transition-colors ${
                      visitorMode === key
                        ? "border-cyan-400 bg-cyan-50 shadow-[inset_0_4px_0_rgba(6,182,212,0.75)] dark:bg-cyan-500/10"
                        : "border-slate-200 bg-slate-50 hover:border-cyan-300 hover:bg-cyan-50/60 dark:border-white/10 dark:bg-black/20 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-400/10"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold dark:text-white">{preset.title}</p>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        visitorMode === key
                          ? "bg-cyan-600 text-white dark:bg-cyan-300 dark:text-slate-950"
                          : "bg-slate-200 text-slate-500 dark:bg-white/10 dark:text-slate-300"
                      }`}>
                        {visitorMode === key ? "Active" : "Open"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{preset.subtitle}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {section === "Security" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ToggleRow
              title="AI counselor"
              description="Pause or enable AI-driven portfolio Q&A."
              value={uiPrefs.aiEnabled}
              onToggle={() => onUpdatePrefs({ aiEnabled: !uiPrefs.aiEnabled })}
            />
            <ToggleRow
              title="Motion system"
              description="Keep launcher, panel, and window animations active."
              value={uiPrefs.motionEnabled}
              onToggle={() => onUpdatePrefs({ motionEnabled: !uiPrefs.motionEnabled })}
            />
            <button
              onClick={onLockNow}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-left dark:border-white/10 dark:bg-white/5"
            >
              <p className="font-semibold dark:text-white">Switch user</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Return to the visitor mode chooser and close all windows.
              </p>
            </button>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-white/5">
              <p className="font-semibold dark:text-white">System note</p>
              <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Browser navigation, control-center toggles, sound preview, brightness, dock magnification, and mode switching are all live now.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
