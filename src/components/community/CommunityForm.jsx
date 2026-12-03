import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, ArrowRight, Users } from "lucide-react";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  college: "",
  domain: "Web Development",
  year: "2nd Year",
  profileUrl: "",
  motivation: "",
};

const DOMAINS = [
  "Web Development",
  "AI / ML",
  "Data Science",
  "Cyber Security",
  "Cloud Computing",
  "UI / UX Design",
  "Open Source",
];

const YEARS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "Final Year",
  "Graduate / Working",
];

export default function CommunityForm({ showForm, setShowForm }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setFormData(INITIAL_FORM);
    setShowForm(false);
  };

  useEffect(() => {
    if (!showForm) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl bg-[#f4eef5]/60 border border-[#27110f]/12 text-sm text-[#27110f] placeholder:text-[#7b7170]/70 focus:bg-white focus:border-[#ff6f61] focus:ring-4 focus:ring-[#ff6f61]/15 outline-none transition";

  const labelClass = "block text-xs font-semibold text-[#27110f]/85 mb-1.5";

  return (
    <AnimatePresence>
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#27110f]/40 backdrop-blur-sm p-3 sm:p-5"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="community-modal-title"
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white border border-[#27110f]/10 rounded-2xl shadow-[0_25px_65px_-15px_rgba(39,17,15,0.28)]"
          >
            {/* Top Brand Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#ff6f61] via-[#e53170] to-[#9656a1]" />

            <div className="p-5 sm:p-8">
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close modal"
                onClick={handleClose}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 flex items-center justify-center rounded-lg text-[#7b7170] hover:text-[#27110f] hover:bg-[#f4eef5] cursor-pointer transition"
              >
                <X size={18} />
              </button>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 size={30} />
                  </div>
                  <h2
                    id="community-modal-title"
                    className="text-2xl font-bold text-[#27110f] mb-2"
                  >
                    Application Submitted
                  </h2>
                  <p className="text-[#7b7170] text-sm sm:text-base mb-6 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#27110f]">{formData.fullName}</span>.
                    We have recorded your interest in{" "}
                    <span className="font-semibold text-[#ff6f61]">{formData.domain}</span> and
                    will reach out to <span className="font-medium text-[#27110f]">{formData.email}</span> with next steps.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] px-7 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer transition shadow-md shadow-[#ff6f61]/25"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="flex items-start gap-3.5 pr-10 mb-6 pb-5 border-b border-[#f4eef5]">
                    <div className="w-11 h-11 rounded-xl bg-[#ff6f61]/10 border border-[#ff6f61]/25 flex items-center justify-center text-[#ff6f61] shrink-0">
                      <Users size={22} />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9656a1] block mb-0.5">
                        Community Membership
                      </span>
                      <h2
                        id="community-modal-title"
                        className="text-xl sm:text-2xl font-bold text-[#27110f]"
                      >
                        Join Nestlytics
                      </h2>
                      <p className="text-sm text-[#7b7170] mt-1">
                        Apply for access to structured learning roadmaps, mentorship, and peer projects.
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="community-name" className={labelClass}>
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="community-name"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange("fullName")}
                          placeholder="e.g. Aarav Sharma"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="community-email" className={labelClass}>
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="community-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange("email")}
                          placeholder="name@college.edu"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="community-college" className={labelClass}>
                          College / University <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="community-college"
                          type="text"
                          required
                          value={formData.college}
                          onChange={handleChange("college")}
                          placeholder="e.g. IET Agra"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="community-domain" className={labelClass}>
                          Primary Domain <span className="text-rose-500">*</span>
                        </label>
                        <select
                          id="community-domain"
                          value={formData.domain}
                          onChange={handleChange("domain")}
                          className={inputClass}
                        >
                          {DOMAINS.map((domain) => (
                            <option key={domain} value={domain}>
                              {domain}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="community-year" className={labelClass}>
                          Current Academic Year
                        </label>
                        <select
                          id="community-year"
                          value={formData.year}
                          onChange={handleChange("year")}
                          className={inputClass}
                        >
                          {YEARS.map((year) => (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="community-profile" className={labelClass}>
                          LinkedIn or GitHub <span className="text-slate-400 font-normal">(Optional)</span>
                        </label>
                        <input
                          id="community-profile"
                          type="url"
                          value={formData.profileUrl}
                          onChange={handleChange("profileUrl")}
                          placeholder="https://linkedin.com/in/username"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="community-motivation" className={labelClass}>
                        Learning Goals & Motivation <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        id="community-motivation"
                        rows="3"
                        required
                        value={formData.motivation}
                        onChange={handleChange("motivation")}
                        placeholder="Share what skills you want to build and what you hope to gain from Nestlytics..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#f4eef5]">
                      <p className="text-xs text-[#7b7170] text-center sm:text-left">
                        Your information is only used for community onboarding.
                      </p>

                      <div className="flex items-center justify-end gap-2.5">
                        <button
                          type="button"
                          onClick={handleClose}
                          className="px-4 py-2.5 rounded-xl border border-[#27110f]/12 text-sm font-medium text-[#27110f] hover:bg-[#f4eef5] cursor-pointer transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] text-sm font-semibold text-white shadow-md shadow-[#ff6f61]/25 cursor-pointer transition"
                        >
                          Submit Application
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
