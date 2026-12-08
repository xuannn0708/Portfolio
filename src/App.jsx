import { useEffect } from "react";
import Desktop from "./layouts/DesktopWindow";
import { useAppStore } from "./store/Appstore";

/** Portfolio mode starts straight on the desktop; no account or lock flow. */
export default function App() {
  const isDarkMode = useAppStore((state) => state.isDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-black">
      <Desktop setStage={() => {}} />
    </main>
  );
}
