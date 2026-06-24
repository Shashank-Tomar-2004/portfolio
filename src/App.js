import React, { useCallback, useEffect, useMemo, useState } from "react";
import { apps, defaultUiPrefs } from "./apps/appRegistry";
import { MobileUI } from "./mobile/MobileUI";
import { DesktopUI, VisitorModeScreen } from "./shell/DesktopUI";
import { BootScreen, PowerOffScreen } from "./shell/SystemScreens";
import { systemSound, useMediaQuery } from "./utils/shellUtils";

const modeRoutes = {
  recruiter: "/recruiter",
  engineer: "/engineer",
  explore: "/explore",
};

const routeToMode = () => {
  if (typeof window === "undefined") return null;
  const route = window.location.pathname.replace(/\/$/, "") || "/";
  return Object.entries(modeRoutes).find(([, path]) => path === route)?.[0] || null;
};

export default function App() {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [booting, setBooting] = useState(true);
  const [poweredOff, setPoweredOff] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [visitorMode, setVisitorModeState] = useState(routeToMode);
  const [uiPrefs, setUiPrefs] = useState(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-os-settings");
      return saved ? { ...defaultUiPrefs, ...JSON.parse(saved) } : defaultUiPrefs;
    } catch {
      return defaultUiPrefs;
    }
  });

  const appMap = useMemo(
    () =>
      apps.reduce((map, app) => {
        map[app.id] = app;
        return map;
      }, {}),
    []
  );

  const setVisitorMode = useCallback((mode) => {
    setVisitorModeState(mode);
    if (typeof window === "undefined") return;
    const nextPath = mode ? modeRoutes[mode] || "/explore" : "/";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setVisitorModeState(routeToMode());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const effectiveTheme = uiPrefs.themeMode || theme;
    document.body.classList.toggle("dark", effectiveTheme === "dark");
    document.body.classList.add("shell-transition");
    document.documentElement.style.colorScheme = effectiveTheme;
  }, [theme, uiPrefs.themeMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem("portfolio-os-settings", JSON.stringify(uiPrefs));
    } catch {
      // Ignore storage failures in private or restricted browsing modes.
    }
  }, [uiPrefs]);

  const updateUiPrefs = (patch) => {
    setUiPrefs((current) => ({ ...current, ...patch }));
  };

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
    setUiPrefs((current) => ({
      ...current,
      themeMode: current.themeMode === "dark" ? "light" : "dark",
    }));
  }, []);

  const previewSound = useCallback(async () => {
    await systemSound(uiPrefs.volume, !uiPrefs.soundEnabled);
  }, [uiPrefs.soundEnabled, uiPrefs.volume]);

  const effectiveTheme = uiPrefs.themeMode || theme;
  const sharedProps = {
    theme: effectiveTheme,
    toggleTheme,
    visitorMode,
    onVisitorModeChange: setVisitorMode,
    uiPrefs,
    onUpdatePrefs: updateUiPrefs,
    onLockNow: () => setVisitorMode(null),
    onPreviewSound: previewSound,
  };
  const wallpaperUrl =
    effectiveTheme === "dark"
      ? "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600"
      : "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600";

  if (booting && !isMobile) return <BootScreen onBooted={() => setBooting(false)} />;
  if (poweredOff) return <PowerOffScreen />;
  if (!visitorMode) return <VisitorModeScreen onSelect={setVisitorMode} theme={effectiveTheme} />;

  return (
    <div className={`h-screen w-screen overflow-hidden bg-black ${uiPrefs.smoothTheme ? "duration-500" : "duration-200"}`}>
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-500"
        style={{ backgroundImage: `url(${wallpaperUrl})` }}
      />
      <div
        className={`absolute inset-0 transition-all duration-500 ${
          uiPrefs.wallpaperDim
            ? effectiveTheme === "dark"
              ? "bg-black/36"
              : "bg-black/16"
            : effectiveTheme === "dark"
            ? "bg-black/12"
            : "bg-transparent"
        }`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_32%)]" />
      <div
        className="relative z-10 h-full w-full"
        style={{ filter: `brightness(${uiPrefs.brightness}%)` }}
      >
        {isMobile ? (
          <MobileUI appList={apps} sharedProps={sharedProps} />
        ) : (
          <DesktopUI
            appList={apps}
            appMap={appMap}
            theme={effectiveTheme}
            toggleTheme={toggleTheme}
            visitorMode={visitorMode}
            onVisitorModeChange={setVisitorMode}
            uiPrefs={uiPrefs}
            onUpdatePrefs={updateUiPrefs}
            onPreviewSound={previewSound}
            onLockNow={() => setVisitorMode(null)}
            onPowerOff={() => setPoweredOff(true)}
          />
        )}
      </div>
    </div>
  );
}
