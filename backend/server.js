const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post("/api/evaluate", async (req, res) => {
  const {
    name_first,
    name_last,
    address_line_1,
    address_line_2,
    address_city,
    address_state,
    address_postal_code,
    address_country_code,
    document_ssn,
    email_address,
    birth_date,
  } = req.body;

  if (!name_first || !name_last || !document_ssn || !birth_date) {
    return res.status(400).json({
      error: "Missing required fields. Please fill out the entire form.",
    });
  }

  const credentials = `${process.env.ALLOY_TOKEN}:${process.env.ALLOY_SECRET}`;
  const base64Credentials = Buffer.from(credentials).toString("base64");
  const authHeader = `Basic ${base64Credentials}`;

  try {
    console.log(`Submitting evaluation for: ${name_first} ${name_last}`);

    const alloyResponse = await fetch(
      "https://sandbox.alloy.co/v1/evaluations/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify({
          name_first,
          name_last,
          address_line_1,
          address_line_2,
          address_city,
          address_state,
          address_postal_code,
          address_country_code,
          document_ssn,
          email_address,
          birth_date,
        }),
      }
    );

    const alloyData = await alloyResponse.json();
    console.log("Alloy response:", JSON.stringify(alloyData, null, 2));

    if (!alloyResponse.ok) {
      console.error("Alloy API error:", alloyData);
      return res.status(alloyResponse.status).json({
        error: alloyData.message || "Alloy API returned an error.",
        details: alloyData,
      });
    }

    const outcome = alloyData?.summary?.outcome;

    return res.json({
      outcome,
      raw: alloyData,
    });

  } catch (error) {
    console.error("Server error calling Alloy:", error.message);
    return res.status(500).json({
      error: "Internal server error. Could not reach Alloy API.",
    });
  }
});

app.get("/", (req, res) => {
  res.json({ status: "Moola backend is running! 🌿" });
});

app.listen(PORT, () => {
  console.log(`\n✅ Moola backend running at http://localhost:${PORT}`);
  console.log(`   Submit applications to http://localhost:${PORT}/api/evaluate\n`);
});