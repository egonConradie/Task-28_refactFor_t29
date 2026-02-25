import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [cars, setCars] = useState([]);
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    color: "",
    price: "",
    image: "",
  });
  const [editingId, setEditingId] = useState(null); // Track if we are editing a specific car

  // --- FETCH API: GET DATA
  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = () => {
    fetch("/api/cars") // Uses proxy
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching cars:", err));
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- SUBMIT: ADD OR UPDATE CAR
  const handleSubmit = (e) => {
    e.preventDefault();

    const url = editingId ? `/api/cars/${editingId}` : "/api/cars";
    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then(() => {
        fetchCars(); // Refresh list
        resetForm();
      })
      .catch((err) => console.error("Error saving car:", err));
  };

  // --- DELETE CAR
  const handleDelete = (id) => {
    fetch(`/api/cars/${id}`, { method: "DELETE" })
      .then(() => fetchCars())
      .catch((err) => console.error("Error deleting car:", err));
  };

  // Prepare form for editing
  const handleEdit = (car) => {
    setEditingId(car.id);
    setFormData({
      make: car.make,
      model: car.model,
      year: car.year,
      color: car.color,
      price: car.price,
      image: car.image,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      make: "",
      model: "",
      year: "",
      color: "",
      price: "",
      image: "",
    });
  };

  return (
    <div className="App">
      <header>
        <h1>Car Inventory Manager</h1>
      </header>

      <div className="container">
        {/* FORM SECTION */}
        <div className="form-section">
          <h2>{editingId ? "Edit Car" : "Add New Car"}</h2>
          <form onSubmit={handleSubmit}>
            <input
              name="make"
              placeholder="Make (e.g. Toyota)"
              value={formData.make}
              onChange={handleChange}
              required
            />
            <input
              name="model"
              placeholder="Model (e.g. Corolla)"
              value={formData.model}
              onChange={handleChange}
              required
            />
            <input
              name="year"
              type="number"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
              required
            />
            <input
              name="color"
              placeholder="Color"
              value={formData.color}
              onChange={handleChange}
              required
            />
            <input
              name="price"
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              required
            />
            <input
              name="image"
              placeholder="Image URL (Bonus)"
              value={formData.image}
              onChange={handleChange}
            />

            <button type="submit" className="save-btn">
              {editingId ? "Update Car" : "Add Car"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="cancel-btn">
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* CAR LIST SECTION [cite: 96] */}
        <div className="list-section">
          <h2>Current Inventory</h2>
          <div className="car-grid">
            {cars.map((car) => (
              <div key={car.id} className="car-card">
                {/* BONUS: Display Image  */}
                <img
                  src={car.image}
                  alt={car.model}
                  className="car-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/280x150?text=No+Image";
                  }}
                />
                <div className="car-details">
                  <h3>
                    {car.year} {car.make} {car.model}
                  </h3>
                  <p>
                    <strong>Color:</strong> {car.color}
                  </p>
                  <p>
                    <strong>Price:</strong> ${car.price}
                  </p>
                  <div className="actions">
                    <button
                      onClick={() => handleEdit(car)}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(car.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
