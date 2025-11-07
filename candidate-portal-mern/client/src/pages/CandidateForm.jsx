import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CandidateForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    position: "",
    currentPosition: "",
    experience: "",
    resume: null,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleNext = async (e) => {
    e.preventDefault();
    if (
      !form.firstName ||
      !form.lastName ||
      !form.position ||
      !form.currentPosition ||
      !form.experience ||
      !form.resume
    ) {
      setError("All fields are required!");
      return;
    }

    if (form.resume.type !== "application/pdf") {
      setError("Only PDF files are allowed!");
      return;
    }

    if (form.resume.size > 5 * 1024 * 1024) {
      setError("Resume must be less than 5 MB!");
      return;
    }

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => data.append(key, value));

    try 
    {
      await axios.post("http://localhost:3000/add", data);
      navigate("/video", { state: { formData: form } });
    } 
    catch (err)
    {
      setError("Error submitting form");
    }
  };
  return (
    <div className="card p-4 shadow-sm">
      <h4 className="mb-3">Candidate Information Form</h4>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleNext}>
        <div className="row mb-3">
          <div className="col">
            <label>First Name</label>
            <input name="firstName" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col">
            <label>Last Name</label>
            <input name="lastName" className="form-control" onChange={handleChange} required />
          </div>
        </div>

        <div className="mb-3">
          <label>Position Applied For</label>
          <input name="position" className="form-control" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label>Current Position</label>
          <input name="currentPosition" className="form-control" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label>Experience (in years)</label>
          <input
            name="experience"
            type="number"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Upload Resume (PDF only, ≤5MB)</label>
          <input
            type="file"
            name="resume"
            className="form-control"
            accept=".pdf"
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-primary">Next</button>
      </form>
    </div>
  );
}
