import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/layout/Footer";
import CommunityForm from "./components/community/CommunityForm";

import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Modules from "./pages/Modules";
import Chapters from "./pages/Chapters";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
   
      <div className="bg-slate-950 min-h-screen">

        <Navbar setShowForm={setShowForm} />

        <Routes>

          <Route
            path="/"
            element={
              <Home setShowForm={setShowForm} />
            }
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/modules"
            element={<Modules />}
          />

          <Route
            path="/events"
            element={ <Events setShowForm={setShowForm} />
            }
          />

          <Route
            path="/chapters"
            element={<Chapters />}
          />

        </Routes>

        <Footer />

        <CommunityForm
          showForm={showForm}
          setShowForm={setShowForm}
        />

      </div>
    
  );
}

export default App;