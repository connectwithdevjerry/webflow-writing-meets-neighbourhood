const dotenv = require("dotenv");
const express = require("express");
const axios = require("axios");

dotenv.config();

const app = express();
const cors = require("cors");

app.use(cors());

app.get("/api/cms", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.webflow.com/v2/collections/${process.env.COLLECTION_ID}/items`,
      {
        headers: {
          Authorization: `Bearer ${process.env.WEBFLOW_TOKEN}`,
          "accept-version": "1.0.0",
        },
      }
    );

    // Add CORS header so frontend can consume this
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.send(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch CMS data" });
  }
});

app.listen(3000, () => console.log("Proxy running on http://localhost:3000"));
