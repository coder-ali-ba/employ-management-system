
import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../TaskList/TaskList'


function EmployDashboard() {
   
  return (
    <div className='px-10 py-3 bg-[#1c1c1c] '>
      <Header />
      <TaskListNumber />
      <TaskList />
    </div>
    
  )
}

export default EmployDashboard
