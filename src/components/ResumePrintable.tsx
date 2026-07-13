import React from "react";
import { Download, Award, GraduationCap, Briefcase, Mail, Phone, MapPin, CheckCircle, ExternalLink } from "lucide-react";

export default function ResumePrintable() {
  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top action block */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-cyan-950/10 border border-cyan-500/10 rounded-2xl p-4 sm:p-5 gap-4 no-print select-none">
        <div>
          <h4 className="text-sm font-bold text-cyan-300 font-mono">Dynamic Printer-friendly CV Layout</h4>
          <p className="text-xs text-gray-400">Generates a standard crisp black/white A4 grid suitable for recruiters and HR filing.</p>
        </div>
        <button
          onClick={triggerPrint}
          className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs transition duration-300 flex items-center gap-2 shadow-lg shadow-cyan-500/10 cursor-pointer"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>Save/Print PDF Copy</span>
        </button>
      </div>

      {/* The Actual CV Sheet (Styled beautifully for both dark web view and crisp print standard) */}
      <div className="bg-[#0b0f19] border border-cyan-500/10 rounded-2xl p-6 sm:p-10 text-gray-200 shadow-2xl relative overflow-hidden print:bg-white print:border-none print:text-black print:shadow-none print:p-0">
        
        {/* Subtle Cyber watermarks on web, removed on print */}
        <div className="absolute top-0 right-0 p-8 text-right font-mono text-[9px] text-cyan-500/10 uppercase select-none opacity-40 leading-relaxed no-print">
          ID: ATHUL-KRISHNAN-CS-2026<br/>
          STATUS: VERIFIED
        </div>

        {/* CV Header */}
        <div className="border-b border-cyan-500/10 pb-6 mb-6 print:border-neutral-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white print:text-black">
                ATHUL KRISHNAN
              </h2>
              <p className="text-cyan-400 font-mono font-bold text-sm uppercase tracking-wider mt-1 print:text-neutral-700">
                MSc Computer Science Graduate • Lab Demonstrator
              </p>
            </div>
            
            {/* Quick coordinates */}
            <div className="font-mono text-xs space-y-1.5 text-gray-400 print:text-neutral-600">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-500 shrink-0 print:text-neutral-500" />
                <a href="mailto:athulravi1147@gmail.com" className="hover:text-cyan-400 print:text-neutral-800">
                  athulravi1147@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-500 shrink-0 print:text-neutral-500" />
                <a href="tel:+917909130049" className="hover:text-cyan-400 print:text-neutral-800">
                  +91 7909130049
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-500 shrink-0 print:text-neutral-500" />
                <span>Malappuram, Kerala, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Objective Statement Section */}
        <div className="mb-8">
          <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-500 uppercase mb-2.5 print:text-neutral-800 print:font-extrabold pb-1 print:border-b print:border-neutral-200">
            Professional Profile & Objective
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed font-light print:text-neutral-700">
            Highly motivated and structured Computer Science professional holding an MSc in Computer Science. Seeking an engineering or technical role in a forward-thinking organization that provides diverse opportunities to expand skills, develop knowledge, and work towards long-term objectives. Over 1 year of practical educational mentorship experience bridging academic programming theory (algorithms, db design) with applied hands-on configurations.
          </p>
        </div>

        {/* Two column grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Main timeline and journey elements */}
          <div className="md:col-span-8 space-y-8">
            
            {/* Experience Section */}
            <div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-500 uppercase mb-4 print:text-neutral-800 print:font-extrabold pb-1 print:border-b print:border-neutral-200">
                Professional Journey
              </h3>
              
              <div className="space-y-6">
                <div className="relative pl-5 border-l border-cyan-500/20 print:border-neutral-300">
                  <div className="absolute w-2 h-2 rounded-full bg-cyan-400 -left-[4.5px] top-1.5 print:bg-neutral-500"></div>
                  <span className="block font-mono text-[10px] text-cyan-400 uppercase tracking-widest print:text-neutral-600 font-bold">2025 – Present</span>
                  <h4 className="text-base font-bold text-white mt-0.5 print:text-black">Lab Demonstrator</h4>
                  <p className="text-xs text-gray-400 font-medium print:text-neutral-600">KMCT Institute of Technology and Management, Kuttippuram</p>
                  <ul className="text-xs text-gray-400 mt-2.5 space-y-1.5 list-disc pl-4 print:text-neutral-700">
                    <li>Instruct and guide multiple batches of computer science students in laboratory concepts.</li>
                    <li>Conduct hands-on training sessions in Python algorithms, database queries (SQL), and C programming syntax.</li>
                    <li>Configure lab server clusters, local networking layers, and computer system hardware terminals.</li>
                    <li>Analyze, debug, and grade student laboratory code submissions, highlighting optimizations.</li>
                  </ul>
                </div>

                <div className="relative pl-5 border-l border-cyan-500/20 print:border-neutral-300">
                  <div className="absolute w-2 h-2 rounded-full bg-cyan-400 -left-[4.5px] top-1.5 print:bg-neutral-500"></div>
                  <span className="block font-mono text-[10px] text-cyan-400 uppercase tracking-widest print:text-neutral-600 font-bold">2025</span>
                  <h4 className="text-base font-bold text-white mt-0.5 print:text-black">IT Fest Overall Convenor</h4>
                  <p className="text-xs text-gray-400 font-medium print:text-neutral-600">Calicut University Campus Fest "INSIGHT'25"</p>
                  <ul className="text-xs text-gray-400 mt-2.5 space-y-1.5 list-disc pl-4 print:text-neutral-700">
                    <li>Administrated logistics, sponsorship frameworks, and coordination committees for state-wide entries.</li>
                    <li>Structured, tested, and implemented inter-collegiate backend code challenges and evaluation frameworks.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Academic Credentials */}
            <div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-500 uppercase mb-4 print:text-neutral-800 print:font-extrabold pb-1 print:border-b print:border-neutral-200">
                Education Track
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-white print:text-black">Postgraduate — MSc Computer Science</h4>
                    <span className="text-xs text-gray-400 print:text-neutral-600">University of Calicut • Applied Algorithms & Systems Core</span>
                  </div>
                  <span className="font-mono text-xs text-cyan-400 print:text-neutral-600 font-bold">2022 – 2024</span>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-white print:text-black">Undergraduate — BSc Computer Science</h4>
                    <span className="text-xs text-gray-400 print:text-neutral-600">LBS Model Degree College • Systems Foundations</span>
                  </div>
                  <span className="font-mono text-xs text-gray-500 print:text-neutral-600 font-bold">2019 – 2022</span>
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar - competencies and laurels */}
          <div className="md:col-span-4 space-y-8">
            
            {/* Hard core tools */}
            <div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-500 uppercase mb-4 print:text-neutral-800 print:font-extrabold pb-1 print:border-b print:border-neutral-300">
                Skills Stack
              </h3>
              <div className="flex flex-wrap gap-1.5 print:block print:space-y-1">
                {["Python", "JavaScript", "SQL", "C Language", "Web Development", "MS Office", "Team Leadership", "Problem Solving"].map((tag) => (
                  <span 
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-cyan-950/40 text-cyan-300 border border-cyan-800/25 print:bg-none print:border-none print:text-neutral-800 print:p-0 print:block print:after:content-[',_'] print:last:after:content-[''] font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Special Honors */}
            <div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-500 uppercase mb-4 print:text-neutral-800 print:font-extrabold pb-1 print:border-b print:border-neutral-300">
                Laurels & Awards
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-2.5 text-xs text-gray-300 print:text-neutral-800">
                  <Award className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0 print:text-neutral-600" />
                  <div>
                    <strong className="block font-semibold text-white print:text-neutral-900">Rajyapuraskar Awardee</strong>
                    <span className="text-[10px] text-gray-500 print:text-neutral-500">Scouts and Guides Rajya Puraskar</span>
                    <p className="text-[11px] text-gray-400 leading-relaxed mt-1 print:text-neutral-600">The prestigious State-level Scouts and Guides Award conferred for outstanding community leadership, values, and civic service.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-gray-300 print:text-neutral-800">
                  <Award className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0 print:text-neutral-600" />
                  <div>
                    <strong className="block font-semibold text-white print:text-neutral-900">Chief Minister's Shield</strong>
                    <span className="text-[10px] text-gray-500 print:text-neutral-500">CM Shield Winner</span>
                    <p className="text-[11px] text-gray-400 leading-relaxed mt-1 print:text-neutral-600">Demonstrated excellent cooperative team execution and management competence in state competition formats.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-cyan-500 uppercase mb-4 print:text-neutral-800 print:font-extrabold pb-1 print:border-b print:border-neutral-300">
                General Profile
              </h3>
              <div className="text-xs space-y-2 text-gray-400 print:text-neutral-700 font-mono">
                <div>
                  <span className="block text-[10px] text-cyan-500 uppercase font-semibold">Nationality</span>
                  <span className="text-gray-300 print:text-neutral-800">Indian</span>
                </div>
                <div>
                  <span className="block text-[10px] text-cyan-500 uppercase font-semibold">Languages</span>
                  <span className="text-gray-300 print:text-neutral-800">English, Malayalam</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer print declaration */}
        <div className="mt-12 pt-6 border-t border-cyan-500/10 text-center text-[10px] font-mono text-gray-500 uppercase tracking-widest print:text-neutral-500 print:border-neutral-200">
          I hereby declare that all information presented in this dossier is correct and valid as of 2026.
        </div>

      </div>
    </div>
  );
}
