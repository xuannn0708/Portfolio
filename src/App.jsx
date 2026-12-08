import { useEffect, useState } from "react";
import Desktop from "./layouts/DesktopWindow";
import { useAppStore } from "./store/Appstore";
import PortfolioWindow from "./app/PortfolioWindow";

/** Portfolio mode starts straight on the desktop; no account or lock flow. */
export default function App() {
  const isDarkMode = useAppStore((state) => state.isDarkMode);
  const openApp = useAppStore((state) => state.openApp);
  const [introStage, setIntroStage] = useState("boot");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const existing = useAppStore.getState().windows;
    if (existing.some((win) => ["Experience", "Skills", "Projects"].includes(win.appId))) return;

    if (window.innerWidth < 768) {
      openApp("Skills", <PortfolioWindow section="Skills" />, { x: 0, y: 0.04, width: 1, height: 0.78 });
      return;
    }

    openApp("Experience", <PortfolioWindow section="Experience" />, { x: 0.226, y: 0.063, width: 0.496, height: 0.83 });
    openApp("Projects", <PortfolioWindow section="Projects" />, { x: 0.655, y: 0.268, width: 0.279, height: 0.625 });
    openApp("Skills", <PortfolioWindow section="Skills" />, { x: 0.17, y: 0.241, width: 0.495, height: 0.632 });
  }, [openApp]);

  useEffect(() => {
    const nextStage = { boot: "hello", hello: "leaving", leaving: "complete" }[introStage];
    if (!nextStage) return undefined;

    const delay = introStage === "boot" ? 2500 : introStage === "hello" ? 3600 : 850;
    const timer = window.setTimeout(() => setIntroStage(nextStage), delay);
    return () => window.clearTimeout(timer);
  }, [introStage]);

  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-black">
      <Desktop setStage={() => {}} />
      {introStage !== "complete" && (
        <section
          aria-label={introStage === "boot" ? "Starting macOS" : "Hello"}
          className={`startup-intro ${introStage === "leaving" ? "startup-intro--leaving" : ""}`}
        >
          {introStage === "boot" ? (
            <div className="startup-boot-content" aria-hidden="true">
              <svg className="startup-apple" viewBox="0 0 170 170" fill="currentColor">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.197-2.12-9.973-3.17-14.34-3.17-4.58 0-9.492 1.05-14.746 3.17-5.262 2.13-9.501 3.24-12.742 3.35-4.929 0.21-9.842-1.96-14.746-6.52-3.13-2.73-7.045-7.41-11.735-14.04-5.032-7.08-9.169-15.29-12.41-24.65-3.471-10.11-5.211-19.9-5.211-29.378 0-10.857 2.346-20.221 7.045-28.068 3.693-6.303 8.606-11.275 14.755-14.925s12.793-5.51 19.948-5.629c3.915 0 9.049 1.211 15.429 3.591 6.362 2.388 10.447 3.599 12.238 3.599 1.339 0 5.877-1.416 13.57-4.239 7.275-2.618 13.415-3.702 18.445-3.275 13.63 1.1 23.87 6.473 30.68 16.153-12.19 7.386-18.22 17.731-18.1 31.002 0.11 10.337 3.86 18.939 11.23 25.769 3.34 3.17 7.07 5.62 11.22 7.36-0.9 2.61-1.85 5.11-2.86 7.51zM119.11 7.24c0 8.102-2.96 15.667-8.86 22.669-7.12 8.324-15.732 13.134-25.071 12.375-0.119-0.972-0.188-1.995-0.188-3.07 0-7.778 3.386-16.102 9.399-22.908 3.002-3.446 6.82-6.311 11.45-8.597 4.62-2.252 8.99-3.497 13.1-3.71 0.12 1.083 0.17 2.166 0.17 3.241z" />
              </svg>
              <div className="startup-progress"><span /></div>
            </div>
          ) : (
            <svg className="startup-hello" viewBox="0 0 320 140" role="img" aria-label="hello">
              <path
                className="startup-hello-stroke"
                pathLength="1"
                d="M18 116 C28 112 40 57 48 25 C52 10 61 13 59 29 C55 52 43 91 43 112 C43 125 51 122 58 108 C66 89 76 80 85 82 C96 84 95 100 103 109 C105 98 117 87 126 91 C136 95 126 105 117 109 C107 113 104 120 112 124 C123 129 138 117 148 102 C158 80 164 35 173 19 C179 8 185 14 182 29 C178 53 165 91 162 111 C160 124 169 118 176 105 C188 82 195 38 204 20 C210 8 216 16 212 31 C207 56 195 91 193 111 C192 124 201 117 209 105 C218 91 228 80 236 84 C246 89 240 102 230 109 C222 115 212 115 211 106 C210 98 222 91 231 93 C243 95 244 112 251 119 C261 128 280 115 298 99"
              />
            </svg>
          )}
        </section>
      )}
    </main>
  );
}
