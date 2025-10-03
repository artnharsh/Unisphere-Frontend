import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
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
        <Route
          path="/profile"
          element={<div className="p-8">User Profile</div>}
        />
      </Routes>
    </Router>
  );
}

export default App;
