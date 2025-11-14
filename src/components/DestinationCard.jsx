// // src/components/DestinationCard.jsx
// import React from "react";
// import { Card, Button } from "react-bootstrap";

// function DestinationCard({ destination, onDelete }) {
//   return (
//     <Card className="mb-3">
//       <Card.Img variant="top" src={destination.imageUrl} />
//       <Card.Body>
//         <Card.Title>{destination.title}</Card.Title>
//         <Card.Subtitle className="mb-2 text-muted">Highlights:</Card.Subtitle>
//         <ul>
//           {destination.highlights.map((h, idx) => (
//             <li key={idx}>{h}</li>
//           ))}
//         </ul>
//         <Card.Subtitle className="mb-2 text-muted">Tips:</Card.Subtitle>
//         <ul>
//           {destination.tips.map((t, idx) => (
//             <li key={idx}>{t}</li>
//           ))}
//         </ul>
//         {onDelete && <Button variant="danger" onClick={() => onDelete(destination.id)}>Delete</Button>}
//       </Card.Body>
//     </Card>
//   );
// }

// export default DestinationCard;

import React from "react";
import { Card, Button } from "react-bootstrap";

function DestinationCard({ destination, onDelete }) {
  return (
    <Card className="mb-4 shadow-sm" style={{ borderRadius: "15px", overflow: "hidden", transition: "transform 0.3s" }}>
      <Card.Img 
        variant="top" 
        src={destination.imageUrl || "https://via.placeholder.com/300"} 
        style={{ transition: "transform 0.3s" }} 
      />
      <Card.Body>
        <Card.Title>{destination.title}</Card.Title>
        <div className="mb-2">
          {destination.highlights?.map((h, idx) => (
            <span key={idx} className="badge bg-info me-1">{h}</span>
          ))}
        </div>
        <Card.Text>
          {destination.description?.slice(0, 80)}...
        </Card.Text>
        <Button variant="danger" size="sm" onClick={() => onDelete(destination.id)}>Delete</Button>
      </Card.Body>
    </Card>
  );
}

export default DestinationCard;
