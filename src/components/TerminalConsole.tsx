import React, { useState, useRef, useEffect } from "react";
import { Terminal, ArrowRight, CornerDownLeft, Trash2, Cpu, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { TerminalLine } from "../types";

export default function TerminalConsole() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: "1", type: "system", text: "ATHUL_KRISHNAN_CORE_VM [v2026.6.7-LTS]" },
    { id: "2", type: "system", text: "System identity verified. Session established." },
    { id: "3", type: "success", text: "Type 'help' to examine available commands, or click the quick-run chips below." },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleCommand = async (commandText: string) => {
    const trimmed = commandText.trim();
    if (!trimmed) return;

    // Append user input
    const userLineId = Date.now().toString() + "-user";
    setLines((prev) => [
      ...prev,
      { id: userLineId, type: "input", text: `root@athul.dev:~# ${trimmed}` },
    ]);

    const parts = trimmed.split(" ");
    const primaryCmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(" ");

    setIsProcessing(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 350));

    let responseLines: TerminalLine[] = [];

    switch (primaryCmd) {
      case "help":
        responseLines = [
          { id: "h1", type: "system", text: "--- AVAILABLE TERMINAL INTERFACE COMMANDS ---" },
          { id: "h2", type: "success", text: "  about         - View Athul's primary career overview & objective" },
          { id: "h3", type: "success", text: "  skills        - Scan core language proficiencies & tool stacks" },
          { id: "h4", type: "success", text: "  experience    - Print active/historical job roles & tasks" },
          { id: "h5", type: "success", text: "  awards        - Show special achievements & accolades" },
          { id: "h6", type: "success", text: "  contact       - Fetch active communication channels" },
          { id: "h7", type: "success", text: "  clear         - Wipe the terminal output stack buffer" },
          { id: "h8", type: "success", text: "  ai <prompt>   - Ask Gemini AI anything about Athul's suitability" },
          { id: "h9", type: "system", text: "----------------------------------------------" },
        ];
        break;

      case "about":
        responseLines = [
          { id: "a1", type: "success", text: "OBJECTIVE STATEMENT:" },
          { id: "a2", type: "output", text: "To secure a position in a forward-thinking organization that provides diverse opportunities to expand skills, develop knowledge, and contribute towards long-term organizational and personal growth goals." },
          { id: "a3", type: "output", text: "Highly structured. Adept at bridging dense academic Computer Science concepts (algorithms, normalization) with active laboratory setups and developer codebases." },
        ];
        break;

      case "skills":
        responseLines = [
          { id: "s1", type: "success", text: "TECHNICAL ARSENAL COMPILED:" },
          { id: "s2", type: "output", text: "• PYTHON      - Core automation, scripts, visual models [Highly Proficient]" },
          { id: "s3", type: "output", text: "• JAVASCRIPT  - Full Stack React, Node, Web Architectures [Highly Proficient]" },
          { id: "s4", type: "output", text: "• SQL         - Queries, relational design, database structures" },
          { id: "s5", type: "output", text: "• C LANGUAGE  - Assembly logic, low-level algorithms, structure" },
          { id: "s6", type: "output", text: "• WEB DEV     - HTML, CSS, Tailwind styling, full-stack micro-flows" },
          { id: "s7", type: "output", text: "• SOFT SKILLS - Team Leadership, Problem Solving, Academic Mentorship" },
        ];
        break;

      case "experience":
        responseLines = [
          { id: "e1", type: "success", text: "PROFESSIONAL CAREER PATHWAY:" },
          { id: "e2", type: "output", text: "1. [2025 - Present] LAB DEMONSTRATOR | KMCT ITM, Kuttippuram" },
          { id: "e3", type: "output", text: "   Instructing undergrads on laboratory algorithms, relational queries, and systems configurations." },
          { id: "e4", type: "output", text: "2. [2025] IT FEST CONVENOR | INSIGHT'25, Calicut University Campus" },
          { id: "e5", type: "output", text: "   Coordinated entire inter-collegiate infrastructure, logistics, and technical coding event frameworks." },
          { id: "e6", type: "output", text: "3. [2019 - 2022] BSc COMPUTER SCIENCE | LBS Model Degree College" },
          { id: "e7", type: "output", text: "   Formed foundational knowledge in systems programming, discrete mathematics, and database management." },
        ];
        break;

      case "awards":
        responseLines = [
          { id: "aw1", type: "success", text: "DISTINGUISHED ACCOLADES:" },
          { id: "aw2", type: "output", text: "• SCOUTS AND GUIDES RAJYAPURASKAR AWARD" },
          { id: "aw3", type: "output", text: "  A highly esteemed State-level award recognizing outstanding resilience, civic values, leadership, and community service." },
          { id: "aw4", type: "output", text: "• CHIEF MINISTER'S SHIELD (CM SHIELD) WINNER" },
          { id: "aw5", type: "output", text: "  Demonstrated elite team command and execution under state-wide competitive parameters." },
        ];
        break;

      case "contact":
        responseLines = [
          { id: "c1", type: "success", text: "COMMUNICATION NODE DETAILS:" },
          { id: "c2", type: "output", text: "• Phone:     +91 7909130049" },
          { id: "c3", type: "output", text: "• Email:     athulravi1147@gmail.com" },
          { id: "c4", type: "output", text: "• Location:  Malappuram, Kerala, India" },
          { id: "c5", type: "success", text: "Feel free to initiate direct inquiries for remote, or hire for physical roles." },
        ];
        break;

      case "clear":
        setLines([]);
        setIsProcessing(false);
        return;

      case "ai":
        if (!args.trim()) {
          responseLines = [
            { id: "ai_err", type: "error", text: "Error: AI command requires prompt argument. Syntax: 'ai [question about Athul]'" }
          ];
          break;
        }

        try {
          // Connect to backend Gemini route
          const fetchRes = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: args }),
          });

          if (!fetchRes.ok) {
            throw new Error(`HTTP error ${fetchRes.status}`);
          }

          const resData = await fetchRes.json();
          responseLines = [
            { id: "ai_s", type: "success", text: "ATHUL_AI RESPONSE:" },
            { id: "ai_res", type: "output", text: resData.text }
          ];
        } catch (err: any) {
          responseLines = [
            { id: "ai_e", type: "error", text: "Failure connecting to simulated server node. Offline fallback engaged." },
            { id: "ai_fallback", type: "output", text: "Athul is highly capable in Python, JavaScript, and databases. Standard email represents the fastest pipeline: athulravi1147@gmail.com" }
          ];
        }
        break;

      default:
        responseLines = [
          { id: "err1", type: "error", text: `Unknown command: '${primaryCmd}'.` },
          { id: "err2", type: "system", text: "Type 'help' to list available command pipelines." }
        ];
        break;
    }

    setLines((prev) => [
      ...prev,
      ...responseLines.map((l) => ({ ...l, id: l.id + "-" + Date.now().toString() })),
    ]);
    setIsProcessing(false);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const curr = inputVal;
    if (!curr.trim()) return;
    setInputVal("");
    await handleCommand(curr);
  };

  const executeQuickChip = async (cmd: string) => {
    focusInput();
    await handleCommand(cmd);
  };

  return (
    <div className="flex flex-col h-[480px] w-full rounded-2xl overflow-hidden glass-panel border border-[rgba(0,242,255,0.15)] shadow-2xl">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-5 py-3 bg-[rgba(8,12,24,0.7)] border-b border-[rgba(0,242,255,0.1)]">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono tracking-wider text-cyan-200">bash init - root@athul_dev</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-500/80"></div>
        </div>
      </div>

      {/* Output Console Buffer */}
      <div 
        onClick={focusInput}
        ref={scrollRef}
        className="flex-1 p-5 overflow-y-auto font-mono text-sm space-y-2 bg-[rgba(4,6,12,0.92)] text-gray-200 cursor-text"
      >
        {lines.map((line) => (
          <div key={line.id} className="leading-relaxed whitespace-pre-wrap">
            {line.type === "input" && (
              <span className="text-cyan-400">{line.text}</span>
            )}
            {line.type === "error" && (
              <span className="text-red-400 font-bold">✖ {line.text}</span>
            )}
            {line.type === "success" && (
              <span className="text-emerald-400 font-semibold">{line.text}</span>
            )}
            {line.type === "system" && (
              <span className="text-indigo-400 font-semibold">{line.text}</span>
            )}
            {line.type === "output" && (
              <span className="text-gray-300 pl-2">{line.text}</span>
            )}
          </div>
        ))}
        {isProcessing && (
          <div className="flex items-center gap-2 text-cyan-400 text-xs">
            <Cpu className="w-3.5 h-3.5 animate-spin" />
            <span>Compiling query response...</span>
          </div>
        )}
      </div>

      {/* Clickable Quick Command Chips */}
      <div className="px-4 py-2 bg-[rgba(5,7,15,0.9)] flex flex-wrap gap-2 border-t border-[rgba(0,242,255,0.06)] overflow-x-auto no-print">
        <button 
          onClick={() => executeQuickChip("about")}
          className="text-[11px] font-mono px-2.5 py-1 rounded bg-[rgba(0,242,255,0.04)] text-cyan-300 border border-[rgba(0,242,255,0.15)] hover:bg-[rgba(0,242,255,0.1)] hover:border-cyan-400 transition cursor-pointer"
        >
          about
        </button>
        <button 
          onClick={() => executeQuickChip("skills")}
          className="text-[11px] font-mono px-2.5 py-1 rounded bg-[rgba(0,242,255,0.04)] text-cyan-300 border border-[rgba(0,242,255,0.15)] hover:bg-[rgba(0,242,255,0.1)] hover:border-cyan-400 transition cursor-pointer"
        >
          skills
        </button>
        <button 
          onClick={() => executeQuickChip("experience")}
          className="text-[11px] font-mono px-2.5 py-1 rounded bg-[rgba(0,242,255,0.04)] text-cyan-300 border border-[rgba(0,242,255,0.15)] hover:bg-[rgba(0,242,255,0.1)] hover:border-cyan-400 transition cursor-pointer"
        >
          experience
        </button>
        <button 
          onClick={() => executeQuickChip("awards")}
          className="text-[11px] font-mono px-2.5 py-1 rounded bg-[rgba(0,242,255,0.04)] text-cyan-300 border border-[rgba(0,242,255,0.15)] hover:bg-[rgba(0,242,255,0.1)] hover:border-cyan-400 transition cursor-pointer"
        >
          awards
        </button>
        <button 
          onClick={() => executeQuickChip("ai Why hire Athul Krishnan as a developer?")}
          className="text-[11px] font-mono px-2.5 py-1 rounded bg-[rgba(168,85,247,0.06)] text-purple-300 border border-purple-500/20 hover:bg-purple-500/10 hover:border-purple-400 flex items-center gap-1 transition cursor-pointer"
        >
          <Sparkles className="w-2.5 h-2.5 text-purple-400" />
          ai: why hire Athul?
        </button>
      </div>

      {/* Input Console Bar */}
      <form 
        onSubmit={handleFormSubmit}
        className="flex items-center px-4 py-3 bg-[rgba(10,14,30,0.95)] border-t border-[rgba(0,242,255,0.1)] gap-2 no-print"
      >
        <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0" />
        <input 
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type command ('help', 'experience', 'ai can you relocate?')..."
          className="flex-1 bg-transparent border-0 outline-none font-mono text-sm text-cyan-200 placeholder-gray-500 caret-cyan-400"
          disabled={isProcessing}
        />
        <button 
          type="submit" 
          disabled={isProcessing}
          className="p-1 px-3 text-xs font-mono bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 rounded flex items-center gap-1.5 transition cursor-pointer"
        >
          <span className="hidden sm:inline">Submit</span>
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
