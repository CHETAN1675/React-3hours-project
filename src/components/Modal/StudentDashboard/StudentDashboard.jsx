import Header from '../../Layout/Header';
import { useState } from "react";
import StudentModal from "../StudentModal/StudentModal";
import StudentList from "./StudentList";
import { useStudentContext } from "../../../StudentContext/StudentContext";
import classes from './StudentDashboard.module.css'; 

function StudentDashboard() {
  const context = useStudentContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  function handleAddClick() {
    setSelectedStudent(null);
    setIsModalOpen(true);
  }

  function handleEditClick(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }

  return (
    <>
      <Header totalCount={context.students.length} onAddClick={handleAddClick} />

      <main className={classes.dashboardContainer}>
        <h2 className={classes.heading}>All Students</h2>
        <div className={classes.studentListContainer}>
          <div className={classes.leftSection}>
            <StudentList
              students={context.students}
              onEdit={handleEditClick}
              onDelete={context.deleteStudent}
            />
          </div>
        </div>
      </main>

      <StudentModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        student={selectedStudent}
      />
    </>
  );
}

export default StudentDashboard;
