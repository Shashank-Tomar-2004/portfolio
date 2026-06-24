import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Battery, Bot, Brain, CloudSun, Code2, Crosshair, FileText,
  FolderOpen, Gamepad2, Globe, Mail, Maximize2, Minimize2, Monitor, Power,
  Search, Shield, Sparkles, Users, Volume1, Volume2, VolumeX, Wifi,
  WifiOff, X, Youtube, User
} from "lucide-react";
import spotifyIcon from "../assets/spotify.svg";
import { desktopPresets, personalInfo } from "../data/portfolioData";
import { animateWithGsap } from "../utils/shellUtils";
import { SectionCard, ThemedIcon, brandAppIds } from "../components/primitives";

export const OnboardingHint = ({ onDismiss }) => (
  <div className="absolute right-5 top-5 z-30 w-72 rounded-[28px] border border-cyan-300/25 bg-slate-950/92 p-4 text-white shadow-[0_20px_70px_rgba(0,0,0,0.4)]">
    <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Quick hint</p>
    <p className="mt-2 text-sm leading-6 text-white/75">Use Ctrl+Space for launcher, Esc to close panels, and drag taskbar icons to reorder them.</p>
    <button onClick={onDismiss} className="mt-3 rounded-xl bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950">Got it</button>
  </div>
);

export const DesktopContextMenu = ({ point, onOpen, onSwitchMode, onLock, onClose }) => {
  if (!point) return null;
  const items = [
    ["Open Settings", () => onOpen("settings")],
    ["Open Commands", () => onOpen("commands")],
    ["Switch Recruiter", () => onSwitchMode("recruiter")],
    ["Switch Engineer", () => onSwitchMode("engineer")],
    ["Lock Screen", onLock],
  ];
  return (
    <div
      className="absolute z-50 w-56 rounded-[22px] border border-white/10 bg-slate-950 p-2 text-sm text-white shadow-[0_20px_70px_rgba(0,0,0,0.45)]"
      style={{ left: point.x, top: point.y }}
      onMouseDown={(event) => event.stopPropagation()}
    >
      {items.map(([label, action]) => (
        <button
          key={label}
          onClick={() => {
            action();
            onClose();
          }}
          className="w-full rounded-2xl px-3 py-2 text-left hover:bg-white/10"
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export const LockOverlay = ({ onUnlock, onSwitchUser }) => (
  <div className="absolute inset-0 z-[70] flex items-center justify-center bg-black/82 text-white backdrop-blur-[30px]">
    <div className="w-full max-w-sm rounded-[32px] border border-white/10 bg-slate-950/90 p-6 text-center shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-cyan-400 text-slate-950">
        <User className="h-10 w-10" />
      </div>
      <h2 className="mt-4 text-2xl font-bold">{personalInfo.name}</h2>
      <p className="mt-2 text-sm text-white/60">Portfolio OS is locked.</p>
      <div className="mt-5 flex gap-2">
        <button onClick={onUnlock} className="flex-1 rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950">Unlock</button>
        <button onClick={onSwitchUser} className="flex-1 rounded-2xl bg-white/10 px-4 py-3 font-semibold">Switch</button>
      </div>
    </div>
  </div>
);


export const RecruiterDesktop = ({ onOpen }) => {
  return (
    <div className="absolute inset-0 overflow-hidden px-6 pb-24 pt-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(16,185,129,0.2),transparent_22%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.14),transparent_24%),radial-gradient(circle_at_78%_80%,rgba(251,113,133,0.12),transparent_24%)]" />
      <div className="relative ml-36 hidden max-w-[820px] grid-cols-[1.15fr_0.85fr] gap-4 xl:grid">
        <SectionCard title={personalInfo.name} eyebrow="Hiring Desk">
          <div className="grid grid-cols-3 gap-3">
            {[
              ["350+", "students"],
              ["40%", "completion lift"],
              ["CF Expert", "rank"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-white/12 p-4">
                <p className="text-2xl font-bold text-emerald-300">{value}</p>
                <p className="mt-1 text-xs text-white/80">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-black/35 p-4">
            <p className="text-sm font-semibold text-emerald-200">Best quick fit</p>
            <p className="mt-2 text-sm leading-6 text-white/90">
              SDE intern, DSA mentor, and DevRel-style roles where proof, teaching, and communication matter.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => onOpen("resume")} className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950">
              Open Resume
            </button>
            <button onClick={() => onOpen("contact")} className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950">
              Contact
            </button>
            <button onClick={() => onOpen("browser")} className="rounded-xl bg-white/12 px-4 py-2 text-sm font-medium text-white">
              Open Browser
            </button>
          </div>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="Short Proof" eyebrow="Signals">
            {["GFG mentor", "GSSoC +40%", "ICPC regionalist", "open-source ready"].map((item) => (
              <div key={item} className="mb-2 flex items-center gap-2 text-sm text-white/90">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {item}
              </div>
            ))}
          </SectionCard>
          <SectionCard title="Open More" eyebrow="Launch">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["projects", FolderOpen, "Projects"],
                ["ai", Bot, "AI"],
                ["resume", FileText, "Resume"],
                ["contact", Mail, "Mail"],
              ].map(([id, Icon, label]) => (
                <button
                  key={id}
                  onClick={() => onOpen(id)}
                  className="rounded-2xl bg-white/10 p-3 text-left hover:bg-cyan-400/12"
                >
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <p className="mt-2 text-sm">{label}</p>
                </button>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

export const EngineerDesktop = ({ onOpen, uiPrefs }) => (
  <div className="absolute inset-0 overflow-hidden px-6 pb-24 pt-6">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.28),transparent_24%),radial-gradient(circle_at_78%_28%,rgba(168,85,247,0.22),transparent_24%),radial-gradient(circle_at_60%_82%,rgba(34,197,94,0.16),transparent_24%)]" />
    <div className="relative ml-32 hidden max-w-4xl grid-cols-[1.25fr_0.75fr] gap-4 xl:grid">
      <SectionCard title="Interactive Proof Lab" eyebrow="Engineering Cockpit">
        <div className="grid grid-cols-4 gap-3">
          {[
            ["Go", "backend"],
            ["Java/C++", "DSA"],
            ["CF Expert", "rank"],
            ["React", "ui systems"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl bg-white/8 p-4">
              <p className="text-2xl font-bold">{value}</p>
              <p className="mt-1 text-xs text-white/60">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-green-400/20 bg-black/35 p-4 font-mono text-sm text-green-300">
          <pre>{`$ portfolio inspect
mode: engineer
stack: React, Go, DSA, interactive product thinking
focus: proof over slogans`}</pre>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => onOpen("vscode")}
            className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white"
          >
            Open VS Code
          </button>
          <button
            onClick={() => onOpen("terminal")}
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950"
          >
            Open Terminal
          </button>
          <button
            onClick={() => onOpen("browser")}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white"
          >
            Open Browser
          </button>
        </div>
      </SectionCard>
      <div className="space-y-4">
        <SectionCard title="Runtime" eyebrow="Signals">
          {["build passing", "responsive shell", "browser paste fixed", "settings live"].map((item) => (
            <div key={item} className="mb-2 flex items-center gap-2 text-sm text-white/75">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {item}
            </div>
          ))}
        </SectionCard>
        <SectionCard title="Quick apps" eyebrow="Launch">
          <div className="grid grid-cols-2 gap-2">
            {[
              ["resume", FileText, "Resume"],
              ["weather", CloudSun, "Weather"],
              ["youtube", Youtube, "YouTube"],
              ["snake", Gamepad2, "Snake"],
            ].map(([id, Icon, label]) => (
              <button
                key={id}
                onClick={() => onOpen(id)}
                className="rounded-2xl bg-white/8 p-3 text-left"
              >
                <Icon className="h-5 w-5 text-cyan-300" />
                <p className="mt-2 text-sm">{label}</p>
              </button>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  </div>
);

export const ExploreDesktop = ({ onOpen, uiPrefs }) => (
  <div className="absolute inset-0 overflow-hidden px-6 pb-24 pt-6">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(251,191,36,0.2),transparent_22%),radial-gradient(circle_at_82%_28%,rgba(244,63,94,0.18),transparent_24%),radial-gradient(circle_at_62%_82%,rgba(59,130,246,0.18),transparent_26%)]" />
    <section className="absolute right-8 top-10 hidden w-[420px] rounded-[22px] border border-white/16 bg-slate-950/84 p-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.36)] backdrop-blur-[72px] xl:block">
      <p className="text-sm uppercase tracking-[0.28em] text-amber-200">Explore Mode</p>
      <h2 className="mt-2 text-2xl font-bold">Full OS Playground</h2>
      <p className="mt-2 text-sm leading-6 text-white/72">
        Browser, media, quick tools, working settings, and a couple of extra apps so the desktop feels like a real environment, not a single demo window.
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["browser", Globe, "Browser"],
          ["spotify", Sparkles, "Spotify"],
          ["youtube", Youtube, "YouTube"],
          ["weather", CloudSun, "Weather"],
          ["snake", Gamepad2, "Snake"],
          ["memory", Brain, "Memory"],
          ["reflex", Crosshair, "Reflex"],
          ["ai", Bot, "AI"],
        ].map(([id, Icon, label]) => (
          <button
            key={id}
            onClick={() => onOpen(id)}
            className="rounded-xl border border-white/10 bg-white/8 p-3 text-left hover:bg-white/12"
          >
            <Icon className="h-5 w-5 text-amber-200" />
            <p className="mt-2 text-sm">{label}</p>
          </button>
        ))}
      </div>
    </section>
  </div>
);

export const ModeDesktopLayer = ({ visitorMode, onOpen, theme, uiPrefs }) => {
  if (visitorMode === "recruiter") return <RecruiterDesktop onOpen={onOpen} theme={theme} />;
  if (visitorMode === "engineer") return <EngineerDesktop onOpen={onOpen} uiPrefs={uiPrefs} />;
  return <ExploreDesktop onOpen={onOpen} uiPrefs={uiPrefs} />;
};

export const DesktopIcon = ({ app, onOpen, compact = false }) => (
  <button
    onClick={() => onOpen(app.id)}
    title={`${app.name}${app.badge ? ` · ${app.badge}` : ""}`}
    className={`group relative flex flex-col items-center justify-center gap-2 rounded-2xl text-xs font-medium text-white transition-all hover:bg-white/10 ${
      compact ? "h-20 w-20" : "h-24 w-24"
    }`}
  >
    {app.badge ? (
      <span className="absolute right-2 top-1 rounded-full bg-cyan-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">
        {app.badge}
      </span>
    ) : null}
    <div className={compact ? "h-10 w-10" : "h-12 w-12"}>
      <ThemedIcon app={app} size={brandAppIds.has(app.id) ? (compact ? "w-8 h-8" : "w-10 h-10") : (compact ? "w-6 h-6" : "w-7 h-7")} />
    </div>
    <span className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.44)] text-center">{app.name}</span>
  </button>
);

export const NowPlayingWidget = ({ onOpen }) => (
  <button
    onClick={() => onOpen("spotify")}
    className="absolute bottom-24 right-5 z-20 flex w-64 items-center gap-3 rounded-[28px] border border-white/10 bg-slate-950/84 p-3 text-left text-white shadow-[0_18px_55px_rgba(0,0,0,0.3)] backdrop-blur-[72px]"
  >
    <div className="h-11 w-11 rounded-2xl bg-black p-2">
      <img src={spotifyIcon} alt="Spotify" className="h-full w-full object-contain" />
    </div>
    <div className="min-w-0">
      <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">Now Playing</p>
      <p className="truncate text-sm font-semibold">Focus playlist</p>
      <p className="truncate text-xs text-white/60">Open Spotify</p>
    </div>
  </button>
);

export const DesktopWindow = ({
  instance,
  appMap,
  theme,
  toggleTheme,
  visitorMode,
  onVisitorModeChange,
  uiPrefs,
  onUpdatePrefs,
  onPreviewSound,
  onFocus,
  onMinimize,
  onClose,
  onToggleMaximize,
  onLockNow,
  onRememberLayout,
  onOpenApp,
  onSnapPreview,
}) => {
  const app = appMap[instance.id];
  const defaultSizes = {
    browser: { width: 980, height: 700 },
    about: { width: 980, height: 720 },
    settings: { width: 980, height: 720 },
    vscode: { width: 960, height: 680 },
    terminal: { width: 780, height: 540 },
    youtube: { width: 920, height: 640 },
    spotify: { width: 430, height: 610 },
    snake: { width: 560, height: 640 },
    calculator: { width: 360, height: 560 },
    weather: { width: 780, height: 560 },
    notes: { width: 520, height: 560 },
    calendar: { width: 560, height: 620 },
    checklist: { width: 680, height: 560 },
    commands: { width: 520, height: 560 },
    notifications: { width: 520, height: 560 },
    default: { width: 840, height: 620 },
  };
  const baseSize = defaultSizes[instance.id] || defaultSizes.default;
  const getSafeLayout = useCallback(
    (layout = {}) => {
      const gutter = 16;
      const taskbarSpace = 96;
      const maxWidth = Math.max(320, window.innerWidth - gutter * 2);
      const maxHeight = Math.max(300, window.innerHeight - taskbarSpace - gutter);
      const minWidth = Math.min(360, maxWidth);
      const minHeight = Math.min(300, maxHeight);
      const width = Math.min(
        Math.max(layout.size?.width ?? baseSize.width, minWidth),
        maxWidth
      );
      const height = Math.min(
        Math.max(layout.size?.height ?? baseSize.height, minHeight),
        maxHeight
      );
      const centeredX = window.innerWidth / 2 - width / 2;
      const centeredY = window.innerHeight / 2 - height / 2 - 10;
      const maxX = Math.max(gutter, window.innerWidth - width - gutter);
      const maxY = Math.max(gutter, window.innerHeight - height - taskbarSpace);
      const x = Math.min(
        Math.max(gutter, layout.position?.x ?? centeredX),
        maxX
      );
      const y = Math.min(
        Math.max(gutter, layout.position?.y ?? centeredY),
        maxY
      );

      return { position: { x, y }, size: { width, height } };
    },
    [baseSize.height, baseSize.width]
  );
  const initialLayout = getSafeLayout(instance.layout);
  const windowRef = useRef(null);
  const dragRef = useRef(null);
  const [position, setPosition] = useState(initialLayout.position);
  const [size, setSize] = useState(initialLayout.size);
  const layoutRef = useRef({ position, size });
  useEffect(() => {
    layoutRef.current = { position, size };
  }, [position, size]);

  useEffect(() => {
    const onResize = () => {
      const safeLayout = getSafeLayout(layoutRef.current);
      setPosition(safeLayout.position);
      setSize(safeLayout.size);
      layoutRef.current = safeLayout;
      onRememberLayout(instance.id, safeLayout);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [getSafeLayout, instance.id, onRememberLayout]);

  useLayoutEffect(() => {
    if (!uiPrefs.motionEnabled || instance.isMinimized) return;
    animateWithGsap(
      windowRef.current,
      { opacity: 0, y: 26, scale: 0.96, transformOrigin: "center bottom" },
      { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" }
    );
  }, [instance.id, instance.isMinimized, uiPrefs.motionEnabled]);

  useEffect(() => {
    const handle = dragRef.current;
    if (!handle || instance.isMaximized) return undefined;
    const onMouseDown = (event) => {
      if (event.target.closest("button")) return;
      onFocus(instance.id);
      const startX = event.clientX;
      const startY = event.clientY;
      const startPosition = { ...layoutRef.current.position };
      const startSize = { ...layoutRef.current.size };
      const onMove = (moveEvent) => {
        const safeLayout = getSafeLayout({
          position: {
            x: startPosition.x + moveEvent.clientX - startX,
            y: startPosition.y + moveEvent.clientY - startY,
          },
          size: startSize,
        });
        setPosition(safeLayout.position);
        layoutRef.current = safeLayout;
        const nextPosition = safeLayout.position;
        if (nextPosition.x < 28) {
          onSnapPreview({ left: 12, top: 12, width: Math.floor(window.innerWidth / 2) - 24, height: window.innerHeight - 110 });
        } else if (nextPosition.x + startSize.width > window.innerWidth - 28) {
          onSnapPreview({ left: Math.floor(window.innerWidth / 2) + 12, top: 12, width: Math.floor(window.innerWidth / 2) - 36, height: window.innerHeight - 110 });
        } else if (nextPosition.y < 24) {
          onSnapPreview({ left: 24, top: 12, width: window.innerWidth - 48, height: window.innerHeight - 110 });
        } else {
          onSnapPreview(null);
        }
      };
      const onUp = () => {
        const current = layoutRef.current;
        let snapped = current;
        if (current.position.x < 28) {
          snapped = {
            position: { x: 12, y: 12 },
            size: { width: Math.floor(window.innerWidth / 2) - 24, height: window.innerHeight - 110 },
          };
        } else if (current.position.x + current.size.width > window.innerWidth - 28) {
          snapped = {
            position: { x: Math.floor(window.innerWidth / 2) + 12, y: 12 },
            size: { width: Math.floor(window.innerWidth / 2) - 36, height: window.innerHeight - 110 },
          };
        } else if (current.position.y < 24) {
          snapped = {
            position: { x: 24, y: 12 },
            size: { width: window.innerWidth - 48, height: window.innerHeight - 110 },
          };
        }
        setPosition(snapped.position);
        setSize(snapped.size);
        onSnapPreview(null);
        layoutRef.current = snapped;
        onRememberLayout(instance.id, layoutRef.current);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    };
    handle.addEventListener("mousedown", onMouseDown);
    return () => handle.removeEventListener("mousedown", onMouseDown);
  }, [getSafeLayout, instance.id, instance.isMaximized, onFocus, onRememberLayout, onSnapPreview]);

  const startResize = (event, direction) => {
    event.stopPropagation();
    onFocus(instance.id);
    const startX = event.clientX;
    const startY = event.clientY;
    const startPosition = { ...position };
    const startSize = { ...size };
    const onMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      const nextPosition = { ...startPosition };
      const nextSize = { ...startSize };
      if (direction.includes("e")) nextSize.width = startSize.width + deltaX;
      if (direction.includes("s")) nextSize.height = startSize.height + deltaY;
      if (direction.includes("w")) {
        const width = startSize.width - deltaX;
        nextPosition.x = startPosition.x + startSize.width - width;
        nextSize.width = width;
      }
      if (direction.includes("n")) {
        const height = startSize.height - deltaY;
        nextPosition.y = startPosition.y + startSize.height - height;
        nextSize.height = height;
      }
      const safeLayout = getSafeLayout({ position: nextPosition, size: nextSize });
      setPosition(safeLayout.position);
      setSize(safeLayout.size);
      layoutRef.current = safeLayout;
    };
    const onUp = () => {
      onRememberLayout(instance.id, layoutRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  if (!app) return null;
  const Component = app.component;
  const frameStyle = instance.isMaximized
    ? {
        top: 0,
        left: 0,
        width: "100%",
        height: "calc(100% - 4.5rem)",
      }
    : {
        top: position.y,
        left: position.x,
        width: size.width,
        height: size.height,
      };

  return (
    <div
      ref={windowRef}
      className={`absolute flex flex-col overflow-hidden border bg-white shadow-[0_28px_90px_rgba(0,0,0,0.38)] dark:bg-[#020617] ${
        instance.isMaximized ? "rounded-none" : "rounded-[40px]"
      } ${theme === "dark" ? "border-white/10" : "border-slate-200/90"}`}
      style={{ ...frameStyle, zIndex: instance.zIndex, display: instance.isMinimized ? "none" : "flex" }}
      onMouseDown={() => onFocus(instance.id)}
    >
      <div
        ref={dragRef}
        className={`flex h-11 items-center justify-between border-b px-3 ${
          instance.isMaximized ? "" : "cursor-move"
        } ${theme === "dark" ? "border-white/10 bg-[#020617] text-white" : "border-slate-200 bg-white text-slate-900"}`}
      >
        <div className="flex items-center gap-2">
          <div className="h-6 w-6">
            <ThemedIcon app={app} size={brandAppIds.has(app.id) ? "w-5 h-5" : "w-4 h-4"} />
          </div>
          <span className="text-sm font-semibold">{app.name}</span>
        </div>
        <div className="flex items-center gap-2">
          {app.id !== "ai" ? (
            <button
              onClick={(event) => {
                event.stopPropagation();
                onOpenApp?.("ai");
              }}
              title="Ask AI about this app"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400 text-slate-950"
            >
              <Bot className="h-3 w-3" />
            </button>
          ) : null}
          <button
            onClick={(event) => {
              event.stopPropagation();
              onMinimize(instance.id);
            }}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-black"
          >
            <Minimize2 className="h-3 w-3" />
          </button>
          <button
            onClick={(event) => {
              event.stopPropagation();
              onToggleMaximize(instance.id);
            }}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-black"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
          <button
            onClick={(event) => {
              event.stopPropagation();
              onClose(instance.id);
            }}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-black"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <Component
          theme={theme}
          toggleTheme={toggleTheme}
          visitorMode={visitorMode}
          onVisitorModeChange={onVisitorModeChange}
          uiPrefs={uiPrefs}
          onUpdatePrefs={onUpdatePrefs}
          onLockNow={onLockNow}
          onPreviewSound={onPreviewSound}
          onOpenApp={onOpenApp}
        />
      </div>
      {!instance.isMaximized
        ? [
            ["n", "left-4 right-4 top-0 h-1 cursor-ns-resize"],
            ["s", "bottom-0 left-4 right-4 h-1 cursor-ns-resize"],
            ["e", "right-0 top-4 bottom-4 w-1 cursor-ew-resize"],
            ["w", "left-0 top-4 bottom-4 w-1 cursor-ew-resize"],
            ["ne", "right-0 top-0 h-4 w-4 cursor-nesw-resize"],
            ["nw", "left-0 top-0 h-4 w-4 cursor-nwse-resize"],
            ["se", "bottom-0 right-0 h-4 w-4 cursor-nwse-resize"],
            ["sw", "bottom-0 left-0 h-4 w-4 cursor-nesw-resize"],
          ].map(([direction, className]) => (
            <button
              key={direction}
              type="button"
              aria-label={`Resize ${app.name}`}
              onMouseDown={(event) => startResize(event, direction)}
              className={`absolute ${className}`}
            />
          ))
        : null}
    </div>
  );
};

export const ControlCenter = ({
  open,
  uiPrefs,
  visitorMode,
  onUpdatePrefs,
  onPreviewSound,
  onVisitorModeChange,
  onLockNow,
  onToggleTheme,
  onPowerOff,
  onLock,
}) => {
  const panelRef = useRef(null);

  useLayoutEffect(() => {
    if (!open || !uiPrefs.motionEnabled) return;
    animateWithGsap(
      panelRef.current,
      { opacity: 0, y: 18, scale: 0.98, transformOrigin: "bottom right" },
      { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out" }
    );
  }, [open, uiPrefs.motionEnabled]);

  if (!open) return null;
  return (
    <div
      ref={panelRef}
      onMouseDown={(event) => event.stopPropagation()}
      className={`absolute bottom-20 right-4 z-50 max-h-[calc(100vh-6rem)] w-[300px] overflow-y-auto rounded-[22px] border border-white/10 p-3 text-white shadow-[0_30px_90px_rgba(0,0,0,0.45)] ${
        uiPrefs.surfaceMode === "blur"
          ? "bg-slate-950/90 backdrop-blur-[180px]"
          : "bg-slate-950"
      }`}
    >
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onUpdatePrefs({ wifiEnabled: !uiPrefs.wifiEnabled })}
          className={`rounded-xl p-3 text-left ${uiPrefs.wifiEnabled ? "bg-cyan-500 text-white" : "bg-white/8"}`}
        >
          {uiPrefs.wifiEnabled ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
          <p className="mt-2 font-semibold">Wi-Fi</p>
          <p className="mt-1 text-xs opacity-80">{uiPrefs.wifiEnabled ? "Connected" : "Offline"}</p>
        </button>
        <button
          onClick={() => onUpdatePrefs({ soundEnabled: !uiPrefs.soundEnabled })}
          className={`rounded-xl p-3 text-left ${uiPrefs.soundEnabled ? "bg-emerald-500 text-slate-950" : "bg-white/8"}`}
        >
          {uiPrefs.soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          <p className="mt-2 font-semibold">Sound</p>
          <p className="mt-1 text-xs opacity-80">{uiPrefs.soundEnabled ? "Enabled" : "Muted"}</p>
        </button>
      </div>
      <div className="mt-3 rounded-xl bg-white/8 p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">Brightness</p>
          <span className="text-sm text-white/70">{uiPrefs.brightness}%</span>
        </div>
        <input
          type="range"
          min="45"
          max="100"
          value={uiPrefs.brightness}
          onChange={(event) => onUpdatePrefs({ brightness: Number(event.target.value) })}
          className="mt-3 w-full accent-cyan-400"
        />
      </div>
      <div className="mt-2 rounded-xl bg-white/8 p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">Volume</p>
          <button
            onClick={onPreviewSound}
            className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs text-cyan-100"
          >
            Test
          </button>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={uiPrefs.volume}
          onChange={(event) => onUpdatePrefs({ volume: Number(event.target.value) })}
          className="mt-3 w-full accent-cyan-400"
        />
      </div>
      <div className="mt-2 rounded-xl bg-white/8 p-3">
        <p className="text-sm font-semibold">Switch viewer</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {Object.entries(desktopPresets).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => onVisitorModeChange(key)}
              className={`rounded-xl px-3 py-2 text-xs transition-colors ${
                key === visitorMode
                  ? "bg-cyan-400 text-slate-950"
                  : "bg-white/8 hover:bg-white/12"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={onToggleTheme}
        className="mt-2 flex w-full items-center justify-between rounded-xl bg-white/8 px-3 py-2.5 text-sm"
      >
        <span>Theme</span>
        <span className="text-white/70">{uiPrefs.themeMode === "dark" ? "Dark" : "Light"}</span>
      </button>
      <button
        onClick={onLock}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400/18 px-3 py-2.5 text-sm text-cyan-100"
      >
        <Shield className="h-4 w-4" />
        Lock screen
      </button>
      <button
        onClick={onPowerOff}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/18 px-3 py-2.5 text-sm text-rose-100"
      >
        <Power className="h-4 w-4" />
        Power off
      </button>
      <button
        onClick={onLockNow}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white/8 px-3 py-2.5 text-sm"
      >
        <Users className="h-4 w-4" />
        Switch user
      </button>
    </div>
  );
};

export const LauncherMenu = ({ open, apps, onOpenApp, uiPrefs }) => {
  const menuRef = useRef(null);
  const [query, setQuery] = useState("");

  useLayoutEffect(() => {
    if (!open || !uiPrefs.motionEnabled) return;
    animateWithGsap(
      menuRef.current,
      { opacity: 0, y: 26, scale: 0.98, transformOrigin: "bottom center" },
      { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: "power3.out" }
    );
  }, [open, uiPrefs.motionEnabled]);

  if (!open) return null;
  const shortcutMap = {
    cv: "resume",
    resume: "resume",
    github: "projects",
    project: "projects",
    projects: "projects",
    mail: "contact",
    email: "contact",
    weather: "weather",
    code: "vscode",
    notes: "notes",
  };
  const shortcutId = shortcutMap[query.trim().toLowerCase()];
  const filteredApps = apps
    .filter((app) => app.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div
      ref={menuRef}
      onMouseDown={(event) => event.stopPropagation()}
      className={`absolute bottom-20 left-6 z-50 flex max-h-[calc(100vh-7rem)] w-[460px] flex-col rounded-[32px] border border-white/10 p-5 text-white shadow-[0_34px_100px_rgba(0,0,0,0.48)] ${
        uiPrefs.surfaceMode === "blur"
          ? "bg-slate-950/90 backdrop-blur-[180px]"
          : "bg-slate-950"
      }`}
    >
      <div className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3">
        <Search className="h-4 w-4 text-white/60" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search apps"
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
        />
      </div>
      {shortcutId ? (
        <button
          onClick={() => onOpenApp(shortcutId)}
          className="mt-3 w-full rounded-2xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-left text-sm text-cyan-100"
        >
          Shortcut: open {apps.find((app) => app.id === shortcutId)?.name}
        </button>
      ) : null}
      <div className="mt-5 grid min-h-0 grid-cols-4 gap-3 overflow-y-auto pr-1">
        {filteredApps.map((app) => (
          <button
            key={app.id}
            onClick={() => onOpenApp(app.id)}
            className="rounded-2xl p-3 text-center transition-colors hover:bg-white/10"
          >
            <div className="mx-auto h-12 w-12">
              <ThemedIcon app={app} size={brandAppIds.has(app.id) ? "w-9 h-9" : "w-6 h-6"} />
            </div>
            <p className="mt-2 text-xs text-white/85">{app.name}</p>
          </button>
        ))}
      </div>
      {!filteredApps.length ? (
        <p className="mt-4 text-sm text-white/60">No apps match that search.</p>
      ) : null}
    </div>
  );
};

export const DesktopTaskbar = ({
  openWindows,
  appList,
  pinnedIds,
  onOpenApp,
  onToggleLauncher,
  launcherOpen,
  onToggleControls,
  controlsOpen,
  uiPrefs,
}) => {
  const [time, setTime] = useState(new Date());
  const [orderedIds, setOrderedIds] = useState(pinnedIds);
  const dragId = useRef(null);
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => setOrderedIds(pinnedIds), [pinnedIds]);

  const pinnedApps = orderedIds
    .map((id) => appList.find((app) => app.id === id))
    .filter(Boolean);

  return (
    <div
      onMouseDown={(event) => event.stopPropagation()}
      className="absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-[24px] border border-white/10 bg-slate-950/82 px-3 py-2 text-white shadow-[0_24px_70px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
    >
      <button
        onClick={onToggleLauncher}
        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all ${
          launcherOpen ? "bg-white/18" : "hover:bg-white/10"
        }`}
      >
        <div className="grid grid-cols-2 gap-1">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className="h-1.5 w-1.5 rounded-[4px] bg-cyan-200" />
          ))}
        </div>
      </button>
      <div className="flex items-end gap-2">
        {pinnedApps.map((app) => {
          const isOpen = openWindows.some((item) => item.id === app.id && !item.isMinimized);
          return (
            <button
              key={app.id}
              draggable
              onDragStart={() => {
                dragId.current = app.id;
              }}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                const from = dragId.current;
                if (!from || from === app.id) return;
                setOrderedIds((current) => {
                  const next = current.filter((id) => id !== from);
                  next.splice(next.indexOf(app.id), 0, from);
                  return next;
                });
              }}
              onClick={() => onOpenApp(app.id)}
              title={app.name}
              className={`group relative flex items-end justify-center rounded-2xl p-1.5 transition-all ${
                uiPrefs.dockMagnify ? "hover:-translate-y-2 hover:scale-[1.18]" : "hover:bg-white/10"
              }`}
            >
              <span className="pointer-events-none absolute -top-8 scale-95 rounded-lg bg-slate-950 px-2 py-1 text-[11px] text-white opacity-0 shadow-lg transition group-hover:scale-100 group-hover:opacity-100">
                {app.name}
              </span>
              <div className={`${uiPrefs.dockMagnify ? "h-11 w-11" : "h-10 w-10"} transition-all`}>
                <ThemedIcon app={app} size={brandAppIds.has(app.id) ? "w-8 h-8" : "w-5 h-5"} />
              </div>
              {isOpen ? (
                <span className="absolute -bottom-0.5 h-1.5 w-1.5 rounded-full bg-cyan-400" />
              ) : null}
            </button>
          );
        })}
      </div>
      <button
        onClick={onToggleControls}
        className={`flex items-center gap-3 rounded-[18px] px-3 py-2 transition-colors ${
          controlsOpen ? "bg-white/14" : "bg-black/20 hover:bg-white/10"
        }`}
      >
        {uiPrefs.wifiEnabled ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4 text-rose-300" />}
        {uiPrefs.soundEnabled && uiPrefs.volume > 0 ? (
          uiPrefs.volume < 45 ? <Volume1 className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
        <Battery className="h-4 w-4" />
        <span className="text-sm font-medium">
          {time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: !uiPrefs.use24HourClock,
          })}
        </span>
      </button>
    </div>
  );
};

export const VisitorModeScreen = ({ onSelect, theme }) => (
  <div className="absolute inset-0 z-40 flex items-start justify-center overflow-y-auto p-4 text-white sm:items-center sm:p-5">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: `url(${
          theme === "light"
            ? "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400"
            : "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400"
        })`,
      }}
    />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_82%_26%,rgba(16,185,129,0.18),transparent_24%),rgba(0,0,0,0.68)]" />
    <div className="relative w-full max-w-6xl py-4">
      <div className="mb-4 flex items-center justify-between rounded-[30px] border border-white/10 bg-slate-950/76 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.4)] backdrop-blur-[90px] sm:mb-6 sm:rounded-[34px]">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
            <Monitor className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Portfolio OS Login</p>
            <p className="font-semibold">{personalInfo.name}</p>
          </div>
        </div>
        <div className="hidden rounded-full bg-white/8 px-4 py-2 text-sm text-white/70 md:block">
          Pick a workspace
        </div>
      </div>
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-3">
        {Object.entries(desktopPresets).map(([key, preset]) => (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className="group min-h-[190px] rounded-[30px] border border-white/10 bg-slate-950/76 p-4 text-left shadow-[0_24px_80px_rgba(0,0,0,0.36)] backdrop-blur-[90px] transition-transform hover:-translate-y-1 sm:min-h-[300px] sm:rounded-[36px] sm:p-5"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">{preset.label}</p>
                  <div className="rounded-2xl bg-white/10 p-3 text-cyan-200">
                    {key === "recruiter" ? <Users className="h-6 w-6" /> : key === "engineer" ? <Code2 className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
                  </div>
                </div>
                <h2 className="mt-4 text-2xl font-semibold sm:mt-5 sm:text-3xl">{preset.title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/75 sm:mt-3 sm:leading-7">{preset.subtitle}</p>
              </div>
              <div className="mt-8 rounded-[22px] border border-white/10 bg-white/8 p-3 text-sm text-white/75 group-hover:bg-cyan-400 group-hover:text-slate-950">
                Enter workspace
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  </div>
);


export const DesktopUI = ({
  appList,
  appMap,
  theme,
  toggleTheme,
  visitorMode,
  onVisitorModeChange,
  uiPrefs,
  onUpdatePrefs,
  onPreviewSound,
  onLockNow,
  onPowerOff,
}) => {
  const [windows, setWindows] = useState([]);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const [locked, setLocked] = useState(false);
  const [snapPreview, setSnapPreview] = useState(null);
  const [showHint, setShowHint] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-os-hint-seen") !== "true";
    } catch {
      return true;
    }
  });
  const [windowLayouts, setWindowLayouts] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem("portfolio-os-window-layouts") || "{}");
    } catch {
      return {};
    }
  });
  const closeTimeouts = useRef({});
  const preset = desktopPresets[visitorMode] || desktopPresets.explore;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey && event.code === "Space") {
        event.preventDefault();
        setLauncherOpen((current) => !current);
        setControlsOpen(false);
      }
      if (event.key === "Escape") {
        setLauncherOpen(false);
        setControlsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const bringToFront = useCallback((id) => {
    setWindows((current) => {
      const topZ = Math.max(20, ...current.map((item) => item.zIndex || 0)) + 1;
      return current.map((item) =>
        item.id === id ? { ...item, zIndex: topZ, isMinimized: false } : item
      );
    });
  }, []);

  const openApp = useCallback(
    (id) => {
      setLauncherOpen(false);
      setControlsOpen(false);
      setWindows((current) => {
        const existing = current.find((item) => item.id === id);
        const topZ = Math.max(20, ...current.map((item) => item.zIndex || 0)) + 1;
        if (existing) {
          return current.map((item) =>
            item.id === id ? { ...item, zIndex: topZ, isMinimized: false } : item
          );
        }
        return [
          ...current,
          {
            id,
            zIndex: topZ,
            isMinimized: false,
            isMaximized: false,
            isClosing: false,
            layout: windowLayouts[id],
          },
        ];
      });
      if (uiPrefs.soundEnabled) {
        onPreviewSound();
      }
    },
    [onPreviewSound, uiPrefs.soundEnabled, windowLayouts]
  );

  const rememberWindowLayout = useCallback((id, layout) => {
    setWindowLayouts((current) => {
      const next = { ...current, [id]: layout };
      try {
        window.localStorage.setItem("portfolio-os-window-layouts", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const closeApp = useCallback(
    (id) => {
      setWindows((current) =>
        current.map((item) => (item.id === id ? { ...item, isClosing: true } : item))
      );
      const node = document.querySelector(`[data-window-id="${id}"]`);
      if (node && uiPrefs.motionEnabled) {
        animateWithGsap(
          node,
          { opacity: 1, y: 0, scale: 1 },
          { opacity: 0, y: 28, scale: 0.96, duration: 0.25, ease: "power2.in" }
        );
      }
      window.clearTimeout(closeTimeouts.current[id]);
      closeTimeouts.current[id] = window.setTimeout(() => {
        setWindows((current) => current.filter((item) => item.id !== id));
      }, uiPrefs.motionEnabled ? 220 : 0);
    },
    [uiPrefs.motionEnabled]
  );

  const minimizeApp = (id) => {
    setWindows((current) =>
      current.map((item) => (item.id === id ? { ...item, isMinimized: true } : item))
    );
  };

  const toggleMaximize = (id) => {
    setWindows((current) =>
      current.map((item) =>
        item.id === id ? { ...item, isMaximized: !item.isMaximized } : item
      )
    );
  };

  const desktopApps = appList.filter((app) => !["launcher"].includes(app.id));
  const leftRailApps =
    visitorMode === "recruiter"
      ? desktopApps.filter((app) => ["resume", "contact", "checklist", "about", "projects", "commands"].includes(app.id))
      : visitorMode === "engineer"
      ? desktopApps.filter((app) => ["vscode", "terminal", "browser", "projects", "resume", "settings"].includes(app.id))
      : desktopApps.filter((app) => ["about", "projects", "browser", "spotify", "weather", "notes", "calendar", "commands", "notifications", "snake", "memory", "reflex", "trash", "settings"].includes(app.id));

  return (
    <div
      className="relative h-full w-full"
      onContextMenu={(event) => {
        event.preventDefault();
        const menuWidth = 224;
        const menuHeight = 238;
        setContextMenu({
          x: Math.max(8, Math.min(event.clientX, window.innerWidth - menuWidth - 8)),
          y: Math.max(8, Math.min(event.clientY, window.innerHeight - menuHeight - 8)),
        });
      }}
      onMouseDown={() => {
        setLauncherOpen(false);
        setControlsOpen(false);
        setContextMenu(null);
      }}
    >
      <ModeDesktopLayer
        visitorMode={visitorMode}
        onOpen={openApp}
        theme={theme}
        uiPrefs={uiPrefs}
      />
      {snapPreview ? (
        <div
          className="pointer-events-none fixed z-[35] rounded-[38px] border border-cyan-200/80 bg-cyan-300/18 shadow-[0_0_55px_rgba(34,211,238,0.35)]"
          style={snapPreview}
        />
      ) : null}
      {visitorMode === "explore" && uiPrefs.floatingChips ? (
        <>
          <NowPlayingWidget onOpen={openApp} />
        </>
      ) : null}
      {showHint ? (
        <OnboardingHint
          onDismiss={() => {
            setShowHint(false);
            try {
              window.localStorage.setItem("portfolio-os-hint-seen", "true");
            } catch {}
          }}
        />
      ) : null}
      <DesktopContextMenu
        point={contextMenu}
        onOpen={openApp}
        onSwitchMode={onVisitorModeChange}
        onLock={() => setLocked(true)}
        onClose={() => setContextMenu(null)}
      />
      {locked ? (
        <LockOverlay
          onUnlock={() => setLocked(false)}
          onSwitchUser={() => {
            setLocked(false);
            onLockNow();
          }}
        />
      ) : null}

      <div
        className={`absolute top-5 z-20 flex h-[calc(100%-7rem)] flex-col content-start px-2 ${
          visitorMode === "recruiter"
            ? "left-4 flex-nowrap gap-y-1"
            : visitorMode === "engineer"
            ? "right-4 flex-wrap items-end gap-y-1"
            : "left-4 flex-wrap gap-y-1"
        }`}
      >
        {leftRailApps.map((app) => (
          <DesktopIcon key={app.id} app={app} onOpen={openApp} compact={visitorMode === "recruiter"} />
        ))}
      </div>

      {windows.map((instance) => (
        <div
          key={instance.id}
          data-window-id={instance.id}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <DesktopWindow
            instance={instance}
            appMap={appMap}
            theme={theme}
            toggleTheme={toggleTheme}
            visitorMode={visitorMode}
            onVisitorModeChange={onVisitorModeChange}
            uiPrefs={uiPrefs}
            onUpdatePrefs={onUpdatePrefs}
            onPreviewSound={onPreviewSound}
            onFocus={bringToFront}
            onMinimize={minimizeApp}
            onClose={closeApp}
            onToggleMaximize={toggleMaximize}
            onLockNow={onLockNow}
            onRememberLayout={rememberWindowLayout}
            onOpenApp={openApp}
            onSnapPreview={setSnapPreview}
          />
        </div>
      ))}

      <LauncherMenu
        open={launcherOpen}
        apps={desktopApps}
        onOpenApp={openApp}
        uiPrefs={uiPrefs}
      />
      <ControlCenter
        open={controlsOpen}
        uiPrefs={uiPrefs}
        visitorMode={visitorMode}
        onUpdatePrefs={onUpdatePrefs}
        onPreviewSound={onPreviewSound}
        onVisitorModeChange={onVisitorModeChange}
        onLockNow={onLockNow}
        onToggleTheme={toggleTheme}
        onPowerOff={onPowerOff}
        onLock={() => setLocked(true)}
      />
      <DesktopTaskbar
        openWindows={windows}
        appList={appList}
        pinnedIds={preset.pinned}
        onOpenApp={openApp}
        onToggleLauncher={() => {
          setLauncherOpen((current) => !current);
          setControlsOpen(false);
        }}
        launcherOpen={launcherOpen}
        onToggleControls={() => {
          setControlsOpen((current) => !current);
          setLauncherOpen(false);
        }}
        controlsOpen={controlsOpen}
        uiPrefs={uiPrefs}
        onPreviewSound={onPreviewSound}
        onUpdatePrefs={onUpdatePrefs}
      />
    </div>
  );
};
