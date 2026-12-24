import {useState} from 'react'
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
      const [students, setStudents] = useState<Student[]>(initialStudents);
      const [searchTerm, setSearchTerm] = useState("");
      const [newId, setNewId] = useState("");
      const [newName, setNewName] = useState("");


      function toggleAttendance(id: string) {
        setStudents(
          students.map((student) =>
          student.id === id
        ? {...student, status: student.status === "Present" ? "Absent" : "Present" }
        : student
        )
      );
      }

      function addStudent(e: React.FormEvent) {
        e.preventDefault();
        if (!newId.trim()  || !newName.trim()) return;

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

      const filteredStudents = students.filter(
        (s) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div>
      <h1>Student Attendance Management System</h1>
      <p>Welcome! Let's build this step by step.</p>
      
      <p>Total Students: {totalStudents}</p>
      <p>Present: {presentCount}</p>
      <p>Absent: {absentCount}</p>

      <h2>Add Student</h2>
      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Studetn ID"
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
      type="text"
      placeholder="Search by name or ID..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul>
        {filteredStudents.map((student) => (
          <li key={student.id}>
            {student.id} - {student.name} ({student.status})
            <button onClick={() => toggleAttendance(student.id)}>
              Mark {student.status === "Present" ? "Absent" : "Present"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App