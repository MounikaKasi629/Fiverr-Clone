


import React, { useState } from 'react';
import '../styles/ClientDashboard.css';
//import '../styles/FreelancerDashboard.css';
import TopRightNavbar from "../components/TopRightNavbar";


const FreelancerDashboard = () => {
  const [activeTab, setActiveTab] = useState('gigs');
  const [gigs, setGigs] = useState([
    { title: 'Logo Design', price: 50, description: 'Professional logo for your brand.' },
    { title: 'Web Development', price: 200, description: 'Responsive modern websites.' },
  ]);
  const [newGig, setNewGig] = useState({ title: '', price: '', description: '' });
  const [earnings, setEarnings] = useState(0);

  const handleAddGig = (e) => {
    e.preventDefault();
    if (newGig.title && newGig.price) {
      setGigs([...gigs, newGig]);
      setNewGig({ title: '', price: '', description: '' });
      alert('Gig added successfully!');
    }
  };

  return (
    <div className="freelancer-dashboard">
      <TopRightNavbar />
      <h1 className="dashboard-title">Freelancer Dashboard</h1>
      <div className="dashboard-nav">
        <button className={activeTab === 'gigs' ? 'active' : ''} onClick={() => setActiveTab('gigs')}>My Gigs</button>
        <button className={activeTab === 'add' ? 'active' : ''} onClick={() => setActiveTab('add')}>Add Gig</button>
        <button className={activeTab === 'earnings' ? 'active' : ''} onClick={() => setActiveTab('earnings')}>Earnings</button>
      </div>

      <div className="dashboard-content-card">
        {activeTab === 'gigs' && gigs.map((gig, i) => (
          <div key={i} className="gig-card">
            <h3>{gig.title}</h3>
            <p>{gig.description}</p>
            <p><strong>${gig.price}</strong></p>
          </div>
        ))}

        {activeTab === 'add' && (
          <form className="add-gig-form" onSubmit={handleAddGig}>
            <input type="text" placeholder="Gig Title" value={newGig.title} onChange={e => setNewGig({...newGig, title: e.target.value})} required />
            <input type="number" placeholder="Price" value={newGig.price} onChange={e => setNewGig({...newGig, price: e.target.value})} required />
            <textarea placeholder="Description" value={newGig.description} onChange={e => setNewGig({...newGig, description: e.target.value})}></textarea>
            <button type="submit">Add Gig</button>
          </form>
        )}

        {activeTab === 'earnings' && (
          <div className="earnings-card">
            <h2>Total Earnings</h2>
            <p>${earnings}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FreelancerDashboard;



// import React, { useState, useContext } from "react";
// import '../styles/ClientDashboard.css';
// import "../styles/FreelancerDashboard.css";
// import { AppContext } from "../AppContext";

// const FreelancerDashboard = () => {
//   const [activeTab, setActiveTab] = useState("gigs");
//   const [gigs, setGigs] = useState([
//     { title: "Logo Design", price: 50, description: "Professional logo" },
//     { title: "Web Development", price: 200, description: "Responsive websites" },
//   ]);
//   const [newGig, setNewGig] = useState({ title: "", price: "", description: "" });
//   const { freelancerEarnings } = useContext(AppContext); // ✅ use global earnings

//   const handleAddGig = (e) => {
//     e.preventDefault();
//     if (newGig.title && newGig.price) {
//       setGigs([...gigs, newGig]);
//       setNewGig({ title: "", price: "", description: "" });
//       alert("Gig added successfully!");
//     }
//   };

//   return (
//     <div className="freelancer-dashboard">
//       <h1 className="dashboard-title">Freelancer Dashboard</h1>
//       <div className="dashboard-nav">
//         <button className={activeTab === "gigs" ? "active" : ""} onClick={() => setActiveTab("gigs")}>My Gigs</button>
//         <button className={activeTab === "add" ? "active" : ""} onClick={() => setActiveTab("add")}>Add Gig</button>
//         <button className={activeTab === "earnings" ? "active" : ""} onClick={() => setActiveTab("earnings")}>Earnings</button>
//       </div>

//       <div className="dashboard-content">
//         {activeTab === "gigs" && (
//           <div className="gigs-list">
//             {gigs.map((gig, idx) => (
//               <div key={idx} className="gig-card">
//                 <h3>{gig.title}</h3>
//                 <p>{gig.description}</p>
//                 <p><strong>${gig.price}</strong></p>
//               </div>
//             ))}
//           </div>
//         )}

//         {activeTab === "add" && (
//           <form className="add-gig-form" onSubmit={handleAddGig}>
//             <h2>Add New Gig</h2>
//             <input type="text" placeholder="Gig Title" value={newGig.title} onChange={(e) => setNewGig({ ...newGig, title: e.target.value })} required />
//             <input type="number" placeholder="Price" value={newGig.price} onChange={(e) => setNewGig({ ...newGig, price: e.target.value })} required />
//             <textarea placeholder="Description" value={newGig.description} onChange={(e) => setNewGig({ ...newGig, description: e.target.value })}></textarea>
//             <button type="submit">Add Gig</button>
//           </form>
//         )}

//         {activeTab === "earnings" && (
//           <div className="earnings-card">
//             <h2>Total Earnings</h2>
//             <p>${freelancerEarnings}</p>
//             <p>(Updated when clients hire your gigs)</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FreelancerDashboard;
