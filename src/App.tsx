/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Terminal as TerminalIcon, 
  User, 
  Award, 
  Sparkles, 
  Code, 
  Database, 
  GraduationCap, 
  Mail, 
  FileText, 
  ExternalLink,
  ChevronRight,
  Cpu,
  Bookmark,
  Compass,
  Github,
  Globe
} from "lucide-react";

// Import custom modular components
import TerminalConsole from "./components/TerminalConsole";
import AiAssistant from "./components/AiAssistant";
import LabSimulator from "./components/LabSimulator";
import SkillsGrid from "./components/SkillsGrid";
import ContactForm from "./components/ContactForm";
import ResumePrintable from "./components/ResumePrintable";

// Define generated tech avatar path
const portfolioAvatar = "/src/assets/images/portfolio_avatar_1780798707888.png";

export default function App() {
  const [activeConsoleMode, setActiveConsoleMode] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e7eb] relative overflow-x-hidden cyber-grid">
      
      {/* Decorative Orbs & Backdrops */}
      <div className="absolute top-10 left-10 w-[450px] h-[450px] rounded-full orb-1 select-none pointer-events-none opacity-40 blur-[130px] no-print"></div>
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] rounded-full orb-2 select-none pointer-events-none opacity-30 blur-[140px] no-print"></div>
      <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] rounded-full orb-1 select-none pointer-events-none opacity-20 blur-[110px] no-print"></div>

      {/* Modern High-Contrast Navigation Header */}
      <nav className="fixed w-full z-50 px-6 py-4 no-print select-none">
        <div className="max-w-6xl mx-auto flex justify-between items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 sm:px-8 py-3.5 shadow-lg shadow-black/40">
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tighter text-white">
              ATHUL<span className="text-[#00f2ff] font-mono">.</span>KRISHNAN
            </span>
            <div className="hidden sm:inline-block px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-[#00f2ff] font-mono tracking-widest uppercase">
              v2026_EDITION.SYS
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6 text-xs uppercase tracking-widest font-mono font-bold">
            <a href="#about" className="text-gray-400 hover:text-[#00f2ff] transition hidden md:inline">About</a>
            <a href="#skills" className="text-gray-400 hover:text-[#00f2ff] transition hidden md:inline">Skills</a>
            <a href="#projects" className="text-gray-400 hover:text-[#00f2ff] transition hidden md:inline">Projects</a>
            <a href="#sandbox" className="text-gray-400 hover:text-[#00f2ff] transition hidden md:inline">Sandbox</a>
            <a href="#ai-agent" className="text-gray-400 hover:text-purple-400 transition flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
              <span>AI representative</span>
            </a>
            <a 
              href="#contact" 
              className="px-4 py-2 bg-[#00f2ff] text-black hover:bg-[#00f2ff]/80 shadow-lg shadow-[#00f2ff]/10 rounded-full transition font-sans font-extrabold normal-case text-xs cursor-pointer text-center"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Header Section */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative border-b border-white/5 no-print">
        
        {/* Subtle dot matrix overlay */}
        <div className="absolute inset-0 cyber-dots opacity-40 select-none pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
          
          {/* Quick HUD status badge */}
          <div className="inline-flex items-center gap-2 bg-[#00f2ff]/10 text-[#00f2ff] px-3.5 py-1.5 rounded-full text-[10px] font-mono select-none border border-[#00f2ff]/20 uppercase font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#00f2ff] animate-pulse"></span>
            KMCT ITM Computer Lab Demonstrator 
          </div>

          {/* Epic Main Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-none text-white uppercase">
              ATHUL <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff] text-cyan-glow">KRISHNAN</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
              MSc Computer Science Graduate based in Kerala. Leading advanced student laboratory courses, orchestrating database joins, and programming digital platforms with structured code.
            </p>
          </div>

          {/* Interactive Toggle for Hero: Graphical Bento vs Deep-hacker Console */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a 
              href="#about"
              className="px-8 py-4 bg-white text-black rounded-2xl font-bold text-sm hover:bg-[#00f2ff] transition shadow-xl cursor-pointer flex items-center gap-1.5"
            >
              <span>Explore Portfolio</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </a>
            <a 
              href="#ai-agent"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#00f2ff]" />
              <span>Query AI Representative</span>
            </a>
          </div>

          {/* Mini accolades grid in hero */}
          <div className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto text-left font-mono">
            <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-[#00f2ff]/30 transition-all duration-300">
              <span className="block text-[10px] text-[#00f2ff] font-bold uppercase tracking-widest mb-1.5">GRADUATION</span>
              <span className="text-sm text-gray-200 font-semibold">MSc Computer Science</span>
            </div>
            <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-[#00f2ff]/30 transition-all duration-300">
              <span className="block text-[10px] text-[#00f2ff] font-bold uppercase tracking-widest mb-1.5">FACULTY WORK</span>
              <span className="text-sm text-gray-200 font-semibold">Lab Demonstrator</span>
            </div>
            <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-[#00f2ff]/30 transition-all duration-300">
              <span className="block text-[10px] text-[#00f2ff] font-bold uppercase tracking-widest mb-1.5">HONOR 1</span>
              <span className="text-sm text-gray-200 font-semibold">Rajyapuraskar Award</span>
            </div>
            <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-[#00f2ff]/30 transition-all duration-300">
              <span className="block text-[10px] text-[#00f2ff] font-bold uppercase tracking-widest mb-1.5">HONOR 2</span>
              <span className="text-sm text-gray-200 font-semibold">CM Shield Winner</span>
            </div>
          </div>

        </div>

        {/* Ambient sliding helper indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce opacity-40 select-none pointer-events-none">
          <div className="w-5 h-8 rounded-full border-2 border-cyan-500/40 flex justify-center p-1">
            <div className="w-1 h-2 bg-cyan-400 rounded-full"></div>
          </div>
        </div>

      </section>

      {/* The Bento-Grid Interface Showcase */}
      <main id="about" className="max-w-6xl mx-auto py-16 px-6 space-y-16">

        {/* Heading Descriptor */}
        <div className="space-y-2 no-print">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 01 // OVERVIEW</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">Bento Blueprint</span></h2>
          <p className="text-sm text-gray-400 font-light max-w-xl">
            A cohesive virtual layout structured inside high-fidelity glass panels reflecting Athul's primary computer science research scope.
          </p>
        </div>

        {/* Bento Grid Layer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch no-print">
          
          {/* Cell 1: Bio & Objective statement [Double Size: col 8] */}
          <div className="md:col-span-8 p-6 sm:p-8 rounded-3xl glass-panel glow-cyan-hover flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <img 
                  src={portfolioAvatar} 
                  alt="Athul Krishnan Server AI Avatar" 
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/10 shadow-lg object-cover bg-cyan-950" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">The Career Objective</h3>
                  <p className="text-xs font-mono text-[#00f2ff]">CS Professional & Academic Mentor</p>
                </div>
              </div>
              <p className="text-base text-gray-300 font-light leading-relaxed">
                Seeking a position in a forward-thinking organization that provides diverse opportunities to expand my skills, accumulate new domain knowledge, and work towards long-term objectives. 
              </p>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                As a Computer Science graduate holding an MSc, I represent a structured link between theoretical programming concepts and functional labs. Let's establish computing nodes.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-[#00f2ff] select-none">
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <Bookmark className="w-3.5 h-3.5 text-[#00f2ff]" />
                <span>Malappuram, Kerala</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <Cpu className="w-3.5 h-3.5 text-[#00f2ff]" />
                <span>MSc Computer Science</span>
              </span>
            </div>
          </div>

          {/* Cell 2: Primary education landmarks [Single Size: col 4] */}
          <div className="md:col-span-4 p-6 rounded-3xl glass-panel glow-cyan-hover flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#00f2ff] block mb-2.5">Academic Blueprint</span>
              <div className="space-y-5">
                <div className="relative pl-4 border-l border-white/20">
                  <span className="block text-[10px] text-gray-500 font-mono font-bold">2022 - 2024</span>
                  <h4 className="text-sm font-bold text-gray-200">MSc Computer Science</h4>
                  <p className="text-[11px] text-gray-400">University of Calicut</p>
                </div>
                <div className="relative pl-4 border-l border-white/20">
                  <span className="block text-[10px] text-gray-500 font-mono font-bold">2019 - 2022</span>
                  <h4 className="text-sm font-bold text-gray-200">BSc Computer Science</h4>
                  <p className="text-[11px] text-gray-400">LBS Model Degree College</p>
                </div>
              </div>
            </div>

            <a 
              href="#resume-dossier" 
              className="text-xs font-mono font-bold text-[#00f2ff] hover:text-[#00f2ff]/80 flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>Inspect CV Dossier</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Cell 3: Interactive Developer Linux shell [Full bento width / height] */}
          <div className="md:col-span-12 space-y-3">
            <div className="flex justify-between items-center px-4">
              <span className="text-xs font-mono text-[#00f2ff] font-bold tracking-wider">// COMPILING ACTIVE SHELL COMMANDS</span>
              <span className="text-xs text-gray-500 font-mono">BASH Console Mode v1.0</span>
            </div>
            <TerminalConsole />
          </div>

        </div>

        {/* Section 02: Core skills showcase */}
        <section id="skills" className="space-y-8 pt-8 no-print">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 02 // COMPETENCIES</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">Arsenal</span></h2>
            <p className="text-sm text-gray-400 font-light max-w-xl">
              Athul's programmatic tools. Choose any skill blocks to map the practical laboratory usecases and specific course works.
            </p>
          </div>

          <SkillsGrid />
        </section>

        {/* Section 03: Featured Projects */}
        <section id="projects" className="space-y-8 pt-8 no-print">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 03 // PORTFOLIO PILLARS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">Projects</span></h2>
            <p className="text-sm text-gray-400 font-light max-w-xl">
              Innovative digital products, academic code test suites, and database tools crafted during MSc initiatives and academic faciliations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: LabSync */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel glow-cyan-hover flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-[#00f2ff] uppercase tracking-wider bg-[#00f2ff]/5 border border-[#00f2ff]/25 px-2.5 py-1 rounded-full font-bold">Academic Tool</span>
                  <div className="flex gap-2.5">
                    <a href="https://github.com/athul-cs/labsync-evaler" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] transition text-gray-400 cursor-pointer">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="#sandbox" className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] transition text-gray-400 cursor-pointer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">LabSync Compiler</h3>
                  <p className="text-[11px] font-mono text-[#00f2ff] mt-0.5 font-semibold">Python & C Sandbox evaluator</p>
                </div>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  An automated algorithmic interpreter built to verify student scripts. Evaluates code structures against logical mock arrays, generating precise telemetry reports.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 text-[9px] font-mono text-[#00f2ff] uppercase font-bold">
                <span className="px-2.5 py-1 rounded bg-white/5">Python Shell</span>
                <span className="px-2.5 py-1 rounded bg-white/5">Subprocess API</span>
                <span className="px-2.5 py-1 rounded bg-white/5">Compilation Logs</span>
              </div>
            </div>

            {/* Card 2: INSIGHT'25 Portal */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel glow-cyan-hover flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-wider bg-cyan-400/5 border border-cyan-400/25 px-2.5 py-1 rounded-full font-bold">Event Infra</span>
                  <div className="flex gap-2.5">
                    <a href="https://github.com/athul-cs/insight25-portal" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] transition text-gray-400 cursor-pointer">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="#contact" className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] transition text-gray-400 cursor-pointer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">INSIGHT'25 Portal</h3>
                  <p className="text-[11px] font-mono text-cyan-300 mt-0.5 font-semibold">Inter-collegiate Registration Portal</p>
                </div>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  Centralized IT Fest coordination framework. Administered digital ticket verification, sponsorship bento cells, game scores tracking, and statewide analytics logs.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 text-[9px] font-mono text-[#00f2ff] uppercase font-bold">
                <span className="px-2.5 py-1 rounded bg-white/5">React Webpack</span>
                <span className="px-2.5 py-1 rounded bg-white/5">Express Routes</span>
                <span className="px-2.5 py-1 rounded bg-white/5">Sponsorship Grid</span>
              </div>
            </div>

            {/* Card 3: QueryForge */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel glow-cyan-hover flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider bg-indigo-500/5 border border-indigo-500/25 px-2.5 py-1 rounded-full font-bold">Database Tool</span>
                  <div className="flex gap-2.5">
                    <a href="https://github.com/athul-cs/queryforge" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] transition text-gray-400 cursor-pointer">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="#sandbox" className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] transition text-gray-400 cursor-pointer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">QueryForge Simulator</h3>
                  <p className="text-[11px] font-mono text-indigo-400 mt-0.5 font-semibold">Visual relational join tracer</p>
                </div>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  Educational tool illustrating primary/foreign key connections, SQL index joins, and step-by-step query execution trees for MSc and BSc lab sessions.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 text-[9px] font-mono text-[#00f2ff] uppercase font-bold">
                <span className="px-2.5 py-1 rounded bg-white/5">Interactive D3</span>
                <span className="px-2.5 py-1 rounded bg-white/5">SQL Parse Tree</span>
                <span className="px-2.5 py-1 rounded bg-white/5">Relational Engine</span>
              </div>
            </div>

          </div>
        </section>

        {/* Section 04: Simulated lab simulator container */}
        <section id="sandbox" className="space-y-8 pt-8 no-print">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 04 // CS LAB EXPERIMENT SANDBOX</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Computing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">Laboratory Simulator</span></h2>
            <p className="text-sm text-gray-400 font-light max-w-xl">
              Experience the actual structural computer science practicals Athul instructs. Adjust learning ranges, SQL parameters, or byte blocks, then trigger the compilation logs!
            </p>
          </div>

          <LabSimulator />
        </section>

        {/* Section 05: Interactive Gemini representative AI Agent */}
        <section id="ai-agent" className="space-y-8 pt-8 no-print">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 05 // VIRTUAL AI REPRESENTATIVE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">Representative Chat</span></h2>
            <p className="text-sm text-gray-400 font-light max-w-xl">
              Talk directly with Athul's AI representative, powered by Gemini 3.5. Recruiters can instantly verify relocation preferences, full-time hiring rates, or specific academic scores!
            </p>
          </div>

          <AiAssistant />
        </section>

        {/* Section 06: Pristine Printable Dossier */}
        <section id="resume-dossier" className="space-y-8 pt-8 print-section">
          <div className="space-y-2 no-print">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 06 // VERIFIED DOSSIER</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">CV Dossier</span></h2>
            <p className="text-sm text-gray-400 font-light max-w-xl">
              An elegant, fully formatted standard profile summary. Trigger the print/export protocol to secure an immediate physical copy.
            </p>
          </div>

          <ResumePrintable />
        </section>

        {/* Section 07: Contact Portal and Hire Me Gateways */}
        <section id="contact" className="space-y-8 pt-8 no-print">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00f2ff]">SECTION 07 // SYSTEM CONNECT</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Initiate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">Communications</span></h2>
            <p className="text-sm text-gray-400 font-light max-w-xl">
              Launch transmission codes. Fill the contact parameters or reach out to Athul directly through secure regional routing pipelines.
            </p>
          </div>

          <ContactForm />
        </section>

      </main>

      {/* Footer Design */}
      <footer className="border-t border-white/5 bg-[#050505] py-16 px-6 relative mt-16 no-print">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Copyright description */}
          <div className="space-y-4">
            <span className="text-lg font-extrabold tracking-tighter text-white">
              ATHUL<span className="text-[#00f2ff] font-mono">.</span>KRISHNAN
            </span>
            <p className="text-xs text-gray-500 leading-relaxed font-mono">
              Designed for the Future. Combining deep academic informatics with full-stack web solutions and rigorous technical leadership.
            </p>
          </div>

          {/* Sitemaps */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase text-[#00f2ff] tracking-wider">Navigation Nodes</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-400">
              <a href="#about" className="hover:text-[#00f2ff] transition">About</a>
              <a href="#skills" className="hover:text-[#00f2ff] transition">Skills</a>
              <a href="#projects" className="hover:text-[#00f2ff] transition">Projects</a>
              <a href="#sandbox" className="hover:text-[#00f2ff] transition">Sandbox</a>
              <a href="#ai-agent" className="hover:text-[#00f2ff] transition">AI Representative</a>
              <a href="#resume-dossier" className="hover:text-[#00f2ff] transition">CV Dossier</a>
              <a href="#contact" className="hover:text-[#00f2ff] transition">Contact</a>
            </div>
          </div>

          {/* Laurels recap */}
          <div className="space-y-3 p-5 rounded-[24px] bg-white/[0.03] border border-white/10">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#00f2ff] font-bold">Verified Credentials</span>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              "Scouts and Guides State-level Rajyapuraskar Awardee | Chief Minister's Shield Team Winner."
            </p>
            <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
              State Honors verified • Calicut University Campus
            </div>
          </div>

        </div>

        {/* Outer credit */}
        <div className="max-w-6xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
          <span>© 2026 Athul Krishnan • Designed with utmost craft</span>
          <span>Malappuram • Kerala • India</span>
        </div>
      </footer>

    </div>
  );
}
