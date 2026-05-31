import Head from 'next/head'
import { FaGithub, FaLinkedin, FaNodeJs, FaJava, FaPhone } from "react-icons/fa"
import { SiGmail, SiPython, SiC, SiCplusplus, SiFlask, SiFastapi, SiDocker, SiGit, SiNumpy, SiPandas, SiScikitlearn, SiMysql, SiKotlin, SiLeetcode, SiCodeforces, SiNeo4J, SiPytorch } from "react-icons/si"
import { BsChevronDoubleDown, BsBraces, BsServer, BsCpu } from "react-icons/bs"
import { SlCalender } from "react-icons/sl"
import { TbChartDots, TbRobot, TbApi } from "react-icons/tb"
import { MdAutoAwesome, MdAccountTree, MdLocationOn } from "react-icons/md"
import { VscGraph } from "react-icons/vsc"
import type { IconType } from "react-icons"

interface Skill { label: string; Icon?: IconType }
interface SkillCategory { label: string; items: Skill[] }

const skillCategories: SkillCategory[] = [
  {
    label: "Programming",
    items: [
      { label: "Python", Icon: SiPython },
      { label: "C", Icon: SiC },
      { label: "C++", Icon: SiCplusplus },
      { label: "SQL", Icon: SiMysql },
      { label: "Java", Icon: FaJava },
      { label: "Kotlin", Icon: SiKotlin },
    ],
  },
  {
    label: "Backend",
    items: [
      { label: "Flask", Icon: SiFlask },
      { label: "FastAPI", Icon: SiFastapi },
      { label: "Node.js", Icon: FaNodeJs },
      { label: "MCP Servers", Icon: BsBraces },
    ],
  },
  {
    label: "ML / AI",
    items: [
      { label: "LLM", Icon: BsCpu },
      { label: "NLP", Icon: TbApi },
      { label: "Deep Learning", Icon: SiPytorch },
      { label: "Classical ML", Icon: SiScikitlearn },
      { label: "Reinforcement Learning", Icon: TbRobot },
      { label: "Model Optimization", Icon: MdAutoAwesome },
    ],
  },
  {
    label: "Tools & DevOps",
    items: [
      { label: "Docker", Icon: SiDocker },
      { label: "n8n", Icon: MdAccountTree },
      { label: "CI/CD", Icon: VscGraph },
      { label: "Git", Icon: SiGit },
    ],
  },
]

const experiences = [
  {
    role: "Data Science Intern",
    company: "Socks Carving",
    period: "May 2026 – Present",
    location: "",
    bullets: [],
  },
  {
    role: "AI Developer Intern",
    company: "Aigetai Private Limited",
    period: "June 2025 – July 2025",
    location: "Remote",
    bullets: [
      "Developed a production-ready Reddit post scheduling system supporting text, image, link, and video posts.",
      "Built post analytics modules to track engagement trends, impressions, and performance insights.",
      "Implemented automated commenting workflows to enhance creator interaction and reduce manual effort.",
      "Contributed to backend automation, workflow orchestration, and API-based content publishing tools.",
    ],
  },
  {
    role: "Open Source Contributor",
    company: "GitMesh",
    period: "Sep 2025 – Nov 2025",
    location: "Remote",
    bullets: [
      "Integrated backend services and workflow automation into the GitMesh ecosystem.",
      "Implemented MCP servers enabling GitHub + Slack automation flows for developers.",
      "Enhanced infrastructure performance and optimized CI/CD reliability.",
    ],
  },
]

const projects = [
  {
    title: "FinGraph: Financial Graph Intelligence Platform",
    tech: "Python, NetworkX, PyTorch, FastAPI, Neo4j",
    bullets: [
      "Built a graph-based financial intelligence system modeling stocks, sectors, news signals, and market relationships as a dynamic knowledge graph.",
      "Implemented graph embeddings and relationship scoring to identify correlated assets, influential entities, and hidden market dependencies.",
      "Developed a real-time analytics pipeline to ingest market data, detect structural changes in graph connectivity, and surface insights via a lightweight API layer.",
    ],
  },
  {
    title: "AI-Powered Volunteer Intelligence & Disaster Response System",
    tech: "Python, PyTorch, FastAPI, GNN, RAG",
    bullets: [
      "Designed a scalable multi-agent NGO connectivity platform integrating GNNs, RAG pipelines, and vector search for intelligent volunteer-task matching.",
      "Implemented a heterogeneous GNN-based matching model using PyTorch Geometric with graph embeddings, edge prediction, and skill affinity scoring.",
      "Built a semantic retrieval pipeline using 768-dim Gemini embeddings with pgvector cosine search for contextual recommendation over dynamic datasets.",
      "Merged speech recognition + NLP pipelines for conversational automation of Chatbot.",
    ],
  },
  {
    title: "Adaptive Traffic Signal Control System",
    tech: "Deep Reinforcement Learning",
    bullets: [
      "Engineered a Multi-Agent DQN environment in Pygame, modeling IDM with Social Force Model treating cars as electrons.",
      "Implemented Prioritized Experience Replay and Double DQN to mitigate data correlation and overestimation bias across 10k+ simulation steps.",
      "Achieved 67% reduction in average vehicle wait time and 46% increase in intersection throughput vs. static fixed-cycle baselines.",
    ],
  },
]

const achievements = [
  "Finalist at IIT Kanpur — 10th out of 600+ participants.",
  "Semi-Finalist at EY Hackathon — Top 100 out of 9000+ teams.",
  "Top 1500 out of 1,00,000+ participants in Google Big Code.",
  "Solved 200+ questions across LeetCode and Codeforces.",
  "1000+ downloads on Kaggle Dataset (data scraped from CarDekho.com).",
]

const activities = [
  "Event Head at E-Cell IIIT Gwalior.",
  "Core Member at Infotsav, Central India's largest technical fest.",
  "Taught Data Science to 300+ juniors with AASF Data Science 101 Session.",
]

const Home = () => {
  return (
    <div>
      <Head>
        <title>Sneh Kansagara — Portfolio</title>
        <meta name="description" content="Portfolio of Sneh Kansagara" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/x-icon;base64,AA==" />
      </Head>

      {/* ── HERO ── */}
      <a id="home"></a>
      <div className="min-h-screen flex flex-col justify-center">
        <div className="md:mx-32 px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-12">
            <div className="flex flex-col md:items-start items-center text-center md:text-left max-w-2xl">
              <span className="text-green-400 text-sm font-mono tracking-widest uppercase mb-4">
                Hello, world! I&apos;m
              </span>
              <h1 className="text-7xl md:text-8xl font-extrabold mb-3 leading-none tracking-tight">
                Sneh
              </h1>
              <h1 className="text-7xl md:text-8xl font-extrabold mb-6 leading-none tracking-tight text-green-400">
                Kansagara
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-green-400"></span>
                <span className="text-xl font-medium text-green-400">AI/ML · Backend · Open Source</span>
              </div>
              <div className="flex flex-wrap gap-4 mb-8 text-sm text-gray-400">
                <span className="flex items-center gap-1"><MdLocationOn size={14} className="text-green-400" /> Ahmedabad, Gujarat</span>
                <span className="flex items-center gap-1"><FaPhone size={12} className="text-green-400" /> +91 7990409021</span>
              </div>
              <p className="text-gray-300 mb-10 leading-relaxed max-w-lg">
                B.Tech student at IIIT Gwalior (Math &amp; Scientific Computing), likes to be referred to by the moniker{" "}
                <span className="text-green-400 font-semibold">&quot;Sharkyi&quot;</span>. JEE percentile of{" "}
                <span className="text-green-400 font-semibold">99.35</span>. Building AI systems, graph intelligence platforms, and contributing to open source.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a className="bg-green-500 hover:bg-green-400 transition-colors text-white px-6 py-3 rounded-xl font-semibold" href="mailto:snehkansagara@gmail.com">
                  Say Hello
                </a>
                <a className="border border-green-500 hover:bg-green-500 hover:text-white transition-colors text-green-400 px-6 py-3 rounded-xl font-semibold" href="#projects">
                  See My Work
                </a>
              </div>
              <div className="flex space-x-5 mt-10">
                <a className="hover:text-green-400 transition-colors" href="https://github.com/Sharkyii" aria-label="GitHub">
                  <FaGithub size={22} />
                </a>
                <a className="hover:text-green-400 transition-colors" href="https://www.linkedin.com/in/sneh-kansagara-b61362312/" aria-label="LinkedIn">
                  <FaLinkedin size={22} />
                </a>
                <a className="hover:text-green-400 transition-colors" href="https://leetcode.com/u/Sharkyi/" aria-label="LeetCode">
                  <SiLeetcode size={22} />
                </a>
                <a className="hover:text-green-400 transition-colors" href="https://codeforces.com/profile/Sharkyii" aria-label="Codeforces">
                  <SiCodeforces size={22} />
                </a>
                <a className="hover:text-green-400 transition-colors" href="mailto:snehkansagara@gmail.com" aria-label="Email">
                  <SiGmail size={22} />
                </a>
              </div>
            </div>
            {/* Profile circle */}
            <div className="flex justify-center md:justify-end shrink-0">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-green-400 blur-2xl opacity-20 scale-110"></div>
                <img
                  className="relative h-64 w-64 md:h-80 md:w-80 rounded-full object-cover border-4 border-green-400 shadow-lg shadow-green-900"
                  src="_AEP7426-compressed_100kb (1)_11zon.jpg"
                  alt="Sneh Kansagara"
                />
              </div>
            </div>
          </div>
          <div className="mt-20 flex justify-center">
            <a className="flex flex-col items-center gap-2 text-sm text-gray-400 hover:text-green-400 transition-colors animate-bounce" href="#education">
              <BsChevronDoubleDown size={20} />
              <span>Scroll down</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── EDUCATION ── */}
      <a id="education"></a>
      <div className="pt-28 md:mx-32 px-8 md:pt-44 flex flex-col items-center">
        <h1 className="text-5xl font-semibold mb-4">Education</h1>
        <h1 className="text-2xl mb-12 text-green-400">Academic Background</h1>
        <div className="w-full max-w-3xl border border-green-400 border-opacity-30 rounded-2xl p-8 shadow-sm shadow-green-400">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
            <div>
              <h2 className="text-2xl font-semibold">Indian Institute of Information Technology, Gwalior</h2>
              <p className="text-green-400 mt-1">B.Tech in Mathematics and Scientific Computing</p>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm shrink-0 mt-1">
              <SlCalender />
              <span>Aug 2024 – Aug 2028</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 mt-4">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 uppercase tracking-widest">CGPA</span>
              <span className="text-2xl font-bold text-green-400">7.93</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 uppercase tracking-widest">JEE Percentile</span>
              <span className="text-2xl font-bold text-green-400">99.35</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── EXPERIENCE ── */}
      <a id="experience"></a>
      <div className="pt-28 md:mx-32 px-8 md:pt-44 flex flex-col items-center">
        <h1 className="text-5xl font-semibold mb-4">Experience</h1>
        <h1 className="text-2xl mb-12 text-green-400">My Work So Far</h1>
        <div className="w-full max-w-3xl flex flex-col gap-8">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-6 border-l-2 border-green-400">
              <div className="absolute -left-2 top-1 h-4 w-4 rounded-full bg-green-400"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1 mb-2">
                <div>
                  <h2 className="text-xl font-semibold">{exp.role}</h2>
                  <p className="text-green-400">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm shrink-0">
                  <SlCalender />
                  <span>{exp.period}</span>
                </div>
              </div>
              {exp.bullets.length > 0 && (
                <ul className="mt-3 space-y-1 text-gray-300 text-sm list-disc list-inside">
                  {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── PROJECTS ── */}
      <a id="projects"></a>
      <div className="pt-28 md:mx-32 px-8 md:pt-44 flex flex-col items-center">
        <h1 className="text-5xl font-semibold mb-4">Projects</h1>
        <h1 className="text-2xl mb-12 text-green-400">Things I&apos;ve Built</h1>
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="flex flex-col py-8 px-6 shadow-sm shadow-green-400 rounded-2xl space-y-3">
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <span className="text-xs font-mono text-green-400 tracking-wide">{p.tech}</span>
              <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
                {p.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── SKILLS ── */}
      <a id="skills"></a>
      <div className="pt-28 md:mx-32 px-8 md:pt-44 flex flex-col items-center">
        <h1 className="text-5xl font-semibold mb-4">Skills</h1>
        <h1 className="text-2xl mb-12 text-green-400">Technical Stack</h1>
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, i) => (
            <div key={i} className="p-6 rounded-2xl border border-green-400 border-opacity-20 shadow-sm shadow-green-400">
              <h3 className="text-green-400 text-xs font-mono uppercase tracking-widest mb-4">{cat.label}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, j) => (
                  <span key={j} className="flex items-center gap-1.5 text-sm px-3 py-1 rounded-full border border-green-400 border-opacity-40 text-gray-300">
                    {item.Icon && <item.Icon size={14} className="text-green-400 shrink-0" />}
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ACHIEVEMENTS & ACTIVITIES ── */}
      <a id="achievements"></a>
      <div className="pt-28 md:mx-32 px-8 md:pt-44 flex flex-col items-center">
        <h1 className="text-5xl font-semibold mb-4">Achievements</h1>
        <h1 className="text-2xl mb-12 text-green-400">Highlights &amp; Activities</h1>
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-green-400 text-xs font-mono uppercase tracking-widest mb-4">Competitive &amp; Recognition</h3>
            <div className="flex flex-col gap-3">
              {achievements.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-green-400 border-opacity-20">
                  <span className="text-green-400 mt-0.5 shrink-0">▹</span>
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-green-400 text-xs font-mono uppercase tracking-widest mb-4">Activities</h3>
            <div className="flex flex-col gap-3">
              {activities.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-green-400 border-opacity-20">
                  <span className="text-green-400 mt-0.5 shrink-0">▹</span>
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer>
        <div className="pt-28 md:mx-32 px-8 mb-16 md:pt-48 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border-2 border-green-400 flex items-center justify-center mb-4">
            <span className="text-green-400 font-extrabold text-xl select-none">SK</span>
          </div>
          <h1 className="text-4xl font-semibold mb-2">Sneh Kansagara</h1>
          <h1 className="text-xl mb-4 text-green-400">Reach Out</h1>
          <div className="flex space-x-6 items-center my-8">
            <a className="hover:text-green-400 transition-colors" href="https://github.com/Sharkyii" aria-label="GitHub">
              <FaGithub size={25} />
            </a>
            <a className="hover:text-green-400 transition-colors" href="https://www.linkedin.com/in/sneh-kansagara-b61362312/" aria-label="LinkedIn">
              <FaLinkedin size={25} />
            </a>
            <a className="hover:text-green-400 transition-colors" href="https://leetcode.com/u/Sharkyi/" aria-label="LeetCode">
              <SiLeetcode size={25} />
            </a>
            <a className="hover:text-green-400 transition-colors" href="https://codeforces.com/profile/Sharkyii" aria-label="Codeforces">
              <SiCodeforces size={25} />
            </a>
            <a className="hover:text-green-400 transition-colors" href="mailto:snehkansagara@gmail.com" aria-label="Email">
              <SiGmail size={25} />
            </a>
          </div>
          <p className="text-gray-500 text-sm">All rights reserved</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
