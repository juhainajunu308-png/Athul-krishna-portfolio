import React, { useState } from "react";
import { Terminal, Shield, Zap, Sparkles, Database, Layers, FileCode, Users } from "lucide-react";

interface SkillData {
  name: string;
  category: "Languages" | "Core CS" | "Professional Tools" | "Socio-Leadership";
  proficiency: number; // 0-100
  details: string;
  icon: any;
  projectsRef: string;
}

export default function SkillsGrid() {
  const [selectedSkill, setSelectedSkill] = useState<SkillData | null>({
    name: "Python",
    category: "Languages",
    proficiency: 90,
    icon: FileCode,
    details: "Utilized extensively in MSc research coursework, automated scripting, matrix operations, and demonstrating data models to laboratory undergraduates.",
    projectsRef: "Numerical computational scripts, neural weight converging simulation frameworks."
  });

  const skills: SkillData[] = [
    {
      name: "Python",
      category: "Languages",
      proficiency: 90,
      icon: FileCode,
      details: "Utilized extensively in MSc research coursework, automated scripting, matrix operations, and demonstrating data models to laboratory undergraduates.",
      projectsRef: "Numerical computational scripts, neural weight converging simulation frameworks."
    },
    {
      name: "JavaScript",
      category: "Languages",
      proficiency: 85,
      icon: Layers,
      details: "Engineers responsive frontend applications using modern React, and constructs server routing APIs using Express/Node full-stack platforms.",
      projectsRef: "Glassmorphic 2026 HUD dashboard, interactive virtual assistant integration."
    },
    {
      name: "SQL",
      category: "Core CS",
      proficiency: 85,
      icon: Database,
      details: "Guides database schema design, index setup optimizations, normalizations, and queries relational structures with absolute precision.",
      projectsRef: "Relational student record datasets, validation and join scripts."
    },
    {
      name: "C Programming",
      category: "Languages",
      proficiency: 80,
      icon: Terminal,
      details: "Teaches structure foundations, core pointer logic, heap buffer allocations, and structured computer science laboratory patterns.",
      projectsRef: "Structured arrays, pointer addresses, sorting algorithm packages."
    },
    {
      name: "Web Development",
      category: "Languages",
      proficiency: 88,
      icon: Zap,
      details: "Passionate about full-stack architectures, semantic HTML elements, custom Tailwind CSS styling, responsive flex/grid layouts, and interactive components.",
      projectsRef: "Professional portfolios, interactive digital hubs, and custom APIs."
    },
    {
      name: "MS Office",
      category: "Professional Tools",
      proficiency: 92,
      icon: Shield,
      details: "Adept at advanced spreadsheet calculations, laboratory statistics compilations, research and document formatting, and technical administrative reporting.",
      projectsRef: "KMCT ITM Laboratory administrative reports, academic scorecards."
    },
    {
      name: "Problem Solving",
      category: "Core CS",
      proficiency: 90,
      icon: Sparkles,
      details: "Excels at scanning student source code for logical bugs, optimization of discrete algorithms, and structured computer science reasoning.",
      projectsRef: "Debugging laboratory assignments, algorithm optimization."
    },
    {
      name: "Team Leadership",
      category: "Socio-Leadership",
      proficiency: 95,
      icon: Users,
      details: "Demonstrated elite administrative control coordinating the INSIGHT'25 IT Fest. Highly disciplined team-player background as a Scouts & Guides Rajyapuraskar awardee.",
      projectsRef: "IT Fest INSIGHT'25 infrastructure, Scouts State-level civic representations."
    }
  ];

  return (
    <div className="space-y-6">
      {/* Skill List Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {skills.map((skill) => {
          const IconComponent = skill.icon;
          const isSelected = selectedSkill?.name === skill.name;
          const isDistinguished = skill.name === "Problem Solving" || skill.name === "Team Leadership";
          
          return (
            <button
              key={skill.name}
              onClick={() => setSelectedSkill(skill)}
              className={`p-4 rounded-xl text-left border cursor-pointer transform hover:scale-[1.04] transition-all duration-300 flex flex-col justify-between h-[115px] ${
                isSelected 
                  ? isDistinguished
                    ? "bg-[#00f2ff]/10 border-[#00f2ff] shadow-[0_0_20px_rgba(0,242,255,0.3)] bg-gradient-to-br from-[#00f2ff]/20 to-cyan-900/10"
                    : "bg-cyan-950/40 border-cyan-400/80 shadow-[0_0_15px_rgba(0,242,255,0.15)] bg-gradient-to-br from-cyan-950/50 to-cyan-900/10" 
                  : isDistinguished
                    ? "bg-[#0b1424]/60 border-cyan-400/40 hover:border-cyan-400 hover:bg-[#00f2ff]/5"
                    : "bg-black/40 border-cyan-500/10 hover:border-cyan-500/30 hover:bg-cyan-950/10"
              }`}
            >
              <div className="flex justify-between items-center w-full">
                <div className={`p-2 rounded-lg ${
                  isSelected 
                    ? isDistinguished ? "bg-[#00f2ff]/20 text-[#00f2ff]" : "bg-cyan-950 text-cyan-300" 
                    : isDistinguished ? "bg-cyan-950/40 text-cyan-200" : "bg-cyan-950/20 text-cyan-400"
                }`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <span className={`text-[10px] font-mono font-bold tracking-tight ${
                  isDistinguished ? "text-cyan-300" : "text-cyan-500"
                }`}>{skill.category}</span>
              </div>
              <span className={`text-[13px] font-mono font-bold transition ${
                isSelected 
                  ? isDistinguished ? "text-[#00f2ff]" : "text-cyan-300" 
                  : isDistinguished ? "text-cyan-100" : "text-gray-200"
              }`}>
                {skill.name} {isDistinguished && "✦"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Holographic HUD selected card details */}
      {selectedSkill && (
        <div className="glass-panel border-cyan-500/15 rounded-2xl p-5 bg-gradient-to-r from-cyan-950/20 to-black/40 relative overflow-hidden transition-all duration-500">
          <div className="absolute top-0 right-0 p-3 select-none pointer-events-none opacity-5 font-mono text-6xl tracking-tighter text-cyan-400">
            {selectedSkill.name.toUpperCase()}
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyan-500/10 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyan-950 text-cyan-300 border border-cyan-500/30 shadow-lg shadow-cyan-500/10">
                <selectedSkill.icon className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <h4 className="text-base font-bold text-cyan-300 font-mono tracking-tight">{selectedSkill.name}</h4>
                <p className="text-xs text-gray-400 font-mono font-semibold uppercase">{selectedSkill.category} Suite</p>
              </div>
            </div>

            {/* Proficiency visual indicator */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <span className="text-xs text-gray-400 font-mono">Proficiency Grade:</span>
                <span className="block text-cyan-400 font-mono font-bold text-sm">{selectedSkill.proficiency}%</span>
              </div>
              <div className="w-24 h-2 bg-cyan-950 border border-cyan-500/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(0,242,255,0.8)] transition-all duration-500" 
                  style={{ width: `${selectedSkill.proficiency}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="space-y-3 font-sans">
            <div>
              <span className="text-[11px] font-mono text-cyan-500 font-bold uppercase tracking-wider block mb-1">Core utilization in portfolio:</span>
              <p className="text-sm text-gray-300 font-light leading-relaxed">{selectedSkill.details}</p>
            </div>
            
            <div className="pt-2">
              <span className="text-[11px] font-mono text-cyan-500 font-bold uppercase tracking-wider block mb-1">Demonstrated Case Exercises:</span>
              <p className="text-xs text-gray-400 bg-cyan-950/20 border border-cyan-950/40 p-2.5 rounded-lg italic font-mono">
                "{selectedSkill.projectsRef}"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
