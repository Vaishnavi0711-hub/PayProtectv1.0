import GridBackground from "../ui/GridBackground";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-950 via-slate-900 to-black">

     

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl w-full text-center space-y-10">

          {/* BRAND */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-blue-600 bg-clip-text text-transparent">
              GigShield
            </span>
          </h1>

          {/* MAIN TAGLINE */}
          <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-white max-w-4xl mx-auto">
            AI-Powered Income Insurance for Gig Workers
          </h2>

          {/* PROBLEM + VALUE */}
          <p className="text-blue-100 text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Earn ₹18K–₹24K/month but lose income due to rain, heat, or app crashes?  
            <span className="text-cyan-300 font-semibold"> GigShield protects your daily earnings.</span>
          </p>

          {/* KEY HIGHLIGHTS */}
          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
            <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400 text-blue-200">
              ₹45/week coverage
            </span>
            <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400 text-blue-200">
              Up to 70% income protection
            </span>
            <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400 text-blue-200">
              Payout in ~15 mins
            </span>
            <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400 text-blue-200">
              Works on any phone (PWA)
            </span>
          </div>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">

           

            <a
              href="https://www.youtube.com/watch?v=nBOrC-knwFg"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 rounded-lg border border-blue-400 text-blue-300 font-semibold hover:bg-blue-500/10 transition"
            >
              Watch Demo 🎥
            </a>

          </div>

          {/* TRUST LINE */}
          <p className="text-blue-400/70 text-sm mt-6">
            Trusted by gig workers • Powered by AI • Instant UPI payouts
          </p>

        </div>
      </div>
    </section>
  );
}