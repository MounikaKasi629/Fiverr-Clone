


// import React, { useState, createContext } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// import Login from './auth/Login';
// import Signup from './auth/Signup';
// import Home from './Home';
// import ClientDashboard from './client/ClientDashboard';
// import FreelancerDashboard from './freelancer/FreelancerDashboard';
// import BrowseServices from './client/BrowseServices';
// import GigDetails from './client/GigDetails';
// import Orders from './client/Orders';
// import OrderConfirmation from './client/OrderConfirmation';

// // Create context
// export const AppContext = createContext();

// const App = () => {
//   const [orders, setOrders] = useState([]);
//   const [freelancerEarnings, setFreelancerEarnings] = useState(0);
//   const [user, setUser] = useState(null); // logged-in user

//   const hireFreelancer = (gig) => {
//     const newOrder = { ...gig, date: new Date().toLocaleString() };
//     setOrders((prev) => [...prev, newOrder]);
//     setFreelancerEarnings((prev) => prev + gig.price);
//     alert(`You hired ${gig.title} for $${gig.price}`);
//   };

//   return (
//     <AppContext.Provider value={{ orders, hireFreelancer, freelancerEarnings, user, setUser }}>
//       <Router>
//         <Routes>
//           <Route path="/" element={user ? <Navigate to="/home" /> : <Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/home" element={user ? <Home /> : <Navigate to="/" />} />
//           <Route path="/client" element={user ? <ClientDashboard /> : <Navigate to="/" />} />
//           <Route path="/client/browse" element={user ? <BrowseServices /> : <Navigate to="/" />} />
//           <Route path="/client/gig/:id" element={user ? <GigDetails /> : <Navigate to="/" />} />
//           <Route path="/client/orders" element={user ? <Orders /> : <Navigate to="/" />} />
//           <Route path="/client/order-confirmation" element={user ? <OrderConfirmation /> : <Navigate to="/" />} />
//           <Route path="/freelancer" element={user ? <FreelancerDashboard /> : <Navigate to="/" />} />
//         </Routes>
//       </Router>
//     </AppContext.Provider>
//   );
// };

// export default App;




import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';

import ClientDashboard from './client/ClientDashboard';
import BrowseServices from './client/BrowseServices';
import GigDetails from './client/GigDetails';
import OrderConfirmation from './client/OrderConfirmation';
import FreelancerDashboard from './freelancer/FreelancerDashboard';
import Login from './auth/Login';
import Signup from './auth/Signup';
import Home from './Home';

const App = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/client" element={<ClientDashboard />} />
          <Route path="/client/browse" element={<BrowseServices />} />
          <Route path="/client/gig/:id" element={<GigDetails />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/freelancer" element={<FreelancerDashboard />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;
