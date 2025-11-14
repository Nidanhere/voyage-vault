import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <div style={{ backgroundColor: "#343a40", color: "white", padding: "20px 0", marginTop: "40px" }}>
      <Container className="text-center">
        &copy; 2025 Travel Destination Board. All Rights Reserved.
      </Container>
    </div>
  );
}

export default Footer;

