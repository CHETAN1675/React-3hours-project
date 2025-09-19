import './UserList.css';

const UserList = (props)=>{
    const usersToShow = props.searchResult
    ? props.searchResult === "notfound"
      ? []
      : [props.searchResult]
    : props.users;

  if (usersToShow.length === 0) {
    return <p>Nothing Present</p>;
  }
    return(
        <ul className='user-list'>
          {usersToShow.map((user)=>(
                <li key={user.id}>
                 <span>{user.name} - {user.seatnumber}</span>
            <span className="user-actions"> 
                 <button className="edit-btn" onClick={() => props.onDelete(user.id)}>Delete</button>
          <button className="delete-btn" onClick={() => props.onEdit(user)}>Edit</button> 
          </span>
                </li>
                ))}
        </ul>
    );
};
export default UserList;