import { Bell, Bot, Brain, Calculator, CalendarDays, CheckCircle2, CloudSun, Crosshair, FileText, FolderOpen, Gamepad2, Mail, Search, Settings, StickyNote, TerminalSquare, Trash2, User, Youtube } from "lucide-react";
import chromeIcon from "../assets/chrome.svg";
import spotifyIcon from "../assets/spotify.svg";
import vscodeIcon from "../assets/vscode.svg";
import { AboutApp, AICounselorApp, BrowserApp, CalculatorApp, CalendarApp, CommandPaletteApp, ContactApp, NotesApp, NotificationsApp, ProjectsApp, RecruiterChecklistApp, ReflexApp, ResumeApp, SettingsApp, SnakeApp, SpotifyApp, TerminalApp, TrashApp, VSCodeApp, WeatherApp, YoutubeApp, MemoryApp } from "./PortfolioApps";

export const apps = [
  { id: "about", name: "About Me", icon: User, component: AboutApp },
  { id: "contact", name: "Contact", icon: Mail, component: ContactApp, badge: "Mail" },
  { id: "commands", name: "Commands", icon: Search, component: CommandPaletteApp },
  { id: "notifications", name: "Notifications", icon: Bell, component: NotificationsApp },
  { id: "browser", name: "Chrome", icon: chromeIcon, component: BrowserApp },
  { id: "vscode", name: "VS Code", icon: vscodeIcon, component: VSCodeApp },
  { id: "terminal", name: "Terminal", icon: TerminalSquare, component: TerminalApp },
  { id: "projects", name: "Projects", icon: FolderOpen, component: ProjectsApp, badge: "Work" },
  { id: "resume", name: "Resume", icon: FileText, component: ResumeApp, badge: "CV" },
  { id: "checklist", name: "Checklist", icon: CheckCircle2, component: RecruiterChecklistApp, badge: "HR" },
  { id: "notes", name: "Notes", icon: StickyNote, component: NotesApp },
  { id: "calendar", name: "Calendar", icon: CalendarDays, component: CalendarApp },
  { id: "spotify", name: "Spotify", icon: spotifyIcon, component: SpotifyApp },
  { id: "youtube", name: "YouTube", icon: Youtube, component: YoutubeApp },
  { id: "weather", name: "Weather", icon: CloudSun, component: WeatherApp },
  { id: "snake", name: "Snake", icon: Gamepad2, component: SnakeApp, badge: "Game" },
  { id: "memory", name: "Memory", icon: Brain, component: MemoryApp, badge: "Game" },
  { id: "reflex", name: "Reflex", icon: Crosshair, component: ReflexApp, badge: "Game" },
  { id: "calculator", name: "Calculator", icon: Calculator, component: CalculatorApp },
  { id: "settings", name: "Settings", icon: Settings, component: SettingsApp },
  { id: "ai", name: "AI Counselor", icon: Bot, component: AICounselorApp },
  { id: "trash", name: "Trash", icon: Trash2, component: TrashApp },
];

export const defaultUiPrefs = {
  accent: "cyan",
  brightness: 86,
  wifiEnabled: true,
  soundEnabled: true,
  volume: 62,
  wallpaperDim: true,
  floatingChips: true,
  use24HourClock: true,
  tipsEnabled: true,
  aiEnabled: true,
  motionEnabled: true,
  smoothTheme: true,
  dockMagnify: true,
  surfaceMode: "opaque",
  themeMode: "dark",
};

