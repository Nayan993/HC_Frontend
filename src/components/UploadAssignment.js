import React, { useState } from "react";
import "./UploadAssignment.css";

const semesterSubjects = {
  1: [
    "Programming & Problem Solving",
    "Principles of IT Industries Management",
    "Digital & Computer Organization",
    "Foundation of Logic",
    "Programming & Problem Solving (Lab)",
    "Digital Computer Organization (Lab)",
    "Shell Programming (Lab)",
  ],
  2: [
    "Data Structures",
    "Object Oriented Programming",
    "XML Applications",
    "Automata Theory",
    "Technical Writing",
    "Data Structure (Lab)",
    "XML Applications (Lab)",
    "Object Oriented Programming (Lab)",
  ],
  3: [
    "Operating System",
    "Database Management System",
    "Soft Computing",
    "Analysis of Algorithms",
    "Object Based Modeling",
    "Operating System (Lab)",
    "Database Management System (Lab)",
    "Analysis of Algorithms (Lab)",
    "Web Programming (Lab)",
  ],
  4: [
    "Computer Graphics",
    "Software Engineering",
    "Computer Network",
    "Data Mining",
    "Computer Graphics (Lab)",
    "Computer Network (Lab)",
    "Professional Elective-I",
    "Mini Project I (SRS and Design)",
  ],
  5: [
    "Multimedia Technology",
    "E-Commerce",
    "Professional Ethics",
    "Software Project Management",
    "Multimedia Technology (Lab)",
    "E-Commerce (Lab)",
    "Professional Elective-II",
    "Professional Elective-III",
  ],
  6: ["Industrial Training"],
};

export default function UploadAssignment() {
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);

  // ✅ custom alert state
  const [alert, setAlert] = useState({ message: "", type: "" });

  // 🔑 Only owner can see this page
  const userId = sessionStorage.getItem("userId");
  const ownerId = "688d1952d227f606380b6913";

  if (userId !== ownerId) {
    return null; // Hide component for other users
  }

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => {
      setAlert({ message: "", type: "" });
    }, 3000); // auto-hide after 3s
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type !== "application/pdf") {
      showAlert("Only PDF files are allowed!", "error");
      e.target.value = "";
      return;
    }
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!semester || !subject || !file) {
      showAlert("Please select semester, subject and upload a PDF!", "error");
      return;
    }

    const formData = new FormData();
    formData.append("semester", semester);
    formData.append("subject", subject);
    formData.append("file", file);

    try {
      const res = await fetch(
        "https://hc-backend1.onrender.com/api/assignments/upload",
        {
          method: "POST",
          headers: {
            "x-user-id": userId, // ✅ backend checks this
          },
          body: formData,
        }
      );

      const data = await res.json();
      if (res.ok) {
        showAlert("✅ Assignment uploaded successfully!", "success");
        setSemester("");
        setSubject("");
        setFile(null);
      } else {
        showAlert(data.message || "❌ Upload failed", "error");
      }
    } catch (err) {
      console.error("❌ Upload error:", err);
      showAlert("Error uploading assignment", "error");
    }
  };

  return (
    <div className="upload-assignment-container">
      <h2 className="upload-title">Upload Assignment</h2>

      {/* ✅ Custom Alert */}
      {alert.message && (
        <div
          className={`custom-alert ${
            alert.type === "success" ? "success" : "error"
          }`}
        >
          {alert.message}
        </div>
      )}

      {/* Semester Dropdown */}
      <select
        className="upload-dropdown"
        value={semester}
        onChange={(e) => {
          setSemester(e.target.value);
          setSubject(""); // reset subject when semester changes
        }}
      >
        <option value="">Select Semester</option>
        {Object.keys(semesterSubjects).map((sem) => (
          <option key={sem} value={sem}>
            Semester {sem}
          </option>
        ))}
      </select>

      {/* Subject Dropdown */}
      <select
        className="upload-dropdown"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        disabled={!semester}
      >
        <option value="">Select Subject</option>
        {semester &&
          semesterSubjects[semester].map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
      </select>

      {/* File Input */}
      <input
        type="file"
        accept="application/pdf"
        className="upload-file"
        onChange={handleFileChange}
      />

      {/* Upload Button */}
      <button className="upload-btn" onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
}
