import { motion } from "framer-motion";
import indiaMap from "../../assets/india-map.png";

export default function IndiaMap() {
  return (
    <div className="relative flex items-center justify-center w-full h-[450px]">

      {/* Glow */}
      <div className="absolute w-72 h-72 bg-purple-500/20 blur-3xl rounded-full" />

      {/* India Map */}
      <img
        src={indiaMap}
        alt="India Map"
        className="w-full max-w-md opacity-80 select-none"
        draggable="false"
      />

      {/* Agra Node */}
     {/* Main Active Chapter (Agra) */}
<div className="absolute top-[48%] left-[53%]">
  <div className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/30 animate-ping"></div>

  <div className="absolute inset-0 w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/50 animate-pulse"></div>

  <div className="w-5 h-5 rounded-full bg-blue-400 shadow-[0_0_25px_#3b82f6]" />
</div>

{/* Future Chapter Node */}
<div className="absolute top-[36%] left-[46%]">
  <div className="absolute inset-0 w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 animate-pulse"></div>

  <div className="w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_15px_#a855f7]" />
</div>

{/* Future Chapter Node */}
<div className="absolute top-[61%] left-[59%]">
  <div className="absolute inset-0 w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 animate-pulse"></div>

  <div className="w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_15px_#a855f7]" />
</div>

    </div>
  );
}