import { useState, useEffect } from 'react'
import './App.css'

interface Student {
  id: string;
  name: string;
  status: "Present" | "Absent";
}

const initialStudents: Student[] = [
  { id: "1", name: "Karma Dorji", status: "Present" },
  { id: "2", name: "Sonam Pelden", status: "Absent" },
  { id: "3", name: "Tashi Wangchuk", status: "Present" }
];

function App() {
      const [students, setStudents] = useState<Student[]>(() => {
  const saved = localStorage.getItem("students");
  return saved ? JSON.parse(saved) : initialStudents;
});

useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);
      const [searchTerm, setSearchTerm] = useState("");
      const [filterStatus, setFilterStatus] = useState<"All" | "Present" | "Absent">("All");
      const [newId, setNewId] = useState("");
      const [newName, setNewName] = useState("");
      const [selectedDate, setSelectedDate] = useState(
  new Date().toISOString().split("T")[0]
);


      function toggleAttendance(id: string) {
        setStudents(
          students.map((student) =>
          student.id === id
        ? {...student, status: student.status === "Present" ? "Absent" : "Present" }
        : student
        )

      );
      }

      function deleteStudent(id: string) {
        setStudents(students.filter((student) => student.id !== id));
      }

      function markAll(status: "Present" | "Absent") {
        setStudents(
          students.map((student) => ({ ...student, status }))
        );
      }

      function editStudentName(id: string, currentName: string) {
        const updatedName = prompt("Enter the updated student name:", currentName);
        if (!updatedName || !updatedName.trim()) return;

        setStudents(
          students.map((student) =>
            student.id === id
              ? { ...student, name: updatedName.trim() }
              : student
          )
        );
      }

      function addStudent(e: React.FormEvent) {
        e.preventDefault();
        if (!newId.trim()  || !newName.trim()) return;

        const idExists = students.some((student) => student.id === newId.trim());
        if (idExists) {
          alert(`A student with ID "${newId.trim()}" already exists!`);
          return;
        }

        const newStudent: Student = {
          id: newId.trim(), 
          name: newName.trim(),
          status: "Present", 
        };

        setStudents([...students, newStudent]);
        setNewId("");
        setNewName("");
        }

      

      const totalStudents = students.length;
      const presentCount = students.filter((s) => s.status === "Present").length;
      const absentCount = students.filter((s) => s.status === "Absent").length;
      const attendanceRate =
  totalStudents === 0 ? 0 : Math.round((presentCount / totalStudents) * 100);

      const filteredStudents = students.filter((s) => {
  const matchesSearch =
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    filterStatus === "All" || s.status === filterStatus;

  return matchesSearch && matchesStatus;
});

  return (
    <div className="app-container">
      
      <h1>Student Attendance Management System</h1>
      <p>Welcome! Let's build this step by step.</p>
      
      <div className="date-row">
        <label htmlFor="attendance-date">Date:</label>
        <input
          id="attendance-date"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      <div className="stats-row"></div>

      <div className="stats-row">
        <div className="stat-card total">
          <span className="stat-label">Total Students</span>
          <span className="stat-number">{totalStudents}</span>
        </div>
        <div className="stat-card present">
          <span className="stat-label">Present</span>
          <span className="stat-number">{presentCount}</span>
        </div>
        <div className="stat-card absent">
          <span className="stat-label">Absent</span>
          <span className="stat-number">{absentCount}</span>
        </div>
        <div className="stat-card rate">
          <span className="stat-label">Attendance Rate</span>
          <span className="stat-number">{attendanceRate}%</span>
        </div>
      </div>
      
      
      <h2>Add Student</h2>
     <form className="add-form" onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Student ID"
          value={newId}
          onChange={(e) => setNewId(e.target.value)}
          />
          <input
          type="text"
          placeholder="Student Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit">Add</button>
          
      </form>

      <h2>Student List</h2>

      <input
      className="search-input"
      type="text"
      placeholder="Search by name or ID..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      />
    
    <div className="filter-buttons">
        <button
          className={`filter-btn ${filterStatus === "All" ? "active" : ""}`}
          onClick={() => setFilterStatus("All")}
        >

          
          All
        </button>
        <button
          className={`filter-btn ${filterStatus === "Present" ? "active" : ""}`}
          onClick={() => setFilterStatus("Present")}
        >
          Present
        </button>
        <button
          className={`filter-btn ${filterStatus === "Absent" ? "active" : ""}`}
          onClick={() => setFilterStatus("Absent")}
        >
          Absent
        </button>

        <div className="bulk-actions">
          <button
            className="bulk-btn present-all"
            onClick={() => markAll("Present")}
          >
            Mark All Present
          </button>
          <button
            className="bulk-btn absent-all"
            onClick={() => markAll("Absent")}
          >
            Mark All Absent
          </button>
        </div>
      </div>

     <ul className="student-list">
        {filteredStudents.map((student) => (
          <li key={student.id} className="student-item">
            <div className="student-info">
              <span className="student-name">
                {student.id} - {student.name}
              </span>
              <span
                className={`status-badge ${
                  student.status === "Present" ? "badge-present" : "badge-absent"
                }`}
              >
                {student.status}
              </span>
            </div>

            <div className="student-actions">
              <button
                className={`toggle-btn ${
                  student.status === "Present" ? "btn-absent" : "btn-present"
                }`}
                onClick={() => toggleAttendance(student.id)}
              >
                Mark {student.status === "Present" ? "Absent" : "Present"}
              </button>

              <button
                className="edit-btn"
                onClick={() => editStudentName(student.id, student.name)}
              >
                Edit
              </button>

              
              <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>
            </div>
            
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App