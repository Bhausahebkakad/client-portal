import React, { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function VideoRecorderPage() {
  const { state } = useLocation();
  const formData = state?.formData;
  const navigate = useNavigate();
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState("");
  const [videoBlob, setVideoBlob] = useState(null);
  const [error, setError] = useState("");
  const mediaRecorderRef = useRef(null);
  const chunks = useRef([]);
  const videoRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      videoRef.current.srcObject = stream;
      videoRef.current.play();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunks.current = [];

      mediaRecorder.ondataavailable = (e) => chunks.current.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setVideoURL(url);
        setVideoBlob(blob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setRecording(true);

      setTimeout(() => {
        if (mediaRecorder.state === "recording") {
          mediaRecorder.stop();
          setRecording(false);
          setError("Recording stopped after 90 seconds.");
        }
      }, 90000);
    } catch {
      setError("Camera or microphone access denied.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const handleSubmit = async () => {
    if (!videoBlob) {
      setError("Please record a video first!");
      return;
    }

    try {
      // Upload video to backend
      const data = new FormData();
      data.append("video", videoBlob, "candidate-video.webm");

      await axios.post("http://localhost:3000/upload-video", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Navigate to review page
      navigate("/review", { state: { videoURL, formData } });
    } catch (err) {
      console.error(err);
      setError("Error uploading video");
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4 className="mb-3">Video Recording Instructions</h4>
      <ul>
        <li>Introduce yourself briefly</li>
        <li>Explain why you’re interested in this position</li>
        <li>Highlight relevant experience</li>
        <li>Share your long-term career goals</li>
      </ul>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="text-center">
        <video ref={videoRef} width="400" height="300" className="border" />
        <div className="mt-3">
          {!recording ? (
            <button className="btn btn-success me-2" onClick={startRecording}>
              Start Recording
            </button>
          ) : (
            <button className="btn btn-danger me-2" onClick={stopRecording}>
              Stop Recording
            </button>
          )}
          <button className="btn btn-primary" onClick={handleSubmit}>
            Submit
          </button>
        </div>

        {videoURL && (
          <div className="mt-3">
            <h6>Preview:</h6>
            <video src={videoURL} controls width="400" />
          </div>
        )}
      </div>
    </div>
  );
}
