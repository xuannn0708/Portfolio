import { useEffect, useState } from "react";
import Desktop from "./layouts/DesktopWindow";
import { useAppStore } from "./store/Appstore";

/** Portfolio mode starts straight on the desktop; no account or lock flow. */
export default function App() {
  const isDarkMode = useAppStore((state) => state.isDarkMode);
  const [introStage, setIntroStage] = useState("boot");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const nextStage = { boot: "hello", hello: "leaving", leaving: "complete" }[introStage];
    if (!nextStage) return undefined;

    const delay = introStage === "boot" ? 2500 : introStage === "hello" ? 2400 : 850;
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
            <svg className="startup-hello" viewBox="0 0 280 120" role="img" aria-label="hello">
              <path
                className="startup-hello-stroke"
                pathLength="1"
                d="M15 99 C25 63 32 22 43 18 C54 14 38 71 30 96 C27 105 39 88 47 73 C57 54 73 54 77 68 C81 82 65 96 53 91 C44 87 56 69 68 65 C78 62 84 72 84 83 C85 95 99 92 108 77 C114 67 119 57 126 59 C134 62 123 78 112 80 C102 82 104 92 117 90 C129 88 137 76 145 67 C156 47 161 21 172 15 C183 10 163 68 158 84 C155 94 166 87 174 78 C188 58 194 23 205 17 C216 11 196 70 192 84 C189 94 200 87 209 78 C219 67 229 56 238 61 C248 67 234 81 223 81 C211 81 215 94 229 91 C243 88 250 77 263 65"
              />
            </svg>
          )}
        </section>
      )}
    </main>
  );
}
