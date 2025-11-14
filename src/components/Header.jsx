
// import React from "react";
// import { Navbar, Container } from "react-bootstrap";

// function Header() {
//   return (
//     <Navbar bg="dark" variant="dark" className="mb-4">
//       <Container>
//         <Navbar.Brand>Travel Destination Board</Navbar.Brand>
//       </Container>
//     </Navbar>
//   );
// }

// export default Header;
// src/components/Header.jsx
import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

function Header() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand>Voyage Vault</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <LinkContainer to="/"><Nav.Link>Home</Nav.Link></LinkContainer>
            <LinkContainer to="/explore"><Nav.Link>Explore</Nav.Link></LinkContainer>
            <LinkContainer to="/add"><Nav.Link>Add</Nav.Link></LinkContainer>
            <LinkContainer to="/about"><Nav.Link>About</Nav.Link></LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;


