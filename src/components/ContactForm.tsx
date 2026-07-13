import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, ShieldAlert, Cpu } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    success: boolean;
    message: string;
    receivedAt?: string;
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        throw new Error("HTTP error " + res.status);
      }

      const data = await res.json();
      setSubmitResult({
        success: true,
        message: data.message || "Message processed successfully by Athul's inbox dispatcher.",
        receivedAt: data.receivedAt
      });
      // clear form on success
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (err: any) {
      console.error(err);
      setSubmitResult({
        success: false,
        message: "Network fallback triggered. Server route is offline or busy. Please email athulravi1147@gmail.com directly."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Bio details and direct communication lines */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-8 p-6 lg:p-8 rounded-3xl glass-panel border border-cyan-500/10">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-500">Contact Gateway</span>
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">Let's build <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">together.</span></h3>
          </div>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            Currently available for Software Engineering, Full Stack Web Collaborations, and Laboratory Demonstrations. Drop a line to start details!
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 group">
            <div className="p-3 rounded-xl bg-cyan-950/40 text-cyan-400 border border-cyan-950 group-hover:border-cyan-500/20 transition duration-300">
              <Mail className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-mono tracking-wider text-cyan-500 font-semibold">Primary Mail</span>
              <a href="mailto:athulravi1147@gmail.com" className="text-sm text-gray-200 hover:text-cyan-400 transition font-mono font-bold">
                athulravi1147@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="p-3 rounded-xl bg-cyan-950/40 text-cyan-400 border border-cyan-950 group-hover:border-cyan-500/20 transition duration-300">
              <Phone className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-mono tracking-wider text-cyan-500 font-semibold">Mobile Phone</span>
              <a href="tel:+917909130049" className="text-sm text-gray-200 hover:text-cyan-400 transition font-mono font-bold">
                +91 7909130049
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="p-3 rounded-xl bg-cyan-950/40 text-cyan-400 border border-cyan-950 group-hover:border-cyan-500/20 transition duration-300">
              <MapPin className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-mono tracking-wider text-cyan-500 font-semibold">Base Location</span>
              <span className="text-sm text-gray-300 font-medium">Malappuram, Kerala, India</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-cyan-950 font-mono text-[11px] text-gray-400 italic bg-cyan-950/5 p-3 rounded-xl">
          💡 "Scout and Guides Rajyapuraskar Awardee | Chief Minister's Shield Team Winner"
        </div>
      </div>

      {/* Real form handler */}
      <div className="lg:col-span-7 rounded-3xl glass-panel p-6 lg:p-8 border border-cyan-500/10 flex flex-col justify-between">
        {submitResult ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 p-8">
            {submitResult.success ? (
              <>
                <div className="w-16 h-16 rounded-full bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="w-8 h-8 text-emerald-400 animate-pulse" />
                </div>
                <h4 className="text-lg font-bold text-emerald-300 font-mono">NODE TRANSMISSION COMPLETED</h4>
                <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                  {submitResult.message}
                </p>
                {submitResult.receivedAt && (
                  <span className="block text-[10px] font-mono text-cyan-600 uppercase">
                    Received: {new Date(submitResult.receivedAt).toLocaleString()}
                  </span>
                )}
              </>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-amber-950/50 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <ShieldAlert className="w-8 h-8 text-amber-400" />
                </div>
                <h4 className="text-lg font-bold text-amber-300 font-mono">CONNECTION TIMEOUT</h4>
                <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                  {submitResult.message}
                </p>
              </>
            )}

            <button
              onClick={() => setSubmitResult(null)}
              className="mt-6 px-5 py-2 text-xs font-mono rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/30 text-cyan-300 transition cursor-pointer"
            >
              Compose New Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono font-bold text-cyan-500 uppercase tracking-widest mb-1">Your Name *</label>
                <input 
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Athul Krishnan"
                  disabled={isSubmitting}
                  className="w-full bg-[rgba(10,14,24,0.6)] border border-cyan-950 rounded-xl px-4 py-3 text-sm text-gray-200 outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold text-cyan-500 uppercase tracking-widest mb-1">Your Email *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. name@company.tech"
                  disabled={isSubmitting}
                  className="w-full bg-[rgba(10,14,24,0.6)] border border-cyan-950 rounded-xl px-4 py-3 text-sm text-gray-200 outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold text-cyan-500 uppercase tracking-widest mb-1">Company / Institution</label>
              <input 
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Academic Hub, Tech Corp"
                disabled={isSubmitting}
                className="w-full bg-[rgba(10,14,24,0.6)] border border-cyan-950 rounded-xl px-4 py-3 text-sm text-gray-200 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold text-cyan-500 uppercase tracking-widest mb-1">Message Detail *</label>
              <textarea 
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Compose message detail about your project, contract, or open roles..."
                disabled={isSubmitting}
                className="w-full bg-[rgba(10,14,24,0.6)] border border-cyan-950 rounded-xl p-4 text-sm text-gray-200 outline-none focus:border-cyan-500 resize-none font-sans"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                className="w-full py-3.5 bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-900 disabled:text-cyan-700 text-black font-extrabold text-sm rounded-xl transition shadow-lg shadow-cyan-500/10 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Cpu className="w-4 h-4 animate-spin" />
                    <span>Dispersing Packets...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Secure Submit Pipeline</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
