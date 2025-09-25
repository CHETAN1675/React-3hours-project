import StudentDashboard from './components/Modal/StudentDashboard/StudentDashboard'
import { StudentProvider } from './StudentContext/StudentContext'


function App() {
 return(
 <StudentProvider>
    <StudentDashboard/>
 </StudentProvider>
 )
}

export default App
