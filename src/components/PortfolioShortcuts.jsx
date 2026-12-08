import {
  ArrowUpRight,
  Bot,
  BookOpen,
  BriefcaseBusiness,
  FileText,
  Folder,
  FolderKanban,
  UserRound,
} from "lucide-react";
import {
  SiBlogger,
  SiFigma,
  SiGithub,
  SiGoogle,
  SiInstagram,
  SiLinkedin,
  SiNetflix,
  SiOpenai,
  SiWhatsapp,
  SiYoutube,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";
import PortfolioWindow from "../app/PortfolioWindow";
import { LazyBlogs as Blogs, LazyTextEdit as TextEdit } from "../app/lazyApps";
import { useAppStore } from "../store/Appstore";

const shortcuts = [
  { label: "YouTube", Icon: SiYoutube, color: "#ff0033", url: "https://www.youtube.com/" },
  { label: "GitHub", Icon: SiGithub, color: "#171717", url: "https://github.com/xuannn0708" },
  { label: "Instagram", Icon: SiInstagram, color: "#e1306c", url: "https://www.instagram.com/" },
  { label: "Journal", Icon: BookOpen, color: "#d95d73", action: "journal" },
  { label: "WhatsApp", Icon: SiWhatsapp, color: "#25d366", url: "https://web.whatsapp.com/" },
  { label: "VS Code", Icon: FaCode, color: "#007acc", url: "https://code.visualstudio.com/" },
  { label: "Blog", Icon: SiBlogger, color: "#f57d00", action: "blog" },
  { label: "LinkedIn", Icon: SiLinkedin, color: "#0a66c2", url: "https://www.linkedin.com/" },
  { label: "Figma", Icon: SiFigma, color: "#a259ff", url: "https://www.figma.com/" },
  { label: "Resume", Icon: FileText, color: "#e84b3c", section: "Experience" },
  { label: "Netflix", Icon: SiNetflix, color: "#e50914", url: "https://www.netflix.com/" },
  { label: "devlyhub", Icon: ArrowUpRight, color: "#d55290", url: "https://portfolio.devlyhub.in/" },
  { label: "About Me", Icon: UserRound, color: "#ffb21c", section: "About Me", folder: true },
  { label: "ChatGPT", Icon: SiOpenai, color: "#10a37f", url: "https://chatgpt.com/" },
  { label: "Projects", Icon: FolderKanban, color: "#ffb21c", section: "Projects", folder: true },
  { label: "Skills", Icon: Folder, color: "#ffb21c", section: "Skills", folder: true },
  { label: "Codex", Icon: FaCode, color: "#818cf8", url: "https://openai.com/codex/" },
  { label: "DeepSeek", Icon: Bot, color: "#4c6fff", url: "https://www.deepseek.com/" },
  { label: "Experience", Icon: BriefcaseBusiness, color: "#ffb21c", section: "Experience", folder: true },
  { label: "Gemini", Icon: SiGoogle, color: "#4285f4", url: "https://gemini.google.com/" },
];

const sectionRects = {
  "About Me": { x: 0.2, y: 0.17, width: 0.5, height: 0.65 },
  Experience: { x: 0.226, y: 0.063, width: 0.496, height: 0.83 },
  Projects: { x: 0.655, y: 0.268, width: 0.279, height: 0.625 },
  Skills: { x: 0.17, y: 0.241, width: 0.495, height: 0.632 },
};

export default function PortfolioShortcuts() {
  const openApp = useAppStore((state) => state.openApp);

  const openPortfolioSection = (section) => {
    const state = useAppStore.getState();
    const existing = state.windows.find((win) => win.appId === section);
    if (existing) {
      if (existing.minimized) state.restoreApp(existing.id);
      state.focusApp(existing.id);
      return;
    }

    const rect = window.innerWidth < 768
      ? { x: 0, y: 0.04, width: 1, height: 0.78 }
      : sectionRects[section];
    openApp(section, <PortfolioWindow section={section} />, rect);
  };

  const openJournal = () => openApp("TextEdit", <TextEdit file={{ id: "portfolio-journal", name: "Journal.txt", content: "A place for notes and ideas." }} />);
  const openBlog = () => openApp("Blog", <Blogs />);

  return (
    <nav className="portfolio-shortcuts" aria-label="Desktop shortcuts">
      {shortcuts.map(({ label, Icon, color, url, section, action, folder }) => (
        <button
          key={label}
          type="button"
          className="portfolio-shortcut"
          title={url ? `Open ${label}` : `Open ${label} portfolio window`}
          aria-label={url ? `Open ${label} in a new tab` : `Open ${label}`}
          onClick={() => {
            if (url) window.open(url, "_blank", "noopener,noreferrer");
            else if (section) openPortfolioSection(section);
            else if (action === "journal") openJournal();
            else if (action === "blog") openBlog();
          }}
        >
          <span className={`portfolio-shortcut-icon ${folder ? "portfolio-shortcut-folder" : ""}`} style={{ "--shortcut-color": color }}>
            <Icon aria-hidden="true" />
            {url && <ArrowUpRight className="portfolio-shortcut-external" aria-hidden="true" />}
          </span>
          <span className="portfolio-shortcut-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
