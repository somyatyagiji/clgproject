import indiaMap from "../../assets/india-map.png";

export default function IndiaMap() {
  return (
    <div className="relative flex items-center justify-center w-full py-4 sm:py-6">

      {/* Glow */}
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 bg-[#ffa185]/35 blur-3xl rounded-full pointer-events-none" />

      {/* India Map + Pins anchored to image bounds */}
      <div className="relative w-full max-w-xs sm:max-w-md rounded-3xl overflow-hidden bg-[#27110f] p-2 shadow-2xl border border-[#ff6f61]/30">
        <img
          src={indiaMap}
          alt="India Map"
          className="w-full h-auto rounded-2xl opacity-90 select-none block"
          draggable="false"
        />

        {/* Main Active Chapter (Agra) */}
        <div className="absolute top-[36%] left-[44%] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute left-1/2 top-1/2 w-12 h-12 sm:w-16 sm:h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/30 animate-ping"></div>
          <div className="absolute left-1/2 top-1/2 w-8 h-8 sm:w-10 sm:h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/50 animate-pulse"></div>
          <div className="relative w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-400 shadow-[0_0_25px_#3b82f6]" />
        </div>

        {/* Future Chapter Node */}
        <div className="absolute top-[25%] left-[38%] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute left-1/2 top-1/2 w-8 h-8 sm:w-10 sm:h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 animate-pulse"></div>
          <div className="relative w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_15px_#a855f7]" />
        </div>

        {/* Future Chapter Node */}
        <div className="absolute top-[55%] left-[48%] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute left-1/2 top-1/2 w-8 h-8 sm:w-10 sm:h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 animate-pulse"></div>
          <div className="relative w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_15px_#a855f7]" />
        </div>
      </div>

    </div>
  );
}