import "./Events.css";
import { CalendarDays } from "lucide-react";

export default function Events() {
  return (
    <section className="events-page min-h-screen relative overflow-hidden flex items-center justify-center px-6">

      {/* Left Glow */}
      <div className="events-glow-left"></div>

      {/* Right Glow */}
      <div className="events-glow-right"></div>

      {/* Left Dots */}
      <div className="dots-grid dots-left">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="dot"></div>
        ))}
      </div>

      {/* Right Dots */}
      <div className="dots-grid dots-right">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="dot"></div>
        ))}
      </div>

      <div className="text-center relative z-10">

        {/* Orbit Rings */}
        <div className="relative flex justify-center mb-10">

          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>

          {/* Calendar */}
          <div className="calendar-float">
            <CalendarDays
              size={120}
              className="text-blue-400"
            />
          </div>

          {/* Sparkles */}
          <div className="sparkle sparkle-1">✦</div>
          <div className="sparkle sparkle-2">✦</div>
          <div className="sparkle sparkle-3">✦</div>

        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white">
          No Upcoming Events
          <br />
          Right Now
        </h1>

        <p className="text-slate-400 max-w-xl mx-auto mt-6 text-lg">
          Stay connected with Nestlytics
          for future workshops,
          bootcamps and community sessions.
        </p>

        <button className="mt-10 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 transition-all duration-300 hover:scale-105 text-white font-semibold">
          Join Community
        </button>

      </div>

    </section>
  );
}