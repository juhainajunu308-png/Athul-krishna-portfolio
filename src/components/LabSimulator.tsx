import React, { useState } from "react";
import { Play, Database, FileCode, Landmark, RefreshCw, Layers, CheckCircle2, Sliders } from "lucide-react";

export default function LabSimulator() {
  const [activeTab, setActiveTab] = useState<"SQL" | "Python" | "C">("SQL");
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [exercisePassed, setExercisePassed] = useState(false);

  // SQL parameters
  const [sqlQuery, setSqlQuery] = useState("SELECT name, score, gpa FROM students WHERE score >= 85 AND gpa > 3.5;");
  
  // Python parameters
  const [learningRate, setLearningRate] = useState(0.01);
  const [epochs, setEpochs] = useState(20);

  // C Parameters
  const [bytesToAllocate, setBytesToAllocate] = useState(32);

  const runSqlCode = () => {
    setIsRunning(true);
    setTerminalOutput(["CONNECTING TO postgres://kmct_itm_lab:*****@localhost:5432/cs_department...", "Authenticating...", "DB session active.", "[SQL QUERY RECEIVED]: " + sqlQuery]);

    setTimeout(() => {
      if (sqlQuery.toLowerCase().includes("select") && sqlQuery.toLowerCase().includes("score")) {
        setTerminalOutput((prev) => [
          ...prev,
          "EXPLAIN plan generated. Cost calculations done.",
          "Executing index scan on index_gpa_score...",
          "Retrieve records matching criteria:",
          "| ID   | NAME             | SCORE | GPA  | STATUS    |",
          "| 104  | Gokul Vishnu     | 92    | 3.82 | COMPLETED |",
          "| 109  | Fathima R.       | 88    | 3.90 | COMPLETED |",
          "| 112  | Rahul Dev        | 95    | 3.75 | COMPLETED |",
          "--------------------------------------------------",
          "Query completed successfully. (3 rows retrieved, Execution time: 4.12ms)",
          "SUCCESS: Query correctly filtered target students! "
        ]);
        setExercisePassed(true);
      } else {
        setTerminalOutput((prev) => [
          ...prev,
          "Query syntax parsed successfully, but query failed to filter results properly.",
          "Check WHERE parameters. Ensure 'score >= 85' or target requirements are satisfied.",
          "No records returned.",
          "WARNING: Criteria verification failed."
        ]);
        setExercisePassed(false);
      }
      setIsRunning(false);
    }, 1200);
  };

  const runPythonCode = () => {
    setIsRunning(true);
    setTerminalOutput(["Initializing scientific compiler...", "Importing numpy as np...", "Initializing Feed-Forward Neural Network Structure [3 -> 5 -> 1]", `Training Hyperparameters: Rate=${learningRate}, Target_Epochs=${epochs}`, "COMMENCING BACKPROPAGATION ITERATIONS:"]);

    let logs: string[] = [];
    setTimeout(() => {
      // simulate training stages
      const totalEpochs = epochs;
      let loss = 0.8421;
      
      for (let i = 1; i <= totalEpochs; i++) {
        if (i === 1 || i === Math.floor(totalEpochs / 4) || i === Math.floor(totalEpochs / 2) || i === Math.floor(totalEpochs * 0.75) || i === totalEpochs) {
          loss = Math.max(0.01, loss - (learningRate * (loss * 12)));
          logs.push(`  [Epoch ${String(i).padStart(2, "0")}/${totalEpochs}]  --> MSE Loss: ${loss.toFixed(4)} | Training Accuracy: ${(100 - (loss * 100)).toFixed(2)}%`);
        }
      }

      setTerminalOutput((prev) => [
        ...prev,
        ...logs,
        "STABILIZING HYPERPLANES...",
        "Model training completed.",
        `FINAL MODEL ACCURACY: ${(100 - (loss * 100)).toFixed(2)}% | MSE Final: ${loss.toFixed(4)}`,
        "Matrix coefficients saved to parameters.bin",
        loss < 0.2 
          ? "SUCCESS: Neural Network correctly fitted! Loss converges below threshold."
          : "WARNING: High loss remaining. Increase epochs or learning rate to settle vectors."
      ]);
      setExercisePassed(loss < 0.2);
      setIsRunning(false);
    }, 1400);
  };

  const runCCode = () => {
    setIsRunning(true);
    setTerminalOutput(["Loading GCC toolchain...", "Analyzing c_memory_alloc.c code structure...", "Compiling binary standard C-2026 guidelines...", "EXECUTION LOG:"]);

    setTimeout(() => {
      const baseAddress = 0x7ffd23c140;
      const computedHex = baseAddress.toString(16).toUpperCase();
      const endHex = (baseAddress + bytesToAllocate).toString(16).toUpperCase();

      setTerminalOutput((prev) => [
        ...prev,
        `  *ptr = malloc(${bytesToAllocate} * sizeof(char));`,
        `  Allocated core byte buffer size: ${bytesToAllocate} chars`,
        `  PTR Heap Allocation Address: 0x${computedHex}`,
        "  Writing sequence: ['A', 'K', 'R', 'I', 'S', 'H', ...]",
        `  Buffer boundary address limits: [0x${computedHex} - 0x${endHex}]`,
        `  Memory block status verified: pristine (0x00 padded)`,
        "  free(ptr);",
        "  Memory space safely recycled to operating system tables.",
        "SUCCESS: Heap allocated and freed successfully with zero memory leak."
      ]);
      setExercisePassed(true);
      setIsRunning(false);
    }, 1100);
  };

  const executeCode = () => {
    setExercisePassed(false);
    if (activeTab === "SQL") runSqlCode();
    else if (activeTab === "Python") runPythonCode();
    else if (activeTab === "C") runCCode();
  };

  const resetSimulator = () => {
    setTerminalOutput([]);
    setExercisePassed(false);
    if (activeTab === "SQL") {
      setSqlQuery("SELECT name, score, gpa FROM students WHERE score >= 85 AND gpa > 3.5;");
    } else if (activeTab === "Python") {
      setLearningRate(0.01);
      setEpochs(20);
    } else {
      setBytesToAllocate(32);
    }
  };

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden glass-panel border border-cyan-500/10 shadow-xl bg-[rgba(8,12,24,0.3)]">
      {/* Tab select bar */}
      <div className="flex justify-between items-center px-4 bg-[rgba(5,7,15,0.8)] border-b border-cyan-500/10 py-2">
        <div className="flex gap-2">
          <button 
            onClick={() => { setActiveTab("SQL"); resetSimulator(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === "SQL" 
                ? "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30" 
                : "text-gray-400 hover:text-cyan-200"
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>SQL_Table.db</span>
          </button>
          <button 
            onClick={() => { setActiveTab("Python"); resetSimulator(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === "Python" 
                ? "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30" 
                : "text-gray-400 hover:text-cyan-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Neural_Net.py</span>
          </button>
          <button 
            onClick={() => { setActiveTab("C"); resetSimulator(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === "C" 
                ? "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30" 
                : "text-gray-400 hover:text-cyan-200"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Memory.c</span>
          </button>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span className="text-[10px] font-mono text-cyan-400 tracking-wider">SANDBOX ENGINE</span>
        </div>
      </div>

      {/* Control panel and Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 lg:p-5 flex-1 min-h-0">
        
        {/* Editor controls or code display */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex-1 bg-[rgba(3,5,10,0.85)] border border-cyan-950 rounded-xl p-4 flex flex-col justify-between font-mono text-xs">
            
            {/* Editor Label */}
            <div className="flex items-center justify-between border-b border-cyan-950 pb-2.5 mb-2.5 text-gray-400">
              <span className="text-cyan-400 font-bold tracking-tight">Active IDE Input</span>
              <span>UTF-8 standard</span>
            </div>

            {/* Config Inputs by Tab */}
            {activeTab === "SQL" && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-gray-500 italic mb-2.5 text-[11px] leading-relaxed">
                    # Instruct students to select high-performing students using subclauses:
                  </p>
                  <textarea 
                    value={sqlQuery}
                    onChange={(e) => setSqlQuery(e.target.value)}
                    className="w-full h-24 bg-black/60 border border-cyan-950 p-2.5 rounded text-cyan-300 outline-none focus:border-cyan-500 text-xs font-mono resize-none"
                  />
                </div>
                <div className="text-[11px] text-gray-400 bg-cyan-950/20 border border-cyan-900/30 p-2.5 rounded leading-relaxed">
                  <span className="text-cyan-300 font-bold font-mono">SQL Lab Objective:</span> Edit the SELECT query to return students where `score` is higher than N score values and list attributes.
                </div>
              </div>
            )}

            {activeTab === "Python" && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <p className="text-gray-500 italic text-[11px] leading-relaxed"># Tweak backpropagation learning rate and weights iteration limits:</p>
                  
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-gray-400">Learning Rate: <span className="text-cyan-300 font-bold">{learningRate}</span></span>
                    </div>
                    <input 
                      type="range"
                      min="0.001"
                      max="0.1"
                      step="0.005"
                      value={learningRate}
                      onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-gray-400">Gradient Epochs: <span className="text-cyan-300 font-bold">{epochs}</span></span>
                    </div>
                    <input 
                      type="range"
                      min="10"
                      max="100"
                      step="5"
                      value={epochs}
                      onChange={(e) => setEpochs(parseInt(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="text-[11px] text-gray-400 bg-cyan-950/20 border border-cyan-900/30 p-2.5 rounded leading-relaxed">
                  <span className="text-cyan-300 font-bold font-mono">Python ML Objective:</span> Configure learning weights and training cycles to converge error loss values under target thresholds.
                </div>
              </div>
            )}

            {activeTab === "C" && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-gray-500 italic mb-2.5 text-[11px] leading-relaxed"># Demostrate direct pointer logic memory arrays:</p>
                  
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-gray-400">Allocate Character Bytes: <span className="text-cyan-300 font-bold">{bytesToAllocate} chars</span></span>
                      </div>
                      <input 
                        type="range"
                        min="8"
                        max="128"
                        step="8"
                        value={bytesToAllocate}
                        onChange={(e) => setBytesToAllocate(parseInt(e.target.value))}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-gray-400 bg-cyan-950/20 border border-cyan-900/30 p-2.5 rounded leading-relaxed">
                  <span className="text-cyan-300 font-bold font-mono">Pointer Alloc Objective:</span> Demonstrate standard char array sizes in dynamic heap stack and verify boundary registers.
                </div>
              </div>
            )}

            {/* Run Button Layout */}
            <div className="flex gap-2.5 border-t border-cyan-950 pt-3 mt-3">
              <button
                onClick={executeCode}
                disabled={isRunning}
                className="flex-1 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-900 text-black font-semibold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/10"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>{isRunning ? "Compiling..." : "Run Simulator"}</span>
              </button>
              <button
                onClick={resetSimulator}
                disabled={isRunning}
                className="px-3 rounded-lg bg-transparent hover:bg-cyan-950/30 border border-cyan-800/20 hover:border-cyan-500/30 text-cyan-400 text-xs transition cursor-pointer"
                title="Reset simulation parameters"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRunning ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Output console logs */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-black/80 border border-cyan-950 rounded-xl p-4 font-mono text-xs text-gray-300 flex flex-col h-[280px] lg:h-auto overflow-hidden">
            <div className="flex items-center justify-between border-b border-cyan-950 pb-2.5 mb-2.5">
              <span className="text-gray-500 text-[11px] tracking-wider uppercase">Sandbox Output Registers</span>
              {exercisePassed && (
                <span className="px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800/30 font-bold text-[10px] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>CRITERIA PASSED</span>
                </span>
              )}
            </div>
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-2">
              {terminalOutput.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-600 italic">
                  <span>No execution active. Modify variables and click 'Run Simulator' above to view compilation steps and telemetry logs.</span>
                </div>
              ) : (
                terminalOutput.map((log, index) => (
                  <div key={index} className="leading-relaxed whitespace-pre-wrap">
                    {log.startsWith("SUCCESS") ? (
                      <span className="text-emerald-400 font-bold">✓ {log}</span>
                    ) : log.startsWith("WARNING") ? (
                      <span className="text-yellow-400 font-bold">⚠ {log}</span>
                    ) : log.startsWith("[SQL") || log.startsWith("Training") || log.startsWith("  *ptr") ? (
                      <span className="text-cyan-400 font-semibold">{log}</span>
                    ) : (
                      <span className="text-gray-300 font-mono">{log}</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
