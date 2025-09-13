import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data,setUser}) => {
  

  return (
    <div className='text-white md:p-10 bg-[#1C1C1C] h-screen  px-3'>
      <Header data={data} setUser={setUser} />
      <TaskListNumbers data={data}/>
      <TaskList data={data.id}/>
    </div>
  )
}

export default EmployeeDashboard
