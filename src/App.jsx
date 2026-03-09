import React from "react";
import StudentForm from "./Component/StudentForm";
import StudentTable from "./Component/StudentTable";
import "./App.css";

function App() {
  return (
    <>
      <div className="container">
        <h2>Student Management</h2>

        <StudentForm />
        <StudentTable />

      </div>
    </>
  );
}

export default App;