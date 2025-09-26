import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AccessRequestForm from "./components/AccessRequestForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/access-request" element={<AccessRequestForm />} />
      </Routes>
    </Router>
  );
}

export default App;
