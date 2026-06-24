import React, { useEffect, useState } from "react";
import { ArrowLeft, Battery, Code2, Home, LayoutGrid, Search, Settings, Sparkles, Users, Wifi } from "lucide-react";
import { ThemedIcon, brandAppIds } from "../components/primitives";

export const MobileAppView = ({ app, onClose, sharedProps }) => {
  const Component = app.component;
  return (
    <div className="absolute inset-0 z-30 flex flex-col bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 px-3 dark:border-white/10 dark:bg-slate-950">
        <button onClick={onClose} className="rounded-full bg-slate-100 p-2 dark:bg-white/10">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-6 w-6">
            <ThemedIcon app={app} size="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold">{app.name}</span>
        </div>
        <span className="w-5" />
      </div>
      <div className="flex-1 overflow-hidden">
        <Component {...sharedProps} onOpenApp={sharedProps.onOpenApp} />
      </div>
    </div>
  );
};

export const MobileUI = ({ appList, sharedProps }) => {
  const [activeAppId, setActiveAppId] = useState(null);
  const [page, setPage] = useState("home");
  const activeApp = appList.find((app) => app.id === activeAppId);
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mode = sharedProps.visitorMode || "explore";
  const modes = [
    ["recruiter", "Hiring", Users],
    ["engineer", "Dev", Code2],
    ["explore", "Explore", Sparkles],
  ];
  const modeAppIds = {
    recruiter: ["resume", "contact", "checklist", "projects", "ai"],
    engineer: ["vscode", "terminal", "projects", "browser", "weather", "commands"],
    explore: ["browser", "spotify", "youtube", "weather", "notes", "calendar", "snake", "memory", "reflex", "settings"],
  };
  const modeCopy = {
    recruiter: {
      eyebrow: "Hiring Desk",
      title: "Recruiter Home",
      body: "Resume, proof, projects, and contact stay one thumb away.",
      actions: [["Resume", "resume"], ["Checklist", "checklist"], ["Contact", "contact"]],
    },
    engineer: {
      eyebrow: "Dev Bench",
      title: "Developer Home",
      body: "Open VS Code, terminal, projects, and browser without desktop clutter.",
      actions: [["VS Code", "vscode"], ["Terminal", "terminal"], ["Projects", "projects"]],
    },
    explore: {
      eyebrow: "Explore Mode",
      title: "App Drawer Ready",
      body: "Media, weather, notes, calendar, games, settings, and the full app drawer.",
      actions: [["Chrome", "browser"], ["Spotify", "spotify"], ["Weather", "weather"]],
    },
  };
  const visibleApps = appList.filter((app) => modeAppIds[mode].includes(app.id));
  const mobileSharedProps = { ...sharedProps, onOpenApp: setActiveAppId };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#08111f]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(56,189,248,0.28),transparent_26%),radial-gradient(circle_at_86%_18%,rgba(244,114,182,0.18),transparent_24%),linear-gradient(155deg,#101827,#172033_45%,#07111d)]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/28 to-transparent" />
      <div className="relative z-10 flex h-full flex-col px-4 pb-4 pt-2 text-white">
        <div className="flex h-9 items-center justify-between px-1 text-sm font-semibold">
          <span>{time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            <Battery className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-[26px] bg-white/92 px-4 py-3 text-slate-800 shadow-[0_16px_50px_rgba(0,0,0,0.24)]">
          <Search className="h-4 w-4 text-slate-500" />
          <button onClick={() => setPage("apps")} className="min-w-0 flex-1 text-left text-sm text-slate-600">
            Search portfolio apps
          </button>
          <span className="rounded-full bg-slate-900 px-2 py-1 text-[10px] font-bold text-white">G</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 rounded-[24px] bg-black/18 p-1 backdrop-blur-[36px]">
          {modes.map(([key, label, Icon]) => (
            <button
              key={key}
              onClick={() => {
                sharedProps.onVisitorModeChange(key);
                setPage("home");
              }}
              className={`flex min-w-0 items-center justify-center gap-1 rounded-[20px] px-2 py-2 text-xs font-semibold ${
                mode === key ? "bg-white text-slate-950 shadow-sm" : "text-white/70"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto pb-28 pt-4">
          {page === "home" ? (
            <div className="space-y-4">
              <section className="rounded-[32px] bg-white/14 p-5 shadow-[0_22px_70px_rgba(0,0,0,0.32)] backdrop-blur-[46px]">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">{modeCopy[mode].eyebrow}</p>
                <h1 className="mt-3 text-3xl font-bold">{modeCopy[mode].title}</h1>
                <p className="mt-3 text-sm leading-6 text-white/72">{modeCopy[mode].body}</p>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {modeCopy[mode].actions.map(([label, id]) => (
                    <button
                      key={id}
                      onClick={() => setActiveAppId(id)}
                      className="rounded-[18px] bg-white/14 px-3 py-3 text-xs font-semibold"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </section>
              <section className="rounded-[30px] bg-black/18 p-4 backdrop-blur-[42px]">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Pinned apps</p>
                  <button onClick={() => setPage("apps")} className="text-xs text-cyan-200">View all</button>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {visibleApps.slice(0, 8).map((app) => (
                    <button key={app.id} onClick={() => setActiveAppId(app.id)} className="flex flex-col items-center gap-2 text-xs">
                      <div className="h-14 w-14 rounded-[18px] bg-white/10 p-2 shadow-[0_10px_28px_rgba(0,0,0,0.28)]">
                        <ThemedIcon app={app} size={brandAppIds.has(app.id) ? "w-8 h-8" : "w-6 h-6"} />
                      </div>
                      <span className="max-w-16 truncate text-center">{app.name}</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          ) : null}

          {page === "apps" ? (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Apps</h2>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{visibleApps.length} apps</span>
              </div>
              <div className="grid grid-cols-4 gap-x-3 gap-y-6 rounded-[32px] bg-black/16 p-4 backdrop-blur-[34px]">
                {visibleApps.map((app) => (
                  <button key={app.id} onClick={() => setActiveAppId(app.id)} className="flex flex-col items-center gap-2 text-xs">
                    <div className="h-16 w-16 rounded-[20px] bg-white/10 p-2 shadow-lg">
                      <ThemedIcon app={app} size={brandAppIds.has(app.id) ? "w-9 h-9" : "w-7 h-7"} />
                    </div>
                    <span className="max-w-20 truncate text-center">{app.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {page === "tools" ? (
            <div className="space-y-3">
              {[
                ["Theme", sharedProps.uiPrefs.themeMode, sharedProps.toggleTheme],
                ["Settings", "Open controls", () => setActiveAppId("settings")],
                ["Switch user", "Mode picker", sharedProps.onLockNow],
              ].map(([label, value, action]) => (
                <button key={label} onClick={action} className="flex w-full items-center justify-between rounded-[26px] bg-white/12 px-4 py-4 text-left backdrop-blur-[34px]">
                  <span className="font-semibold">{label}</span>
                  <span className="text-sm text-white/60">{value}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="absolute bottom-20 left-6 right-6 grid grid-cols-4 gap-3 rounded-[30px] bg-white/12 p-3 shadow-[0_18px_60px_rgba(0,0,0,0.36)] backdrop-blur-[54px]">
          {visibleApps.slice(0, 4).map((app) => (
            <button key={app.id} onClick={() => setActiveAppId(app.id)} className="flex flex-col items-center gap-1 text-[11px]">
              <div className="h-12 w-12 rounded-[18px] bg-black/18 p-2">
                <ThemedIcon app={app} size={brandAppIds.has(app.id) ? "w-7 h-7" : "w-5 h-5"} />
              </div>
              <span className="max-w-14 truncate">{app.name}</span>
            </button>
          ))}
        </div>

        <nav className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 rounded-[26px] bg-slate-950/82 p-2 shadow-[0_18px_60px_rgba(0,0,0,0.42)] backdrop-blur-[64px]">
          {[
            ["home", Home, "Home"],
            ["apps", LayoutGrid, "Apps"],
            ["tools", Settings, "Tools"],
          ].map(([id, Icon, label]) => (
            <button
              key={id}
              onClick={() => setPage(id)}
              className={`flex items-center justify-center gap-1 rounded-[22px] px-2 py-2 text-xs font-semibold ${
                page === id ? "bg-white text-slate-950" : "text-white/65"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
          <span className="absolute bottom-[-10px] left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/70" />
        </nav>

        {activeApp ? (
          <MobileAppView
            app={activeApp}
            onClose={() => setActiveAppId(null)}
            sharedProps={mobileSharedProps}
          />
        ) : null}
      </div>
    </div>
  );
};
