import classes from "./FormInput.module.css";

function FormInput(props) {
  return (
    <div className={classes.formInput}>
      <label className={classes.label}>{props.label}</label>
      <input
        type="text"
        className={classes.inputField}
        value={props.value}
        onChange={props.onChange}
      />
    </div>
  );
}

export default FormInput;
