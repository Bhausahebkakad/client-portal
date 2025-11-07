import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ReviewPage() {
  const { state } = useLocation();
  const { videoURL, formData } = state || {};
  const navigate = useNavigate();

  const goToForm = () => {
    navigate("/"); // change "/" if your form page has a different route
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4 className="mb-3">Review Your Submission</h4>

      {formData && (
        <div className="mb-3">
          <p><strong>First Name:</strong> {formData.firstName}</p>
          <p><strong>Last Name:</strong> {formData.lastName}</p>
          <p><strong>Position Applied For:</strong> {formData.position}</p>
          <p><strong>Current Position:</strong> {formData.currentPosition}</p>
          <p><strong>Experience:</strong> {formData.experience}</p>

          {formData.resumePath && (
  <p>
    <strong>Resume:</strong>{" "}
    <a
      href={`http://localhost:3000/${formData.resumePath.replace(/\\/g, "/")}`}
      download
    >
      <button className="btn btn-secondary btn-sm">Download Resume</button>
    </a>
  </p>
)}

        </div>
      )}

      {videoURL && (
        <div>
          <h6>Recorded Video:</h6>
          <video src={videoURL} controls width="400" />
          <video
            src={`http://localhost:3000/${videoURL.replace(/\\/g, "/")}`}
          />
        </div>
      )}
      <button className="btn btn-primary mt-1" onClick={goToForm}>
        Go to Form Page
      </button>
    </div>
  );
}
