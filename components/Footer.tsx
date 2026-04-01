import { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <footer className="bg-defender-black pt-24 pb-12 px-6 border-t border-white/10 relative z-20 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <div className="font-orbitron font-bold text-3xl tracking-widest text-defender-bronze uppercase flex items-center gap-2">
              <span>DEFENDER</span>
              <span>90</span>
            </div>
            <p className="font-rajdhani text-white/70 leading-relaxed font-light text-lg">
              <strong className="font-bold text-white">Maurice Wilks' vision:</strong> Where rugged capability and modern luxury collide. The Defender is the ultimate expression of this philosophy.
            </p>
          </div>

          {/* Explore Column */}
          <div className="flex flex-col gap-6 lg:pl-8">
            <h4 className="font-orbitron text-defender-bronze uppercase tracking-widest text-lg font-bold">Explore</h4>
            <ul className="flex flex-col gap-4 font-rajdhani text-white/80 text-lg tracking-wide">
              {["Models", "Heritage", "Technology", "Capability"].map((item) => (
                <li key={item}>
                  <a href="#" className="inline-block hover:text-defender-bronze hover:translate-x-2 transition-all duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-orbitron text-defender-bronze uppercase tracking-widest text-lg font-bold">Support</h4>
            <ul className="flex flex-col gap-4 font-rajdhani text-white/80 text-lg tracking-wide">
              {["Contact", "Dealers", "Service", "Press"].map((item) => (
                <li key={item}>
                  <a href="#" className="inline-block hover:text-defender-bronze hover:translate-x-2 transition-all duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-orbitron text-defender-bronze uppercase tracking-widest text-lg font-bold">Stay Updated</h4>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-transparent border-b border-white/20 font-rajdhani text-white px-0 py-3 focus:outline-none focus:border-defender-bronze transition-colors duration-300 placeholder:text-white/30 text-lg"
              />
              <motion.button 
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-defender-bronze text-white font-orbitron font-bold uppercase tracking-widest py-4 px-6 mt-4 hover:bg-white hover:text-defender-black transition-all duration-300 w-full sm:w-auto disabled:opacity-50"
              >
                {status === "loading" ? "Subscribing..." : status === "success" ? "Subscribed!" : "Subscribe"}
              </motion.button>
              {status === "error" && (
                <p className="text-red-500 text-xs mt-1">Subscription failed. Try again.</p>
              )}
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-rajdhani text-white/40 tracking-widest text-sm">
            © 2026 Land Rover | Crafted with obsession.
          </p>
          <div className="flex gap-6 font-rajdhani text-white/40 text-sm tracking-widest">
            <a href="#" className="hover:text-defender-bronze transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-defender-bronze transition-colors">TERMS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
