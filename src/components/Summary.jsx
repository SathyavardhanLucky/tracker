function Summary({

  completed,
  resetWeek

}){

  return(

    <div>

      <h2>
        Total Done:
        {completed}
      </h2>


      <button
        onClick={
          resetWeek
        }
      >
        Reset Week
      </button>

    </div>
  );
}

export default Summary;