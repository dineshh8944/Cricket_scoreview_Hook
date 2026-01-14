// import React from "react";
import React,{useEffect,useState} from "react";

const Cricket=()=>{
    const [over, setOver]=useState(0);
    const [wicket,setWicket]=useState(0);
    const [ball,setBall]=useState(0);
    const [score,setScore]=useState(0);
    const [runs,setRuns]=useState(0);

    useEffect(()=>{
        if(ball >= 0.6){
        setOver(over + 1)
        setBall(0)
        }
        else{
            setRuns(over + 0)
        }
    },[ball])


    const addScore=(runs)=>{
       setScore(score + runs);
       setBall(ball + 0.1);
    };

    // const addWicket=()=>{
    //     setWicket(wicket + 1)
    // }

//     useEffect(() => {
//   if (wicket >= 10) {
//     ; // function call
//   }
//   else{
//     setWicket(wicket >=10 (Allout))
//   }
// }, [wicket]);

// const addWicket=()=>{
//          if(wicket<10){
//             setWicket(wicket + 1)
//          }
// };
const addWicket = () => {
  if (wicket < 10) {
    setWicket(wicket + 1);
  }
};

    return(
        <div>
            <h1>Cricket Score:{score} Board</h1>
            <div>
                <h3>Over: {over}</h3>
                {/* <h3>Wicket: {wicket} {wicket === 10 && "(All out)"}</h3> */}
                <h3>Wicket: {wicket} {wicket === 10 && "(All Out)"}</h3>
                <h3>Ball: {ball}</h3>
                <h3>Score:{score}</h3>
                <label>Runs:{runs}</label>
            </div>
            <div>
                <button onClick={()=>addScore(1)} >run 1</button>
                <button onClick={()=>addScore(2)}>run 2</button>
                <button onClick={()=>addScore(3)}>run 3</button>
                <button onClick={()=>addScore(4)}>run 4</button>
                <button onClick={()=>addScore(5)}>run 5</button>

                {/* <button onClick={()=>addWicket(1)}>Wicket</button> */}

                {/* <button onClick={{addWicket} disabled={wicket === 10} }>Wicket</button> */}
                {/* <button onClick={addWicket} disabled={wicket === 10}>Wicket</button> */}

                <button onClick={addWicket} setWicket={wicket === 10 }>Wicket</button>


            </div>

        </div>
    )
};

export default Cricket