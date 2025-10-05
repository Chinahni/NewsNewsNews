// fashionserver.js

import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';    

const app = express()
app.use(cors());

const apiKey = "1a031a30-9739-11f0-907a-295d2b21eb1d";

app.get("/fashion", async (req, res) => {
  const brand = req.query.q;
  console.log("Server received request for brand:", brand);
  if (!brand) {
    return res.status(400).json({ error: "Brand is required" });
  }

  const url = `https://app.zenserp.com/api/v2/search?q=${encodeURIComponent(brand )}&tbm=nws&location=Nigeria&hl=en`;

  try {
    const response = await fetch(url, {
      headers: { apikey: apiKey },
    });
    console.log("Zenserp status:", response.status);
    const data = await response.json();
    res.json(data);
    console.log("Zenserp raw response:", data)
  } catch (err) {
    console.error("❌ Fetch error:", err);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});


app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
