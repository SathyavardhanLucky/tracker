 const week = [

  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun"
];


function TaskCard({

  task,
  toggleDay,
  deleteTask

}){

  return(

    <div
      className=
      "taskCard"
    >

      <h3>
        {task.name}
      </h3>

      <p>
        {task.category}
      </p>


      <div
        className=
        "days"
      >

        {
          week.map(

          (day,index)=>(

            <label
              key={index}
            >

              {day}

              <input

                type=
                "checkbox"

                checked={
                  task.days[
                    index
                  ]
                }

                onChange={()=>

                  toggleDay(

                    task.id,
                    index

                  )
                }

              />

            </label>
          ))
        }

      </div>


      <button

        className=
        "deleteBtn"

        onClick={()=>

          deleteTask(
            task.id
          )
        }

      >
        Delete
      </button>

    </div>
  );
}

export default TaskCard;