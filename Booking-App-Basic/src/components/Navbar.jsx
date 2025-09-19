import './Navbar.css';

const Navbar = (props)=>{
  const handleSearchChange = (event) => {
    const seat = event.target.value.trim();
    if (seat === '') {
      props.clearSearch();
    } else {
      props.onSearch(seat);
    }
  };
    return(
 <nav className='navbar'>
    <h1>Movie Booking</h1>
  <p>Total Booked<span> : {props.totalBooked} </span></p>
  <div className='find-slot-container'>
    <label htmlFor='find_slot'>Find Slot : </label>
    <input type='text' 
    name="find_slot" 
    id='find_slot' 
     onChange={handleSearchChange}
    />
  </div>
  </nav>
  );
 }

export default Navbar;