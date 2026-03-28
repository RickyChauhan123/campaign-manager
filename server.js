const express = require('express');
const cors =require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let pages = [
  { id: 1, name: "Car Deals India" },
  { id: 2, name: "Travel Diaries" }
];

let campaigns = [];

app.get('/pages', (req, res) => res.json(pages));

app.post('/campaign', (req, res) => {
  const campaign = { id: Date.now(), ...req.body };
  campaigns.push(campaign);
  res.json(campaign);
});

app.get('/campaigns', (req, res) => res.json(campaigns));

app.delete('/campaign/:id', (req, res) => {
  campaigns = campaigns.filter(c => c.id !== Number(req.params.id));
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running on port 3000"));