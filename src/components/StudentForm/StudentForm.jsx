import  { useState, useEffect } from "react";
import FormInput from "../UI/FormInput";
import classes from "./StudentForm.module.css";
import { useStudentContext } from "../../StudentContext/StudentContext";

function StudentForm(props) {
  const context = useStudentContext();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(
    function () {
      if (props.student) {
        setName(props.student.name);
        setMobile(props.student.mobile);
        setAddress(props.student.address);
        setIsEditMode(true);
      } else {
        setName("");
        setMobile("");
        setAddress("");
        setIsEditMode(false);
      }
    },
    [props.student]
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !mobile.trim() || !address.trim()) {
    alert("Please fill out all the fields.");
    return;
  }
  if (!/^\d{10}$/.test(mobile.trim())) {
  alert("Mobile number must be exactly 10 digit!.");
  return;
}
    if (isEditMode) {
      context.editStudent({
        id: props.student.id,
        name: name,
        mobile: mobile,
        address: address,
      });
    } else {
      context.addStudent({
        name: name,
        mobile: mobile,
        address: address,
      });
    }

    props.onClose();
  }

  return (
    <form className={classes.studentForm} onSubmit={handleSubmit}>
      <h3 className={classes.formTitle}>
        {isEditMode ? "Edit Student" : "Add Student"}
      </h3>

      <FormInput
        label="Name"
        value={name}
        onChange={function (event) {
          setName(event.target.value);
        }}
      />

      <FormInput
        label="Mobile"
        value={mobile}
        onChange={function (event) {
          setMobile(event.target.value);
        }}
      />

      <FormInput
        label="Address"
        value={address}
        onChange={function (event) {
          setAddress(event.target.value);
        }}
      />

      <div className={classes.buttonGroup}>
        <button className={classes.submitButton} type="submit">
          {isEditMode ? "Update" : "Add"}
        </button>
        <button
          className={classes.closeButton}
          type="button"
          onClick={props.onClose}
        >
          Close
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
