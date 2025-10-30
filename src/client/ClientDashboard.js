import React, { useState,useContext } from 'react';
import BrowseServices from './BrowseServices';
import Orders from './Orders';
import '../styles/ClientDashboard.css';
import TopRightNavbar from "../components/TopRightNavbar";
import { AppContext } from "../AppContext";

const ClientDashboard = () => {
  //const { orders, hireFreelancer } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('browse');
  const [orders, setOrders] = useState([]);
  const [selectedGig, setSelectedGig] = useState(null);

  const handleHire = (gig) => {
    setOrders([...orders, gig]);
    setActiveTab('orders');
    setSelectedGig(null);
  };

  return (
    <div className="client-dashboard">
      <TopRightNavbar />
      <h1 className="dashboard-title">Client Dashboard</h1>
      <div className="dashboard-nav">
        <button className={activeTab === 'browse' ? 'active' : ''} onClick={() => { setActiveTab('browse'); setSelectedGig(null); }}>
          Browse Services
        </button>
        <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => { setActiveTab('orders'); setSelectedGig(null); }}>
          My Orders
        </button>
      </div>

      <div className="dashboard-content-card">
        {selectedGig ? (
          <BrowseServices selectedGig={selectedGig} onHire={handleHire} />
        ) : activeTab === 'browse' ? (
          <BrowseServices onSelectGig={setSelectedGig} onHire={handleHire} />
        ) : (
          <Orders orders={orders} />
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;




