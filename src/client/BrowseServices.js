import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/BrowseServices.css';

const BrowseServices = () => {
  const navigate = useNavigate();

  const gigs = [
    { id: 1, title: 'Logo Design', category: 'Design', price: 50, description: 'Creative professional logo.' },
    { id: 2, title: 'Web Development', category: 'Development', price: 200, description: 'Responsive modern website.' },
    { id: 3, title: 'Content Writing', category: 'Writing', price: 40, description: 'SEO-friendly content.' },
  ];

  return (
    <div className="browse-container">
      <h2>Browse Services</h2>
      <div className="gig-list">
        {gigs.map((gig) => (
          <div key={gig.id} className="gig-card">
            <h3>{gig.title}</h3>
            <p>{gig.category}</p>
            <p>${gig.price}</p>
            <button onClick={() => navigate(`/client/gig/${gig.id}`, { state: { gig } })}>
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseServices;
