import React from 'react';
import '../styles/Orders.css';

const Orders = ({ orders }) => {
  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>
      {orders.length === 0 ? (
        <p className="no-orders">You haven't placed any orders yet.</p>
      ) : (
        <ul className="orders-list">
          {orders.map((gig, index) => (
            <li key={index} className="order-card">
              <div className="order-info">
                <h3>{gig.title}</h3>
                <p>Price: ${gig.price}</p>
              </div>
              <button className="order-btn">View Project</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Orders;
