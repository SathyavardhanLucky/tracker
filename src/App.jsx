import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import AddTask from "./components/AddTask";
import ProgressBar from "./components/ProgressBar";
import TaskCard from "./components/TaskCard";
import Summary from "./components/Summary";

function App() {

  const [tasks, setTasks] =
    useState([]);


  const addTask = (
    name,
    category
  ) => {

    if(name==="") return;

    setTasks([
      ...tasks,

      {
        id: Date.now(),
        name,
        category,

        days:[
          false,false,false,
          false,false,false,
          false
        ]
      }
    ]);
  };



  const toggleDay = (
    taskId,
    dayIndex
  ) => {

    const updated =
      tasks.map((task)=>{

        if(task.id===taskId){

          const newDays =
            [...task.days];

          newDays[dayIndex] =
          !newDays[dayIndex];

          return {
            ...task,
            days:newDays
          };
        }

        return task;
      });

    setTasks(updated);
  };



  const deleteTask = (id)=>{

    setTasks(
      tasks.filter(
        (task)=>
        task.id!==id
      )
    );
  };



  const resetWeek = ()=>{

    const updated =
      tasks.map((task)=>({

        ...task,

        days:[
          false,false,false,
          false,false,false,
          false
        ]
      }));

    setTasks(updated);
  };



  const completed =
    tasks.reduce(

      (count,task)=>

      count +
      task.days.filter(
        (day)=>day
      ).length,

      0
    );


  const total =
    tasks.length * 7;


  return (

    <div className="container">

      <Header />

      <AddTask
        addTask={addTask}
      />

      <ProgressBar
        completed={completed}
        total={total}
      />


      {
        tasks.map((task)=>(

          <TaskCard

            key={task.id}

            task={task}

            toggleDay={
              toggleDay
            }

            deleteTask={
              deleteTask
            }

          />
        ))
      }


      <Summary

        completed={
          completed
        }

        resetWeek={
          resetWeek
        }

      />

    </div>
  );
}

export default App;