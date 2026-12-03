import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { modulesData } from "../data/modulesData";
import { Lock, CheckCircle } from "lucide-react";

const DOMAIN_KEYS = Object.keys(modulesData);

export default function Modules() {
  const [searchParams, setSearchParams] = useSearchParams();
  const domainParam = searchParams.get("domain");
  const selectedDomain = DOMAIN_KEYS.includes(domainParam)
    ? domainParam
    : "Web Development";
  const [selectedWeek, setSelectedWeek] = useState(0);

  const weeks = modulesData[selectedDomain] || [];
  const currentWeek = weeks[selectedWeek] || weeks[0];

  const handleDomainChange = (domain) => {
    setSearchParams({ domain });
    setSelectedWeek(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4eef5] via-white to-[#f4eef5] text-[#27110f] pt-24 pb-16 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="mb-8 sm:mb-10">

          <p className="text-[#9656a1] font-semibold text-sm sm:text-base mb-2">
            Modules
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#27110f] mb-3">
            Choose a Domain,
            Learn Step by Step
          </h1>

          <p className="text-[#7b7170]">
            12 Weeks. Real Skills. Real Projects.
          </p>

        </div>

        {/* Main Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-[240px_300px_1fr] xl:grid-cols-[260px_340px_1fr] gap-6 items-start">

          {/* Sidebar */}

          <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:min-h-[600px]">

            <h3 className="text-lg sm:text-xl font-semibold text-[#27110f] mb-4 sm:mb-6">
              Domains
            </h3>

            <div className="flex lg:flex-col gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">

              {Object.keys(modulesData).map((domain) => (

                <button
                  key={domain}
                  type="button"
                  onClick={() => handleDomainChange(domain)}
                  className={`shrink-0 lg:shrink lg:w-full text-left px-4 py-3 sm:p-4 rounded-xl text-sm sm:text-base cursor-pointer transition ${
                    selectedDomain === domain
                      ? "bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] text-white font-semibold shadow-md shadow-[#ff6f61]/25"
                      : "bg-[#f4eef5]/70 hover:bg-[#ffa185]/20 text-[#27110f] hover:text-[#ff6f61]"
                  }`}
                >
                  {domain}
                </button>

              ))}

            </div>

          </div>

          {/* Week List */}

          <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:min-h-[600px]">

            <h3 className="text-lg sm:text-xl font-semibold text-[#27110f] mb-4 sm:mb-6">
              {selectedDomain}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">

              {weeks.map((item, index) => {
                const isActive = selectedWeek === index;

                return (
                  <button
                    key={item.week}
                    type="button"
                    onClick={() => setSelectedWeek(index)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition ${
                      isActive
                        ? "bg-[#ff6f61]/10 border border-[#ff6f61] text-[#27110f] shadow-sm"
                        : "bg-[#f4eef5]/60 hover:bg-[#f4eef5] border border-[#27110f]/10 text-[#27110f]/85"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs text-[#9656a1] font-semibold block">
                        Week {item.week}
                      </span>
                      <span className="text-sm sm:text-base font-medium truncate block">
                        {item.title}
                      </span>
                    </div>
                    {item.unlocked ? (
                      <CheckCircle size={18} className="text-emerald-600 shrink-0" />
                    ) : (
                      <Lock size={16} className="text-[#7b7170] shrink-0" />
                    )}
                  </button>
                );
              })}

            </div>

          </div>

          {/* Details Panel */}

          {currentWeek && (
            <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:min-h-[600px]">

              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <h2 className="text-2xl sm:text-4xl font-bold text-[#27110f]">
                  Week {currentWeek.week}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                    currentWeek.unlocked
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-[#f4eef5] text-[#7b7170] border border-[#27110f]/10"
                  }`}
                >
                  {currentWeek.unlocked ? (
                    <>
                      <CheckCircle size={14} /> Unlocked
                    </>
                  ) : (
                    <>
                      <Lock size={14} /> Locked
                    </>
                  )}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-[#ff6f61] mb-6 sm:mb-8">
                {currentWeek.title}
              </h3>

              <div className="space-y-4">

                <div className="bg-[#f4eef5]/65 border border-[#27110f]/10 rounded-xl p-4 sm:p-5">
                  <h4 className="font-semibold text-[#27110f] mb-1">Learning Objectives</h4>
                  <p className="text-[#7b7170] text-sm">
                    Master core concepts and fundamentals of {currentWeek.title} in {selectedDomain}.
                  </p>
                </div>

                <div className="bg-[#f4eef5]/65 border border-[#27110f]/10 rounded-xl p-4 sm:p-5">
                  <h4 className="font-semibold text-[#27110f] mb-1">Resources</h4>
                  <p className="text-[#7b7170] text-sm">
                    {currentWeek.unlocked
                      ? "Curated guides, documentation, and reference walkthroughs are available."
                      : "Join the Nestlytics community to unlock full module resources."}
                  </p>
                </div>

                <div className="bg-[#f4eef5]/65 border border-[#27110f]/10 rounded-xl p-4 sm:p-5">
                  <h4 className="font-semibold text-[#27110f] mb-1">Assignment</h4>
                  <p className="text-[#7b7170] text-sm">
                    Practice exercises to reinforce {currentWeek.title}.
                  </p>
                </div>

                <div className="bg-[#f4eef5]/65 border border-[#27110f]/10 rounded-xl p-4 sm:p-5">
                  <h4 className="font-semibold text-[#27110f] mb-1">Mini Project</h4>
                  <p className="text-[#7b7170] text-sm">
                    Hands-on build applying {currentWeek.title} to a real-world scenario.
                  </p>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}