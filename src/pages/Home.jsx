// import React, { useState, useEffect } from "react";
// import { Container, Row, Col, Button } from "react-bootstrap";
// import Hero from "../components/Hero";
// import DestinationCard from "../components/DestinationCard";
// import AddDestinationModal from "../components/AddDestinationModal";
// import { addDestination, listenToDestinations, deleteDestination } from "../services/destinationService";

// function Home() {
//   const [destinations, setDestinations] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     const unsubscribe = listenToDestinations(setDestinations);
//     return () => unsubscribe();
//   }, []);

//   const handleAdd = async (destination) => {
//     await addDestination(destination);
//   };

//   const handleDelete = async (id) => {
//     const success = await deleteDestination(id);
//     if (!success) alert("You can only delete your own destinations!");
//   };

//   return (
//     <>
//       <Hero />
//       <Container className="mt-4">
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

// export default Home;
import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import DestinationCard from "../components/DestinationCard";
import AddDestinationModal from "../components/AddDestinationModal";
import { addDestination, listenToDestinations, deleteDestination } from "../services/destinationService";

function Home() {
  const [destinations, setDestinations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const unsubscribe = listenToDestinations(setDestinations);
    return () => unsubscribe();
  }, []);

  const handleAdd = async (destination) => {
    await addDestination(destination);
  };

  const handleDelete = async (id) => {
    const success = await deleteDestination(id);
    if (!success) alert("You can only delete your own destinations!");
  };

  const scrollToGrid = () => {
    gridRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Hero scrollToGrid={scrollToGrid} />
      <AboutSection />
      <Container className="mt-4" ref={gridRef}>
        <Button className="mb-3" onClick={() => setShowModal(true)}>Add Destination</Button>
        <Row>
          {destinations.map(dest => (
            <Col key={dest.id} xs={12} sm={6} md={4} lg={3}>
              <DestinationCard destination={dest} onDelete={handleDelete} />
            </Col>
          ))}
        </Row>
        <AddDestinationModal 
          show={showModal} 
          handleClose={() => setShowModal(false)} 
          handleAdd={handleAdd} 
        />
      </Container>
    </>
  );
}

export default Home;
