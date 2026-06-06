import { X } from "lucide-react";

export default function ChapterApplicationModal({
  show,
  setShow,
}) {
  if (!show) return null;

  return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-hidden">
<div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X />
        </button>

        <h2 className="text-3xl font-bold text-white mb-2">
          Apply For Chapter
        </h2>

        <p className="text-slate-400 mb-8">
          Bring Nestlytics to your campus.
        </p>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="College Name"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="City"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Year"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="LinkedIn Profile"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <textarea
            rows="4"
            placeholder="Why do you want to start a chapter?"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl text-white font-semibold"
          >
            Submit Application
          </button>

        </form>

      </div>

    </div>
  );
}