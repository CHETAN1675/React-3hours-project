import classes from './Header.module.css'
import Card from '../UI/Card'
const Header= (props)=>{
return(
<Card>
<header className={classes.header}>
<h1 className={classes.title}>Student Manager</h1>
<p className={classes.studentCount}>Total Students:{props.totalCount}</p>
<button className={classes.addButton}
  onClick = {props.onAddClick}>Add New Student</button>
    </header>
</Card>
);
};
export default Header;