import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquareCode, BadgeAlert, Plus, RotateCcw } from "lucide-react";
import { ChatMessage } from "../types";

export default function AiAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      content: "Hello! I am Athul's AI Representative, powered by Gemini. Ask me anything about Athul Krishnan's technical skillset, academic background, coordinates, leadership traits, or availability!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: "u-" + Date.now().toString(),
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // package chat history
      const history = messages
        .filter((msg) => msg.id !== "init")
        .map((msg) => ({
          role: msg.role,
          content: msg.content
        }))
        .slice(-6); // pass the last 6 messages for context

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
      });

      if (!response.ok) {
        throw new Error("API responded with an issue");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: "m-" + Date.now().toString(),
          role: "assistant",
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: "err-" + Date.now().toString(),
          role: "system",
          content: "System connection issue. Fallback database indicates: Athul's official coordinates represent the most direct communication line. Phone: +91 7909130049 | Email: athulravi1147@gmail.com.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([
      {
        id: "init",
        role: "assistant",
        content: "Reset completed. Hello! I am Athul's AI Representative. Send any questions about his skill competency, experience as a Demonstrator, location, or Scouts Rajyapuraskar honors!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const promptChips = [
    "What computer languages are Athul’s core specialty?",
    "Tell me about IT Fest INSIGHT'25 details",
    "Why hire Athul as a software/systems engineer?",
    "Where is on-site relocation acceptable?"
  ];

  return (
    <div className="flex flex-col h-[520px] rounded-2xl overflow-hidden glass-panel border border-violet-500/15 shadow-2xl">
      {/* AI Assistant Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-[rgba(15,10,30,0.6)] border-b border-purple-500/15">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-violet-950/80 border border-violet-400/40 flex items-center justify-center text-violet-400">
              <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#050510]"></div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold tracking-tight text-purple-100">Athul AI Representative</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-950/70 text-purple-300 border border-purple-800/40 uppercase tracking-widest">Active</span>
            </div>
            <span className="text-xs text-gray-400 font-light">Gemini 3.5 Virtual Port</span>
          </div>
        </div>

        <button 
          onClick={resetChat}
          title="Reset conversation history"
          className="p-1.5 text-gray-400 hover:text-purple-300 hover:bg-purple-950/30 rounded-lg border border-transparent hover:border-purple-800/35 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div 
        ref={scrollRef}
        className="flex-1 p-6 overflow-y-auto space-y-4 bg-[rgba(6,3,15,0.94)]"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div 
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === "user" 
                  ? "bg-violet-600/90 text-white rounded-br-none shadow-[0_4px_12px_rgba(124,58,237,0.3)]" 
                  : msg.role === "system"
                  ? "bg-amber-950/20 text-amber-200 border border-amber-900/40"
                  : "bg-[rgba(40,30,60,0.4)] border border-violet-900/30 text-gray-200 rounded-bl-none"
              }`}
            >
              {/* Message Role Badging */}
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1.5 mb-1 text-[10px] uppercase font-mono text-purple-300 font-bold">
                  <MessageSquareCode className="w-3.5 h-3.5" />
                  <span>Virtual Agent</span>
                </div>
              )}
              {msg.role === "system" && (
                <div className="flex items-center gap-1.5 mb-1 text-[10px] uppercase font-mono text-amber-400 font-bold">
                  <BadgeAlert className="w-3.5 h-3.5" />
                  <span>System Fallback Triggered</span>
                </div>
              )}
              
              <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              
              <span className="block text-[9px] text-right text-gray-500 mt-1.5 font-mono">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[rgba(40,30,60,0.4)] border border-violet-950/40 rounded-2xl rounded-bl-none px-4 py-3 text-sm flex items-center gap-2 text-purple-300">
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[11px] font-mono text-purple-400 ml-1">AI Agent is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Pre-Loaded Quick Ask Prompt Chips */}
      <div className="px-5 py-2.5 bg-[rgba(8,5,20,0.9)] flex flex-wrap gap-1.5 border-t border-purple-950/40 overflow-x-auto no-print">
        {promptChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(chip)}
            disabled={isLoading}
            className="text-[11px] font-sans px-2.5 py-1 rounded-full bg-violet-950/20 text-purple-200 border border-violet-900/30 hover:bg-violet-950/40 hover:border-purple-500/40 transition cursor-pointer text-left truncate max-w-full"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Typing Form Area */}
      <form 
        onSubmit={handleFormSubmit}
        className="p-4 bg-[rgba(5,3,12,0.98)] border-t border-purple-500/15 flex items-center gap-2 no-print"
      >
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about Athul..."
          className="flex-1 bg-[rgba(15,10,30,0.5)] border border-purple-900/30 rounded-xl px-4 py-2.5 text-sm text-purple-100 placeholder-purple-800 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
          disabled={isLoading}
        />
        <button 
          type="submit"
          disabled={isLoading || !input.trim()}
          className="p-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900/30 text-white rounded-xl transition flex items-center justify-center shrink-0 shadow-lg hover:shadow-purple-500/20 disabled:shadow-none cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
