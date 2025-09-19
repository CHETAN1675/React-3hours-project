import { useState,useEffect } from "react";
import './BookingForm.css';

const BookingForm = (props)=>{
  const [enteredUserName , setEnteredUserName] = useState('');
  const [enteredSeatNumber,setEnteredSeatNumber] = useState('');
  
    useEffect(() => {
    if (props.editingUser) {
      setEnteredUserName(props.editingUser.name);
      setEnteredSeatNumber(props.editingUser.seatnumber);
    } else {
      setEnteredUserName('');
      setEnteredSeatNumber('');
    }
  }, [props.editingUser]);

  const usernameChangeHandler = (event)=>{
setEnteredUserName(event.target.value);
};

 const seatnumberChangeHandler = (event)=>{
setEnteredSeatNumber(event.target.value);
};
  
const submitFormHandle = (event)=>{
event.preventDefault();

if(enteredUserName.trim()==='' || enteredSeatNumber.trim() ===''){
  alert("Please enter username and seat number")
  return;
}

props.onAddUser(enteredUserName,enteredSeatNumber)
setEnteredUserName('');
setEnteredSeatNumber('');
}


return(
    <>
    <form className="booking-form" onSubmit={submitFormHandle}>
  <label htmlFor="username">User Name: </label>
  <input type="text"  id='username' value={enteredUserName} onChange={usernameChangeHandler} />

  <label htmlFor="seat_number">Seat Number : </label>
  <input type="text"  id='seat_number' value={enteredSeatNumber} onChange={seatnumberChangeHandler}/>
     <button type="submit">{props.editingUser ? 'Update' : 'Add'}</button>
        {props.editingUser && (
          <button type="button" onClick={props.onCancelEdit}>Cancel</button>
        )}
</form>
</>
);
};
export default BookingForm;