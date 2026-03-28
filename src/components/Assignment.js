import React, { useState } from "react";
import "./Assignment.css"; // dark theme styles

const Assignment = () => {
  const [regNo, setRegNo] = useState("");
  const [isValidRegNo, setIsValidRegNo] = useState(false);
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Subjects mapping for semesters
  const subjects = {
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

  // ✅ Validate Reg No
  const handleRegNoCheck = () => {
    const regex = /^2025CA(0[1-9][0-9]?|1[0-1][0-6])$/i; // 2025CA01 - 2025CA116
    if (regex.test(regNo)) {
      setIsValidRegNo(true);
    } else {
      setIsValidRegNo(false);
      alert("❌ Invalid Registration Number. Only MCA 2025 batch allowed.");
    }
  };

  // ✅ Fetch Assignments from backend
  const handleShowAssignments = async () => {
    if (!semester || !subject) return;
    setLoading(true);

    try {
      const res = await fetch(
        `https://hc-backend1.onrender.com/api/assignments/${semester}?subject=${encodeURIComponent(
          subject
        )}`
      );

      const data = await res.json();
      if (res.ok) {
        setAssignments(data);
      } else {
        setAssignments([]);
      }
    } catch (err) {
      console.error("❌ Error fetching assignments:", err);
      setAssignments([]);
    }

    setLoading(false);
  };

  return (
    <div className="assignment-container" id="assignment">
      <h1 className="assignment-heading">📘 Assignments</h1>
      <p className="assignment-subheading">Only for MNNIT MCA 2025 Students</p>

      {/* ✅ Registration Number Check */}
      <div className="form-group">
        <label>Enter Registration Number:</label>
        <input
          type="text"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value.toUpperCase())}
        />
        <button onClick={handleRegNoCheck}>Verify</button>
      </div>

      {/* ✅ Semester Dropdown */}
      <div className="form-group">
        <label>Select Semester:</label>
        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          disabled={!isValidRegNo}
        >
          <option value="">-- Select --</option>
          {Object.keys(subjects).map((sem) => (
            <option key={sem} value={sem}>
              Semester {sem}
            </option>
          ))}
        </select>
      </div>

      {/* ✅ Subject Dropdown */}
      <div className="form-group">
        <label>Select Subject:</label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          disabled={!isValidRegNo || !semester}
        >
          <option value="">-- Select --</option>
          {semester &&
            subjects[semester].map((sub, i) => (
              <option key={i} value={sub}>
                {sub}
              </option>
            ))}
        </select>
      </div>

      {/* ✅ Show Button */}
      <div className="form-group">
        <button
          onClick={handleShowAssignments}
          disabled={!isValidRegNo || !semester || !subject || loading}
        >
          {loading ? "Loading..." : "Show Assignments"}
        </button>
      </div>

      {/* ✅ Assignments Table */}
      <div className="assignment-table-container">
        {assignments.length > 0 ? (
          <table className="assignment-table">
            <thead>
              <tr>
                <th>Assignment Name</th>
                <th>Subject</th>
                <th>Contributed By</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((a, i) => (
                <tr key={i}>
                  <td>{a.fileUrl.split("-").pop()}</td>
                  <td>{a.subject}</td>
                  <td>{a.uploadedBy?.name || "Nayan Mishra"}</td>
                  <td>
                    <a
                      href={`https://hc-backend1.onrender.com${a.fileUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ⬇️ Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          !loading && <p className="no-assignments">Nothing to show here.</p>
        )}
      </div>
    </div>
  );
};

export default Assignment;
