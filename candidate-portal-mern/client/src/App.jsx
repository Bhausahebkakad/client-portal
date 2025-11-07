import React from "react";
import { Routes, Route } from "react-router-dom";
import CandidateForm from "./pages/CandidateForm";
import VideoRecorderPage from "./pages/VideoRecorderPage";
import ReviewPage from "./pages/ReviewPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<CandidateForm />} />
          <Route path="/video" element={<VideoRecorderPage />} />
          <Route path="/review" element={<ReviewPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
