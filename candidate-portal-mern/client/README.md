# Candidate Portal MERN Project

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application to manage candidate submissions for job applications.  
This project allows candidates to fill in their personal and professional details, upload their resume (PDF), record a video introduction, and review their submission.

---

## **Project Purpose**

The main goal of this project is to:

1. Collect candidate information in a structured format.  
2. Store uploaded resumes and videos securely.  
3. Allow candidates to review their submitted information.  
4. Provide download links for resumes and playback for recorded videos.  
5. Demonstrate a full-stack MERN workflow integrating React frontend with Node.js/Express backend and MongoDB.

---

## **Features**

### 1. Candidate Information Form (First Web Page)
- **Form Fields**:
  - First Name (Text, Required)
  - Last Name (Text, Required)
  - Position Applied For (Dropdown or Text, Required)
  - Current Position (Text, Required)
  - Experience in Years (Number, Required)
  - Upload Resume (PDF, Required, ≤5 MB)
- **Next Button**: Proceeds to the next page after filling all details.
- **Validation**:
  - All fields are mandatory.
  - Resume must be a PDF file not exceeding 5 MB.
  - Shows appropriate error messages for missing fields or invalid uploads.

### 2. Video Recording Instructions (Intermediate Page)
- **Message Display**:
  - After clicking “Next,” show instructions for the candidate to record a short video covering:
    - A brief introduction about yourself
    - Why you are interested in this position
    - Highlight your relevant experience
    - Your long-term career goals
- **Video Recording Requirements**:
  - Ask for camera and microphone access
  - Show live video preview while recording
  - Display a timer and ensure recording duration ≤ 90 seconds
  - Include Start/Stop recording buttons
- **Submit Button**:
  - After recording, click “Submit” to move to the review page
- **Validation**:
  - Video must not exceed 90 seconds
  - Shows an error message if the duration limit is exceeded

### 3. Review Information and Video (Second Web Page)
- **Display Entered Candidate Details**:
  - First Name
  - Last Name
  - Position Applied For
  - Current Position
  - Experience in Years
- **Resume and Video Display**:
  - Provide a downloadable link for the uploaded resume
  - Show the recorded video in an embedded player for playback

---

## **Technical Requirements**

### Frontend
- React for UI
- Bootstrap for responsive styling
- MediaRecorder API to capture video
- Axios for API requests

### Backend
- Node.js + Express for form handling and file uploads
- Multer to handle PDF upload (max 5 MB)
- MongoDB for data storage
- Store video using MongoDB GridFS or filesystem (max 90 seconds)

### Validation & Storage
- Validate file size and video duration before submission
- Store candidate info, resume, and video securely in MongoDB
- Proper error handling for upload and recording issues

---

## **Project Structure**

candidate-portal-mern/
│
├─ nodeApp/
│ ├─ server.js # Node.js + Express backend
│ ├─ uploads/ # Folder for storing uploaded resumes and videos
│ └─ package.json
│
├─ client/
│ ├─ src/
│ │ ├─ components/
│ │ │ ├─ CandidateForm.js
│ │ │ ├─ VideoRecorderPage.js
│ │ │ └─ ReviewPage.js
│ │ ├─ App.js
│ │ └─ index.js
│ └─ package.json
│
└─ README.md



## **Setup Instructions**

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB (local or Atlas)
- Browser with camera/microphone for video recording

### 2. Backend Setup
```bash
cd candidate-portal-mern/nodeApp
npm install




Create a .env file in nodeApp/:

MONGO_URI=mongodb://localhost:27017
DB_NAME=clientdb
PORT=3000

run server 

node server.js


 Frontend Setup

cd candidate-portal-mern/client
npm install
npm start