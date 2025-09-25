import classes from "./StudentList.module.css";

function StudentList(props) {
  return (
    <ul className={classes.studentList}>
      {props.students.map(function (student) {
        return (
          <li className={classes.studentItem} key={student.id}>
            <span className={classes.studentInfo}>
              {student.name} | {student.mobile} | {student.address}
            </span>
            <button
              className={classes.editButton}
              onClick={function () {
                props.onEdit(student);
              }}
            >
              Edit
            </button>
            <button
              className={classes.deleteButton}
              onClick={function () {
                props.onDelete(student.id);
              }}
            >
              Delete
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default StudentList;
