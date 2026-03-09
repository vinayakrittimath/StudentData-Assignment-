import React from "react";

function StudentRow({student,index,deleteStudent,editStudent}){

return(

<tr>

<td>{student.name}</td>

<td>
<a href={`mailto:${student.email}`}>
{student.email}
</a>
</td>

<td>{student.age}</td>

<td>

<button
className="edit-btn"
onClick={()=>editStudent(index)}
>
Edit
</button>

<button
className="delete-btn"
onClick={()=>deleteStudent(index)}
>
Delete
</button>

</td>

</tr>

);

}

export default StudentRow;