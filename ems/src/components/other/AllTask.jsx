import React, { useContext } from "react";

const AllTask = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
 
  return (
    <div
      className="bg-[#1c1c1c] p-5 mt-5 rounded "
      id="AllTask"
    >
        <div className="bg-red-400 py-1 mb-2 px-1 md:py-2  flex justify-between gap-2 rounded text-sm md:text-lg  md:px-4 md:font-bold">
            <h1 className="w-1/5">Employee Name</h1>
            <h3 className="w-1/5">New Task</h3>
            <h5 className="w-1/5">Active Task</h5>
            <h5 className="w-1/5">Completed</h5>
            <h5 className="w-1/5">Failed</h5>
          </div>
      {employees.map((el,idx) => {
        return (
          <div key={idx} className=" py-2  mb-2 px-4 flex justify-between rounded border-2 border-emerald-500 md:text-lg md:font-medium">
            <h1  className="w-1/5 ">{el.firstName}</h1>
            <h3  className="w-1/5 text-blue-400">{el.tasksCount.newTasks}</h3>
            <h5  className="w-1/5 text-yellow-400">{el.tasksCount.active}</h5>
            <h5  className="w-1/5 text-green-600">{el.tasksCount.completed}</h5>
            <h5  className="w-1/5 text-red-600">{el.tasksCount.failed}</h5>
          </div>
        );
      })}
    </div>
  );
};

export default AllTask;
