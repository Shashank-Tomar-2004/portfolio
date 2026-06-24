import { useState } from "react";
import { Globe } from "lucide-react";

export const brandAppIds = new Set(["browser", "spotify", "youtube", "vscode"]);

const appTheme = {
  about: "from-sky-400 to-blue-600",
  contact: "from-rose-400 to-pink-600",
  browser: "from-amber-300 to-orange-500",
  vscode: "from-blue-500 to-indigo-700",
  terminal: "from-emerald-400 to-green-700",
  resume: "from-yellow-300 to-amber-500",
  spotify: "from-green-400 to-emerald-700",
  youtube: "from-red-400 to-rose-600",
  weather: "from-cyan-400 to-sky-600",
  snake: "from-lime-400 to-emerald-700",
  calculator: "from-violet-400 to-purple-700",
  settings: "from-cyan-400 to-indigo-600",
  ai: "from-fuchsia-400 to-violet-700",
  launcher: "from-slate-300 to-slate-500",
  trash: "from-slate-400 to-slate-600",
};

export const AppIcon = ({ icon, name, className = "w-6 h-6", imageClassName = className }) => {
  const [imageFailed, setImageFailed] = useState(false);
  if (typeof icon === "string" && !imageFailed) {
    return (
      <img
        src={icon}
        alt={name}
        className={imageClassName}
        onError={() => setImageFailed(true)}
      />
    );
  }
  const Icon = typeof icon === "string" ? Globe : icon;
  return <Icon className={className} aria-hidden="true" />;
};

export const ThemedIcon = ({ app, size = "w-7 h-7" }) => (
  brandAppIds.has(app.id) ? (
    <div className={`flex h-full w-full items-center justify-center ${app.id === "spotify" ? "rounded-[18px] bg-black/70 shadow-[0_10px_24px_rgba(0,0,0,0.35)]" : ""}`}>
      <AppIcon
        icon={app.icon}
        name={app.name}
        className={`${size} text-white`}
        imageClassName={`${size} object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.25)]`}
      />
    </div>
  ) : (
    <div
      className={`w-full h-full rounded-[18px] bg-gradient-to-br ${
        appTheme[app.id] || "from-sky-400 to-blue-600"
      } flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.22)]`}
    >
      <AppIcon
        icon={app.icon}
        name={app.name}
        className={`${size} text-white`}
        imageClassName={`${size} object-contain`}
      />
    </div>
  )
);

export const SectionCard = ({ title, eyebrow, children }) => (
  <section className="rounded-[28px] border border-white/10 bg-slate-950/82 p-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.32)] backdrop-blur-[72px] sm:p-5">
    {eyebrow ? (
      <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200">
        {eyebrow}
      </p>
    ) : null}
    <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
    <div className="mt-3">{children}</div>
  </section>
);

