// // src/components/AddDestinationModal.jsx
// import React, { useState } from "react";
// import { Modal, Button, Form } from "react-bootstrap";

// function AddDestinationModal({ show, handleClose, handleAdd }) {
//   const [title, setTitle] = useState("");
//   const [highlights, setHighlights] = useState("");
//   const [tips, setTips] = useState("");
//   const [imageUrl, setImageUrl] = useState("");

//   const submit = () => {
//     handleAdd({
//       title,
//       highlights: highlights.split(",").map(h => h.trim()),
//       tips: tips.split(",").map(t => t.trim()),
//       imageUrl
//     });
//     setTitle(""); setHighlights(""); setTips(""); setImageUrl("");
//     handleClose();
//   };

//   return (
//     <Modal show={show} onHide={handleClose}>
//       <Modal.Header closeButton>
//         <Modal.Title>Add Destination</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <Form>
//           <Form.Group className="mb-2">
//             <Form.Label>Title</Form.Label>
//             <Form.Control value={title} onChange={e => setTitle(e.target.value)} />
//           </Form.Group>
//           <Form.Group className="mb-2">
//             <Form.Label>Highlights (comma separated)</Form.Label>
//             <Form.Control value={highlights} onChange={e => setHighlights(e.target.value)} />
//           </Form.Group>
//           <Form.Group className="mb-2">
//             <Form.Label>Tips (comma separated)</Form.Label>
//             <Form.Control value={tips} onChange={e => setTips(e.target.value)} />
//           </Form.Group>
//           <Form.Group className="mb-2">
//             <Form.Label>Image URL</Form.Label>
//             <Form.Control value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
//           </Form.Group>
//         </Form>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={handleClose}>Cancel</Button>
//         <Button variant="primary" onClick={submit}>Add</Button>
//       </Modal.Footer>
//     </Modal>
//   );
// }

// export default AddDestinationModal;

import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

function AddDestinationModal({ show, handleClose, handleAdd }) {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [highlights, setHighlights] = useState("");
  const [description, setDescription] = useState("");

  const submit = () => {
    if (!title) return alert("Title required");
    handleAdd({
      title,
      imageUrl,
      highlights: highlights.split(",").map(h => h.trim()),
      description
    });
    setTitle(""); setImageUrl(""); setHighlights(""); setDescription("");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Add Destination</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Title</Form.Label>
            <Form.Control value={title} onChange={e => setTitle(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Image URL</Form.Label>
            <Form.Control value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Highlights (comma separated)</Form.Label>
            <Form.Control value={highlights} onChange={e => setHighlights(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Close</Button>
        <Button variant="primary" onClick={submit}>Add</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AddDestinationModal;
