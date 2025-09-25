import ReactDOM from "react-dom";
import StudentForm from "../../StudentForm/StudentForm";
import Card from '../../UI/Card'
import classes from "./StudentModal.module.css";

function StudentModal(props) {
  if (!props.isOpen) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className={classes.modalBackdrop}>
    <Card>
        <StudentForm student={props.student} onClose={props.onClose} />
     </Card>
    </div>,
    document.getElementById("modal-root")
  );
}

export default StudentModal;
