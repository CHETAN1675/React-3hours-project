import { createContext, useContext, useState } from "react";

const StudentContext = createContext();

function StudentProvider(props){
const [students,setStudents] = useState([]);

function addStudent(student){
    setStudents(function(prev){
        return[...prev,{...student,id:Math.random()}];
    });
}

function deleteStudent(id){
    setStudents(function(prev){
        return prev.filter(function(student){
            return student.id!==id;
        });
    });
}

function editStudent(updatedStudent){
    setStudents(function(prev){
        return prev.map(function(student){
            return student.id === updatedStudent.id? updatedStudent:student;
        });
    });
}

return(
<StudentContext.Provider
value={{
    students:students,
    addStudent:addStudent,
    deleteStudent,
    editStudent:editStudent,
}}
>{props.children}</StudentContext.Provider>
);
}

function useStudentContext(){
    return useContext(StudentContext);
}

export {StudentProvider,useStudentContext};