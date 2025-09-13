import React from 'react'

const CompleteTask = ({data}) => {
  return (
     <div className='flex-shrink-0 h-full bg-green-400 w-[300px] rounded-xl p-5'>
       <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
        <h4 className='text-sm'>{data.taskDate}</h4>
       </div>
       <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
       <p className='text-sm mt-2'>{data.taskDescription}</p>
       <div className='flex justify-center items-center mt-4'>
        <button className='bg-red-500 text-sm px-2 py-1'>complete</button>
       </div>
      </div>
  )
}

export default CompleteTask
