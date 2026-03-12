const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static("public"));

app.post("/location", (req, res) => {
  const { lat, lon } = req.body;

  const data = {
    latitude: lat,
    longitude: lon,
    maps: `https://www.google.com/maps?q=${lat},${lon}`
  };

  res.json(data);
});

app.listen(PORT, () => {
  console.log("GPS Microservice Running");
});