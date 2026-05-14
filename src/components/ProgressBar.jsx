function ProgressBar({

  completed,
  total

}){

  const percent =

    total===0
    ? 0
    : Math.floor(
      completed
      / total *100
    );


  return(

    <div>

      <h2>
        Progress:
        {percent}%
      </h2>


      <div
        className=
        "progressBar"
      >

        <div

          className=
          "progress"

          style={{
            width:
            percent+"%"
          }}

        >
        </div>

      </div>

    </div>
  );
}

export default ProgressBar;