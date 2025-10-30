import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/OrderConfirmation.css';

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { gig } = location.state || {};

  if (!gig) return <p>No order details found.</p>;

  return (
    <div className="order-confirmation">
      <h2>Order Confirmation</h2>
      <p>You hired <strong>{gig.title}</strong></p>
      <p>Category: {gig.category}</p>
      <p>Price: ${gig.price}</p>
      <button onClick={() => navigate('/client/browse')}>Back to Browse</button>
      <button onClick={() => navigate('/client')}>Back to Dashboard</button>
    </div>
  );
};

export default OrderConfirmation;
