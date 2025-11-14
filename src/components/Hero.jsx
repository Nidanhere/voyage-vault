import React from "react";
import { Container, Button } from "react-bootstrap";

function Hero({ scrollToGrid }) {
  const heroStyle = {
    height: "80vh",
    backgroundImage: "url('https://images.travelandleisureasia.com/wp-content/uploads/sites/3/2024/01/15134114/kashmir-deepanshu-nayak.jpeg?tr=w-1200,q-60')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    textAlign: "center"
  };

  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)"
  };

  const contentStyle = {
    position: "relative",
    zIndex: 2
  };

  return (
    <div style={heroStyle}>
      <div style={overlayStyle}></div>
      <Container style={contentStyle}>
        <h1>Explore Amazing Destinations</h1>
        <p>Discover, share, and get inspired for your next adventure!</p>
        <Button variant="primary" size="lg" onClick={scrollToGrid}>View Destinations</Button>
      </Container>
    </div>
  );
}

export default Hero;
