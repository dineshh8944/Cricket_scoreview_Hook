// import React, { useEffect } from 'react';
// import {useState} from 'react';
// //Example-1 and ex2 this without Array

// const Ep6=()=>{
//     const[num1,setNum1]=useState(0);
    
//     useEffect(()=>{
//         setNum1(100);
//         console.log("From to there Effect");
//     },[])

//     console.log("num1", num1);


//     return(
//         <div>
//               <p>{num1}</p>
//               <button onClick={()=>setNum1 ((curr)=> curr + 1)}>Button</button>

{/* 
              <button onClick={()=>num1=>((curr)=>{
              return curr +1
               }) }>Add</button> */}
//          </div>
//     )
// }

///Example 3

// const Ep6=()=>{
//     const[num1,setNum1]=useState(0);
//     const[num2,setNum2]=useState(1000);
    
//     useEffect(()=>{
//         setNum1(100);
//         console.log("From to there Effect");
//     },[num1,num2])

//     console.log("num1",num1);

//     return(
//         <div>
//               <p>{num1}</p>
//               <button onClick={()=>setNum1 ((curr)=> curr + 1)}>Button</button>

//               <p>{num2}</p>
//               <button onClick={()=>setNum2 ((curr)=> curr + 1)}>Add</button>
//        </div>
//       );
//   };

//Example-4 

// const Ep6=()=>{
//     const[num1,setNum1]=useState(1);
//     const[num2,setNum2]=useState(10);

//     useEffect(()=>{
//         setNum1(100);
//         console.log("from useEffect");

//         return()=>{
//             setNum1(100);
//             console.log("memory cleaned");

//         }
//     },[num1,num2]);

//     return(
//         <div>
//             <h1>{num1}</h1>
//             <button onClick={()=>setNum1((curr)=>curr+4)}>Add</button>

//             <h1>{num2}</h1>
//             <button onClick={()=>setNum2((curr)=>curr+2)}>Add</button>
//         </div>
//     )
// }


// export default Ep6