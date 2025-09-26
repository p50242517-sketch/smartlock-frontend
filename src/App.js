import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AccessRequestForm from "./components/AccessRequestForm";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AccessRequestForm />} />
        <Route path="/access-request" element={<AccessRequestForm />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
