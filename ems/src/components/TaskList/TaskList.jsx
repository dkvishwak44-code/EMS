import React, { useEffect, useState } from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";
const TaskList = ({ data }) => {
  const employees = JSON.parse(localStorage.getItem("employees"));

  return (
    <div
      id="taskList"
      className=" flex h-[53%] overflow-x-auto w-full mt-10 py-5 items-center justify-start gap-5"
    >
      {employees.map((emp) => {
         
        if (emp.id == data) {
          return (
            <>
             {emp.tasks.map((el,idx) => {
            if (el.active) {
             return <AcceptTask key={idx} data={el} />;
            }
            if (el.newTask) {
              return <NewTask key={idx} data={el} />;
            }
            if (el.completed) {
              return <CompleteTask key={idx} data={el} />;
            }
            if (el.failed) {
              return <FailedTask key={idx} data={el} />;
            } 
          })}
            </>
          )
        } 
      })}
    </div>
  );
};

export default TaskList;
