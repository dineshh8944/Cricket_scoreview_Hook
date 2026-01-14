// fetching data from api

// import React from 'react';
// import { useState,useEffect } from 'react';

// const Tfetch = () => {

//   const [data, setData] = useState([]); 

//     useEffect(() => {
//       const fetchData = async () => {
//         try {
//         // const response = await fetch ('https://geek-jokes.sameerkumar.website/api?format=json') //('https://fakestoreapi.com/products');
//           const jsonData = await response.json(); // Await the .json() call
//           setData(jsonData);
//            // Set the fetched data
//         } catch (err) {
//           console.log(err);
//         }
//       };
  
//       fetchData();//function declaretion  
//       });

//   console.log(data,"after rendering data")
//   return (

//       {
//         "course": [
//         {
//             "id":1,
//             "name":"Laptop",
//             "Price":55000,
//             "Catogory":"Electronics",
//             "inStock":true
//         },
//         {
//             "id":2,
//             "name":"mobile Phone",
//             "Price":25000,
//             "Catogory":"Electronics",
//             "inStock":false
//         },
//         {
//             "id":3,
//             "name":"Headphones",
//             "Price":2000,
//             "Catogory":"Accessories",
//             "inStock":true
//         },
//         {
//             "id":4,
//             "name":"keyBoard",
//             "Price":1500,
//             "Catogory":"Acessories",
//             "inStock":true
//         }
//     ]
//     // console.log(course);
//       }
    
//   )
// }

// export default Tfetch 