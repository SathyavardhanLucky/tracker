import { useState } from "react";

function AddTask({
  addTask
}){

  const [name,setName] =
    useState("");

  const [
    category,
    setCategory
  ] = useState("Study");


  const handleAdd = ()=>{

    addTask(
      name,
      category
    );

    setName("");
  };


  return(

    <div className="topBox">

      <input

        value={name}

        placeholder=
        "Enter task"

        onChange={(e)=>

          setName(
            e.target.value
          )
        }
      />


      <select

        value={category}

        onChange={(e)=>

          setCategory(
            e.target.value
          )
        }
      >

        <div>
        <button onClick={() => setCategory("Study")}>Study</button>
        <button onClick={() => setCategory("Fitness")}>Fitness</button>
        <button onClick={() => setCategory("Health")}>Health</button>
        <button onClick={() => setCategory("Personal")}>Personal</button>
        </div>
        <option>
          Study
        </option>

        <option>
          Fitness
        </option>

        <option>
          Health
        </option>

        <option>
          Personal
        </option>

      </select>


      <button
        onClick={
          handleAdd
        }
      >
        Add
      </button>

    </div>
  );
}

export default AddTask;