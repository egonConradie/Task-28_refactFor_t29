// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080; // Backend runs on 8080

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Mock Database (List of Cars)
let cars = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2020,
    color: "Silver",
    price: 20000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/2019_Toyota_Corolla_LE_sedan_%28USA%29_front_view.jpg/280px-2019_Toyota_Corolla_LE_sedan_%28USA%29_front_view.jpg",
  },
  {
    id: 2,
    make: "Ford",
    model: "Mustang",
    year: 2021,
    color: "Red",
    price: 35000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/2018_Ford_Mustang_GT_5.0.jpg/280px-2018_Ford_Mustang_GT_5.0.jpg",
  },
];

// --- ROUTES ---

// 1. GET: Get all cars
app.get("/api/cars", (req, res) => {
  res.json(cars); // [cite: 107]
});

// 2. POST: Add a new car
app.post("/api/cars", (req, res) => {
  const newCar = {
    id: Date.now(), // simple unique ID
    make: req.body.make,
    model: req.body.model,
    year: req.body.year,
    color: req.body.color,
    price: req.body.price,
    image:
      req.body.image || "https://via.placeholder.com/280x150?text=No+Image",
  };
  cars.push(newCar);
  res.json({ message: "Car added successfully", car: newCar });
});

// 3. PUT: Update a specific car
app.put("/api/cars/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cars.findIndex((car) => car.id === id);

  if (index !== -1) {
    // Update only provided fields
    cars[index] = { ...cars[index], ...req.body };
    res.json({ message: "Car updated", car: cars[index] });
  } else {
    res.status(404).json({ message: "Car not found" });
  }
});

// 4. DELETE: Delete a car
app.delete("/api/cars/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = cars.length;
  cars = cars.filter((car) => car.id !== id);

  if (cars.length < initialLength) {
    res.json({ message: "Car deleted successfully" });
  } else {
    res.status(404).json({ message: "Car not found" });
  }
});

// --- DEPLOYMENT SETUP ---
// Serve static React files in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend/build")));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "build", "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
