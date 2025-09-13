import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
const CreateTask = () => {
     const {register,handleSubmit, formState:{errors,isSubmitting},reset} = useForm();

     const onSubmit = (data)=>{

          const {taskTitle , taskDate , category,taskDescription ,assignTo} = data;
           const  newTask = {taskTitle,taskDate,category,taskDescription,active:false,newTask:true,completed:false,failed:false}; 
          let employees = JSON.parse(localStorage.getItem('employees'));
     
          employees.forEach((emp,idx) => {
             if(emp.firstName === assignTo){
               // emp.tasks.push(newTask);
               employees[idx].tasks.push(newTask);
               employees[idx].tasksCount.newTasks +=1;
               employees[idx].tasksCount.total +=1;
               localStorage.setItem('employees',JSON.stringify(employees));
               alert('Data added successfully')
             }
          });
            
          //reset all data
          reset();
          
     }


  return (
     <form onSubmit={handleSubmit(onSubmit)}  className=' flex flex-col mt-10 px-3 justify-between items-center bg-[#1C1C1C] rounded mx-2 py-5 md:flex-row md:gap-20'>
    <div className='flex flex-col gap-3 w-[90%]'>
       <div className='w-full'>
              <h3>Task Title</h3>
              <input {...register('taskTitle',
                {
                    required : "Task title is require"
               }
              )} className='border-1 w-full px-2 font- py-1 rounded outline-none ' type="text" placeholder='Enter the Task Title'/>
              {errors.taskTitle && <span className='text-sm text-red-500'>{errors.taskTitle.message}</span>}
       </div>
        <div>
             <h3>Date</h3>
             <input {...register('taskDate' ,
                {
                    required : "Date is require"
               }
             )} className='border-1 w-full px-2 font- py-1 rounded outline-none' type="Date"  />
              {errors.taskDate && <span className='text-sm text-red-500'>{errors.taskDate.message}</span>}
        </div>
         <div>
             <h3>Assign To</h3>
             <input {...register("assignTo",
               {
                    required: "Employee name is required"
               }
             )} className='border-1 w-full px-2 font- py-1 rounded outline-none' type="text" placeholder='employee name' />
             {errors.assignTo && <span className='text-sm text-red-500'>{errors.assignTo.message}</span>}
         </div>
        <div>
             <h3>Category</h3>
             <input {...register("category",{
               required : " category is required"
             })} className='border-1 w-full px-2 font- py-1 rounded outline-none' type="text" placeholder='design,dev,etc.'/>
             {errors.category && <span className='text-sm text-red-500'>{errors.category.message}</span>}
        </div>
    </div>
    <div className='w-[90%]'>
         <h3>Description</h3>
        <textarea {...register('taskDescription',{
          required : "discription is required"
        })} className='border-1 resize-none w-full rounded outline-none p-2' placeholder='Descripton...' rows={6}></textarea>
        {errors.taskDescription && <span className='text-sm text-red-500'>{errors.taskDescription.message}</span>}
       <input type = {isSubmitting ? 'Submitting...' : 'Submit'} value="Create Task "  disabled={isSubmitting} className='text-center bg-green-400 font-medium w-full py-1 mt-2 rounded'/>
     </div>
   </form>
  )
}

export default CreateTask
