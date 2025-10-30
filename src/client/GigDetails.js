// import React from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import '../styles/GigDetails.css';

// const GigDetails = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { gig } = location.state || {};

//   if (!gig) return <p>Gig not found.</p>;

//   return (
//     <div className="gig-details-page">
//       <h2>{gig.title}</h2>
//       <p>Category: {gig.category}</p>
//       <p>Description: {gig.description}</p>
//       <p>Price: ${gig.price}</p>

//       <button onClick={() => navigate('/order-confirmation', { state: { gig } })}>
//         Hire
//       </button>
//       <button onClick={() => navigate('/client/browse')}>
//         Back
//       </button>
//     </div>
//   );
// };

// export default GigDetails;





import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppContext } from '../AppContext';
import '../styles/GigDetails.css';

const GigDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { gig } = location.state || {};
  const { hireGig } = useContext(AppContext);

  if (!gig) return <p>Gig not found.</p>;

  const handleHire = () => {
    hireGig(gig); // Add gig to orders
    navigate('/order-confirmation', { state: { gig } }); // Navigate to confirmation page
  };

  return (
    <div className="gig-details-page">
      <h2>{gig.title}</h2>
      <p>Category: {gig.category}</p>
      <p>Description: {gig.description}</p>
      <p>Price: ${gig.price}</p>

      <button onClick={handleHire} className="hire-btn">Hire</button>
      <button onClick={() => navigate('/client/browse')} className="back-btn">Back</button>
    </div>
  );
};

export default GigDetails;
