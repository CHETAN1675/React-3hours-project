import './App.css';
import { useState } from 'react';
import Navbar from './components/Navbar'
import BookingForm from './components/BookingForm';
import UserList from './components/UserList';


function App() {
  const[userDetails,setUserDetails] = useState([]);
  const [searchResult, setSearchResult] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

const handleAddOrEditUser = (username,seatNumber)=>{
const trimmedSeat = seatNumber.trim();

  const isDuplicate = userDetails.some(
      (user) => user.seatnumber === trimmedSeat && (!editingUser || user.id !== editingUser.id)
    );

    if (isDuplicate) {
      alert("Seat number already booked");
      return;
    }

    if (editingUser) {
      setUserDetails(prevDetails =>
        prevDetails.map((user) =>
          user.id === editingUser.id
            ? { ...user, name: username, seatnumber: trimmedSeat }
            : user
        )
      );
      setEditingUser(null); 
    } else {
  setUserDetails((prev)=>[
  ...prev,
  {
   id:Math.random().toString(),
    name:username,
    seatnumber:trimmedSeat,
   },
  ]);
}
  setSearchResult(null);
};

const handleDeleteUser = (id) => {
    setUserDetails((prev) => prev.filter((user) => user.id !== id));
      if (editingUser && editingUser.id === id) {
      setEditingUser(null);
    }
    setSearchResult(null); 
  };

  const handleSearch = (seatNumber) => {
    const foundUser = userDetails.find((user) => user.seatnumber === seatNumber.trim());
    setSearchResult(foundUser || "notfound");
  };

  const clearSearch = () => {
    setSearchResult(null);
  };
  const handleEditUser = (user) => {
    setEditingUser(user); 
  };

  const cancelEdit = () => {
    setEditingUser(null);
  };
 return(
  <div className="app-container">
 <Navbar totalBooked = {userDetails.length}
        onSearch={handleSearch}
        clearSearch={clearSearch}
 />
<BookingForm 
onAddUser={handleAddOrEditUser}
editingUser={editingUser}
onCancelEdit={cancelEdit}
/>
<UserList users={userDetails}
         searchResult={searchResult}
         onDelete={handleDeleteUser}
         onEdit={handleEditUser}
/>
  </div>
 );
}

export default App;
