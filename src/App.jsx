// // src/App.jsx
// import React, { useState, useEffect } from "react";
// import { Container, Row, Col, Button } from "react-bootstrap";
// import Header from "./components/Header";
// import DestinationCard from "./components/DestinationCard";
// import AddDestinationModal from "./components/AddDestinationModal";
// import { addDestination, listenToDestinations, deleteDestination } from "./services/destinationService";

// function App() {
//   const [destinations, setDestinations] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     // Real-time listener
//     const unsubscribe = listenToDestinations(setDestinations);
//     return () => unsubscribe(); // clean up listener on unmount
//   }, []);

//   // Add new destination
//   const handleAdd = async (destination) => {
//     await addDestination(destination);
//   };

//   // Delete destination
//   const handleDelete = async (id) => {
//     const success = await deleteDestination(id);
//     if (!success) alert("You can only delete your own destinations!");
//   };

//   return (
//     <>
//       <Header />
//       <Container>
//         <Button className="mb-3" onClick={() => setShowModal(true)}>Add Destination</Button>

//         <Row>
//           {destinations.map(dest => (
//             <Col key={dest.id} xs={12} sm={6} md={4} lg={3}>
//               <DestinationCard destination={dest} onDelete={handleDelete} />
//             </Col>
//           ))}
//         </Row>

//         <AddDestinationModal 
//           show={showModal} 
//           handleClose={() => setShowModal(false)} 
//           handleAdd={handleAdd} 
//         />
//       </Container>
//     </>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import AddDestinationPage from "./pages/AddDestinationPage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/add" element={<AddDestinationPage />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

