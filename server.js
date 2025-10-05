const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); 

// Simuleer data van stoelen
const chairs = [
  { id: 1, isOccupied: true },
  { id: 2, isOccupied: false },
  { id: 3, isOccupied: true },
  { id: 4, isOccupied: false },
];

// GET-endpoint voor alle stoelen
app.get("/api/chairs", (req, res) => {
  res.json({ chairs });
});

// NIEUW: PUT-endpoint om één stoel te updaten
app.put("/api/chairs/:id", (req, res) => {
  const chairId = parseInt(req.params.id);
  const { isOccupied } = req.body;

  const chair = chairs.find(c => c.id === chairId);
  if (!chair) return res.status(404).json({ error: "Chair not found" });

  chair.isOccupied = isOccupied;
  res.json({ message: `Chair ${chairId} updated`, chair });
});

// Start de server
const PORT = 3000;
app.listen(PORT, () => console.log(` Chair API draait op http://localhost:${PORT}`));
