const express = require("express");
const convert = require("xml-js");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// XML → JSON
app.post("/convertXMLtoJson", (req, res) => {
  const { data } = req.body;

  if (!data) {
    return res.status(400).json({ error: "No se recibió XML" });
  }

  try {
    const result = convert.xml2json(data, { compact: true, spaces: 2 });
    res.json({ result });
  } catch (error) {
    res.status(400).json({ error: "XML inválido" });
  }
});

// JSON → XML
app.post("/convertJsontoXML", (req, res) => {
  const { data } = req.body;

  if (!data) {
    return res.status(400).json({ error: "No se recibió JSON" });
  }

  try {
    const jsonObj = JSON.parse(data);
    const result = convert.json2xml(jsonObj, { compact: true, spaces: 2 });
    res.json({ result });
  } catch (error) {
    res.status(400).json({ error: "JSON inválido" });
  }
});

//  POKEAPI → JSON
app.get("/pokemon/json/:name", async (req, res) => {
  try {
    const name = req.params.name.toLowerCase();

    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);

    res.json({ result: response.data });
  } catch (error) {
    res.status(500).json({ error: "Pokémon no encontrado" });
  }
});

// POKEAPI → XML
app.get("/pokemon/xml/:name", async (req, res) => {
  try {
    const name = req.params.name.toLowerCase();

    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);

    const xml = convert.json2xml(response.data, { compact: true, spaces: 2 });

    res.set("Content-Type", "text/xml");
    res.send(xml);
  } catch (error) {
    res.status(500).send("Error obteniendo el Pokémon");
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});