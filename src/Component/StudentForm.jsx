import React, { useState, useEffect } from "react";

function StudentForm(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [age,setAge] = useState("");
  const [editIndex,setEditIndex] = useState(null);

  useEffect(()=>{

    const stored = JSON.parse(localStorage.getItem("students")) || [];
    const index = localStorage.getItem("editIndex");

    if(index !== null){
      const student = stored[index];
      if(student){
        setName(student.name);
        setEmail(student.email);
        setAge(student.age);
        setEditIndex(index);
      }
    }

  },[]);

  const addStudent = ()=>{
    if(name === "" || email === "" || age === ""){
      alert("Please fill all fields");
      return;
    }

    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    if(!emailPattern.test(email)){
      alert("Enter valid email");
      return;
    }

    const stored = JSON.parse(localStorage.getItem("students")) || [];
    const newStudent = {name,email,age};

    if(editIndex !== null){
      stored[editIndex] = newStudent;
      localStorage.removeItem("editIndex");
    } else {
      stored.push(newStudent);
    }

    localStorage.setItem("students",JSON.stringify(stored));

    setName("");
    setEmail("");
    setAge("");

    window.location.reload();
  };

  // ✅ Download CSV function
  const downloadCSV = () => {
    const stored = JSON.parse(localStorage.getItem("students")) || [];
    if(stored.length === 0){
      alert("No students to download");
      return;
    }

    let csv = "Name,Email,Age\n";
    stored.forEach(s => {
      csv += `${s.name},${s.email},${s.age}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.csv";
    link.click();
  };

  return(
    <div>

      <div className="input-group">
        <label>Name</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Email</label>
        <input type="email" value={email} placeholder="example@gmail.com" onChange={(e)=>setEmail(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Age</label>
        <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} />
      </div>

      <button className="btn-primary" onClick={addStudent}>
        {editIndex !== null ? "Update Student" : "Add Student"}
      </button>

      <button className="btn-secondary" onClick={downloadCSV} style={{marginLeft:"10px"}}>
        Download CSV
      </button>

    </div>
  );

}

export default StudentForm;