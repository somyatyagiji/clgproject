import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/layout/Footer";
import CommunityForm from "./components/community/CommunityForm";
import SplashScreen from "./components/common/SplashScreen";

import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Modules from "./pages/Modules";
import Chapters from "./pages/Chapters";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
   
      <div className="bg-gradient-to-b from-[#f4eef5] via-white to-[#f4eef5] text-[#27110f] min-h-screen overflow-x-hidden flex flex-col">

        <SplashScreen visible={showSplash} />

        <Navbar setShowForm={setShowForm} />

        <main className="flex-1">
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
        </main>

        <Footer setShowForm={setShowForm} />

        <CommunityForm
          showForm={showForm}
          setShowForm={setShowForm}
        />

      </div>
    
  );
}

export default App;