import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-pagani-black flex flex-col items-center justify-center text-white font-rajdhani overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pagani-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="z-10 text-center space-y-8 px-6">
        <h1 className="font-orbitron text-9xl md:text-[12rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 select-none animate-pulse">
          404
        </h1>
        
        <div className="space-y-4">
          <h2 className="font-orbitron text-2xl md:text-3xl font-light uppercase tracking-[0.3em] text-pagani-gold">
            Path Uncharted
          </h2>
          <p className="text-white/60 max-w-md mx-auto text-lg leading-relaxed">
            Even the Defender 90 has its limits. The destination you are searching for does not exist in our coordinates.
          </p>
        </div>

        <div className="pt-8">
          <Link 
            href="/"
            className="group relative inline-flex items-center gap-4 px-10 py-4 bg-transparent border border-white/20 hover:border-pagani-gold transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-pagani-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 font-orbitron text-sm uppercase tracking-widest group-hover:text-pagani-black transition-colors duration-300">
              Return to Base
            </span>
          </Link>
        </div>
      </div>

      {/* Decorative Gold Bars */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-pagani-gold/30 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-pagani-gold/30 to-transparent" />
    </div>
  );
}
