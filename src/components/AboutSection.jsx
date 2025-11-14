// import React from "react";
// import { Container } from "react-bootstrap";

// function AboutSection() {
//   return (
//     <div style={{ padding: "60px 0", backgroundColor: "#f8f9fa" }}>
//       <Container>
//         <h2>About Travel Destination Board</h2>
//         <p>
//           Share your favorite travel destinations with the community.
//           Explore beautiful locations, learn tips from others, and get inspired
//           to plan your next journey.
//         </p>
//       </Container>
//     </div>
//   );
// }

// export default AboutSection;

import React from "react";
import { Container } from "react-bootstrap";

function AboutSection() {
  return (
    <div style={{ padding: "80px 0", backgroundColor: "#eef2f7" }}>
      <Container
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Image Side */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
            alt="Travel Destination"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            }}
          />
        </div>

        {/* Text Side */}
        <div style={{ flex: "1", minWidth: "300px", textAlign: "left" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "20px",
              color: "#1c1c1c",
              fontWeight: "700",
            }}
          >
            About Voyage Vault
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "#555555",
            }}
          >
            Share your favorite travel destinations with the community. Explore
            beautiful locations, learn tips from others, and get inspired to plan
            your next journey.
          </p>
        </div>
      </Container>
    </div>
  );
}

export default AboutSection;

