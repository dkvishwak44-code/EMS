import React, { useEffect, useState } from 'react'

const TaskListNumbers = ({data}) => {
  const [user, setUser] = useState(data);

 const Data =JSON.parse( localStorage.getItem('employees'));
  
  return (
    <div className='flex flex-col screen gap-5 mt-10 md:flex-row md:justify-between items-center '>
      {Data.map((emp,idx)=>{
        if(emp.id === data.id){
         return (
          <>
           <div className='flex flex-col justify-center items-center w-[90%] bg-blue-400 py-6 px-9 rounded-xl'>
        <h1 className='text-3xl font-semibold'>{emp.tasksCount.newTasks}</h1>
        <h3 className='text-xl font-medium'>New Task</h3>
       </div>

        <div className='flex flex-col justify-center items-center w-[90%] bg-red-400 py-6 px-9 rounded-xl'>
        <h1 className='text-3xl font-semibold'>{emp.tasksCount.completed}</h1>
        <h3 className='text-xl font-medium'>Completed Task</h3>
       </div>

        <div className='flex flex-col justify-center items-center w-[90%] bg-green-400 py-6 px-9 rounded-xl'>
        <h1 className='text-3xl font-semibold'>{emp.tasksCount.active}</h1>
        <h3 className='text-xl font-medium'>Accepted Task</h3>
       </div>

        <div className='flex flex-col justify-center items-center w-[90%] bg-yellow-400 py-6 px-9 rounded-xl'>
        <h1 className='text-3xl font-semibold'>{emp.tasksCount.failed}</h1>
        <h3 className='text-xl font-medium'>Falied Task</h3>
       </div>
          </>
         )
        }
      })
    }
    </div>
  )
}

export default TaskListNumbers
