import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import Profile from "./Profile/Profile";
import Leaderboard from "./Profile/Leaderboard";
import LandingPage from "./landing_page/landingPage"; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/acm" element={<div className="p-8">ACM Events</div>} />
        <Route
          path="/owasp"
          element={<div className="p-8">OWASP Events</div>}
        />
        <Route path="/mslc" element={<div className="p-8">MSLC Events</div>} />
        <Route path="/gdgc" element={<div className="p-8">GDGC Events</div>} />
        <Route
          path="/recommended"
          element={<div className="p-8">Recommended Events</div>}
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}

export default App;
