// import React from "react";

// function Explore() {
//   return (
//     <div style={{ padding: "60px", textAlign: "center" }}>
//       <h2>Explore Page</h2>
//       <p>Filter or search destinations will go here.</p>
//     </div>
//   );
// }

// export default Explore;

import React, { useState } from "react";

const destinations = [
  { id: 1, name: "Bali, Indonesia", category: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Swiss Alps, Switzerland", category: "Mountain", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Paris, France", category: "City", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Maldives", category: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" },
  { id: 5, name: "Kyoto, Japan", category: "City", image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=400&q=80" },
];

function Explore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredDestinations = destinations.filter(
    (dest) =>
      (selectedCategory === "All" || dest.category === selectedCategory) &&
      dest.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "60px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Explore Destinations</h2>

      {/* Search Bar */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Search destinations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "10px 15px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
      </div>

      {/* Filter Buttons */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        {["All", "Beach", "Mountain", "City"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              margin: "0 10px",
              padding: "10px 20px",
              borderRadius: "20px",
              border: selectedCategory === cat ? "2px solid #007bff" : "1px solid #ccc",
              backgroundColor: selectedCategory === cat ? "#007bff" : "#fff",
              color: selectedCategory === cat ? "#fff" : "#333",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Destinations Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredDestinations.map((dest) => (
          <div
            key={dest.id}
            style={{
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img src={dest.image} alt={dest.name} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <div style={{ padding: "15px", textAlign: "center" }}>
              <h3 style={{ margin: 0 }}>{dest.name}</h3>
              <p style={{ color: "#777", margin: "5px 0 0 0" }}>{dest.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Explore;
