import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/GigCard.css';

const GigCard = ({ gig }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/gig/${gig.id}`, { state: { gig } });
  };

  return (
    <div className="gig-card">
      <h3>{gig.title}</h3>
      <p>Category: {gig.category}</p>
      <p>Price: ${gig.price}</p>
      <button onClick={handleViewDetails}>View Details</button>
      <button>Hire Freelancer</button>
    </div>
  );
};

export default GigCard;




