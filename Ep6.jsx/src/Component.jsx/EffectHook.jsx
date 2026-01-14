// import React, { useState, useEffect } from 'react';

// const EffectHook = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       // const response = await fetch('/Component/Joe.json');
//       const response = await fetch('./data/Joe.json');
//       const jsonData = await response.json();
//       setData(jsonData.course);
//     };

//     fetchData();
//   }, []);

//   return (
//     <div>
//       <h1>Product List</h1>

//       <div>
//         {data.map((product) => (
//           <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
//             <h3>{product.name}</h3>
//             <p>Price: ₹{product.Price}</p>
//             <p>Category: {product.Catogory}</p>
//             <p>Status: {product.inStock ? "In Stock" : "Out of Stock"}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EffectHook;


