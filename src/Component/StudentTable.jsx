import React, { useState, useEffect } from "react";
import StudentRow from "./StudentRow";

function StudentTable() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  const deleteStudent = (index) => {
    // ✅ Show confirmation popup
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${students[index].name}"?`
    );
    if (!confirmDelete) return; // stop if user clicks cancel

    const updated = students.filter((_, i) => i !== index);
    localStorage.setItem("students", JSON.stringify(updated));
    setStudents(updated);
  };

  const editStudent = (index) => {
    localStorage.setItem("editIndex", index);
    window.location.reload();
  };

  if (students.length === 0) return null;

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <StudentRow
              key={index}
              student={s}
              index={index}
              deleteStudent={deleteStudent} // passes updated delete
              editStudent={editStudent}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;