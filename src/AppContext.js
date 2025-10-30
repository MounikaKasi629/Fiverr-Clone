import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);

  const hireGig = (gig) => {
    setOrders(prev => [...prev, gig]);
  };

  return (
    <AppContext.Provider value={{ orders, hireGig, user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};




// src/AppContext.js
// import React, { createContext, useState } from "react";

// export const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   const [user, setUser] = useState(null); // for login
//   const [orders, setOrders] = useState([]); // all client orders
//   const [freelancerEarnings, setFreelancerEarnings] = useState(0); // total earnings

//   // Add order and update earnings
//   const hireFreelancer = (gig) => {
//     setOrders((prev) => [...prev, { ...gig, date: new Date().toLocaleString() }]);
//     setFreelancerEarnings((prev) => prev + gig.price);
//   };

//   return (
//     <AppContext.Provider
//       value={{
//         user,
//         setUser,
//         orders,
//         hireFreelancer,
//         freelancerEarnings,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };
