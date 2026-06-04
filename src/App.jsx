import { useState } from "react";
import CommunityForm from "./components/community/CommunityForm";
import Navbar from "./components/common/Navbar";
import Hero from "./components/home/Hero";
import Stats from "./components/home/Stats";
import DomainExplorer from "./components/home/DomainExplorer";
import GrowthJourney from "./components/home/GrowthJourney";
import WhyNestlytics from "./components/home/WhyNestlytics";
import TeamOrbit from "./components/home/TeamOrbit";
import Footer from "./components/layout/Footer";
import Events from "./pages/Events";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="bg-slate-950 min-h-screen">
     <Navbar setShowForm={setShowForm} />
      <Hero setShowForm={setShowForm} />
      <Stats />
      <DomainExplorer />
      <GrowthJourney />
      <WhyNestlytics />
      <TeamOrbit />
      <Events />
      <Footer />
      <CommunityForm
        showForm={showForm}
        setShowForm={setShowForm}
      />
    </div>
  );
}

export default App;