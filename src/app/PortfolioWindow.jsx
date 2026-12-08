import { useState } from "react";
import { ArrowUpRight, BrainCircuit, Code2, Cloud, Music2, Server } from "lucide-react";

const sectionMeta = {
  Experience: {
    eyebrow: "CAREER OVERVIEW",
    title: "Professional Timeline",
    subtitle: "Production footprint & systems deployments",
  },
  Skills: {
    eyebrow: "SYSTEM CORE NODES",
    title: "Technical Stack",
    subtitle: "Operational environment registry catalog",
  },
  Projects: {
    eyebrow: "SELECTED WORK",
    title: "Projects",
    subtitle: "A few things built for the web",
  },
};

function WindowMeta({ label }) {
  return (
    <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-2 text-[10px] text-zinc-500">
      <span className="rounded-md border border-black/[0.06] bg-black/[0.025] px-2 py-1 font-mono tracking-wide">OS-V3.0.SYS</span>
      <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{label}</span>
    </div>
  );
}

function ExperiencePanel() {
  return (
    <div className="h-full overflow-y-auto bg-[#f3f3f6] text-zinc-900">
      <WindowMeta label="EXPERIENCE" />
      <div className="p-5 sm:p-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400">Career overview</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-[34px]">Professional Timeline</h1>
        <p className="mt-1 text-sm text-zinc-500">Production footprint &amp; systems deployments</p>
        <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="mt-1 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-blue-500/10" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Product engineering</p>
              <h2 className="mt-1 text-lg font-semibold">Building useful web experiences</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">From polished interfaces to dependable systems, this portfolio brings together product work, software development, and deployment experience.</p>
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <span className="text-xs font-medium text-zinc-400">01 / BUILD</span>
            <h3 className="mt-2 font-semibold">Full-stack products</h3>
            <p className="mt-1 text-sm leading-5 text-zinc-500">Responsive applications, backend services, and thoughtful user flows.</p>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <span className="text-xs font-medium text-zinc-400">02 / SHIP</span>
            <h3 className="mt-2 font-semibold">Systems &amp; deployment</h3>
            <p className="mt-1 text-sm leading-5 text-zinc-500">Cloud services and integrations that help products run reliably.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillRow({ icon: Icon, label, detail }) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3 last:border-b-0">
      <span className="flex items-center gap-3 text-sm font-medium"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600"><Icon size={16} /></span>{label}</span>
      <span className="text-xs text-zinc-400">{detail}</span>
    </div>
  );
}

function SkillsPanel() {
  return (
    <div className="h-full overflow-y-auto bg-[#f3f3f6] text-zinc-900">
      <WindowMeta label="STACK" />
      <div className="p-5 sm:p-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-[34px]">Technical Stack</h1>
        <p className="mt-1 text-sm text-zinc-500">Operational environment registry catalog</p>
        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">⌁ &nbsp;System Core Nodes</p>
          <p className="mt-2 text-sm leading-6 text-zinc-500">A practical toolkit for building applications, services, and connected products.</p>
        </div>
        <div className="mt-5">
          <h2 className="mb-2 flex items-center gap-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400"><Code2 size={13} /> Backend Engine</h2>
          <div className="grid overflow-hidden rounded-2xl bg-white shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-zinc-100">
            <div><SkillRow icon={Code2} label="Python" detail="Language" /><SkillRow icon={Code2} label="C#" detail="Language" /></div>
            <div><SkillRow icon={Server} label="Node.js" detail="Runtime" /><SkillRow icon={Code2} label="Java" detail="Language" /></div>
          </div>
        </div>
        <div className="mt-5">
          <h2 className="mb-2 flex items-center gap-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400"><Cloud size={13} /> Cloud &amp; Storage Infrastructure</h2>
          <div className="grid overflow-hidden rounded-2xl bg-white shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-zinc-100">
            <SkillRow icon={Server} label="MongoDB" detail="Database" /><SkillRow icon={Cloud} label="AWS" detail="Cloud" />
          </div>
        </div>
      </div>
    </div>
  );
}

const projectFilters = ["All", "Featured", "AI SaaS", "HR Tech", "Artificial Intelligence"];
const projects = [
  { title: "GenAxis", year: "2025", category: "AI SaaS", description: "AI SaaS web app built with a PERN stack and integrated Gemini. Open source.", icon: BrainCircuit, tone: "from-[#0b0d16] via-[#172b5f] to-[#8a44ff]", tags: ["PERN stack", "Clerk Auth", "Gemini"] },
  { title: "Music Platform", year: "2026", category: "Featured", description: "A modern music platform for discovering and enjoying tracks.", icon: Music2, tone: "from-[#f8a500] via-[#ff7a00] to-[#7c3aed]", tags: ["React", "Audio", "Web app"] },
];

function ProjectsPanel() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Featured") return project.category === "Featured";
    return project.category === filter;
  });

  return (
    <div className="h-full overflow-y-auto bg-[#f3f3f6] text-zinc-900">
      <WindowMeta label="PROJECTS" />
      <div className="p-4 sm:p-5">
        <h1 className="text-2xl font-semibold tracking-tight">Selected Projects</h1>
        <p className="mt-1 text-xs text-zinc-500">A collection of products and experiments</p>
        <div className="mt-4 flex flex-wrap gap-1.5 rounded-2xl bg-white p-3 shadow-sm">
          {projectFilters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-3 py-1.5 text-[10px] transition ${filter === item ? "bg-black text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"}`}>{item}</button>)}
        </div>
        <div className="mt-4 grid gap-3">
          {filteredProjects.map(({ title, year, description, icon: Icon, tone, tags }) => (
            <article key={title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className={`flex h-32 items-center justify-center bg-gradient-to-br ${tone} text-white`}><div className="rounded-2xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur"><Icon size={36} strokeWidth={1.4} /></div></div>
              <div className="p-4">
                <div className="flex items-center justify-between"><h2 className="font-semibold">{title}</h2><span className="text-[10px] text-zinc-400">{year}</span></div>
                <p className="mt-1 text-xs leading-5 text-zinc-500">{description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{tags.map((tag) => <span key={tag} className="rounded-md border border-zinc-200 px-2 py-1 text-[9px] text-zinc-500">{tag}</span>)}</div>
                <button className="mt-3 flex items-center gap-1 text-[11px] font-medium text-zinc-700">View project <ArrowUpRight size={13} /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioWindow({ section = "Skills" }) {
  if (section === "Experience") return <ExperiencePanel />;
  if (section === "Projects") return <ProjectsPanel />;
  return <SkillsPanel />;
}
