import { useState } from "react";
import { modulesData } from "../data/modulesData";import { Lock, CheckCircle } from "lucide-react";

export default function Modules() {
  const [selectedDomain, setSelectedDomain] =
  useState("Web Development");
  const [selectedWeek, setSelectedWeek] = useState(0);
  
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="mb-10">

          <p className="text-blue-400 mb-2">
            Modules
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Choose a Domain.
            Learn Step by Step.
          </h1>

          <p className="text-slate-400">
            12 Weeks. Real Skills. Real Projects.
          </p>

        </div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-[280px_350px_1fr] gap-6">

          {/* Sidebar */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 min-h-[700px]">

            <h3 className="text-xl font-semibold mb-6">
              Domains
            </h3>

           <div className="space-y-3">

  {Object.keys(modulesData).map((domain) => (

    <button
      key={domain}
      onClick={() => setSelectedDomain(domain)}
      className={`w-full text-left p-4 rounded-xl transition ${
        selectedDomain === domain
          ? "bg-blue-600"
          : "bg-slate-800 hover:bg-slate-700"
      }`}
    >
      {domain}
    </button>

  ))}

</div>

          </div>

          {/* Week List */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 min-h-[700px]">

            <h3 className="text-xl font-semibold mb-6">
              {selectedDomain}
            </h3>

            <div className="space-y-3">

              {[...Array(12)].map((_, index) => (

                <div
                  key={index}
                  className="bg-slate-800 p-4 rounded-xl"
                >
                  Week {index + 1}
                </div>

              ))}

            </div>

          </div>

          {/* Details Panel */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 min-h-[700px]">

            <h2 className="text-4xl font-bold mb-4">
              Week 1
            </h2>

            <h3 className="text-2xl text-blue-400 mb-8">
              HTML Foundations
            </h3>

            <div className="space-y-4">

              <div className="bg-slate-800 rounded-xl p-5">
                Learning Objectives
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                Resources
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                Assignment
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                Mini Project
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}