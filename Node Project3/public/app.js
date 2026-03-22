// --------------------
// BOTONES CONVERSIÓN
// --------------------

const btn = document.getElementById("btn");
const btnXmlToJson = document.getElementById("xmltojson");
const btnJsonToXml = document.getElementById("jsontoxml");

// (si esta ruta no existe puedes ignorarla)
btn.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/convert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();
  document.getElementById("output").value = json.result;
});

// XML → JSON
btnXmlToJson.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/convertXMLtoJson", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();
  document.getElementById("output").value = json.result || json.error;
});

// JSON → XML
btnJsonToXml.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/convertJsontoXML", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();
  document.getElementById("output").value = json.result || json.error;
});


// --------------------
// POKEAPI
// --------------------

let pokemonData = null;

// Buscar Pokémon
document.getElementById("buscarPokemon").addEventListener("click", async () => {
  const name = document.getElementById("pokemonName").value;

  const res = await fetch(`/pokemon/json/${name}`);
  const data = await res.json();

  if (data.error) {
    alert(data.error);
    return;
  }

  pokemonData = data.result;

  mostrarImagen();
});

// Mostrar imagen
function mostrarImagen() {
  const div = document.getElementById("pokemonResultado");
  div.innerHTML = "";

  const img = document.createElement("img");
  img.src = pokemonData.sprites.front_default;

  div.appendChild(img);
}

// Mostrar habilidades
document.getElementById("verHabilidades").addEventListener("click", () => {
  if (!pokemonData) return;

  const div = document.getElementById("pokemonResultado");
  div.innerHTML = "";

  const ul = document.createElement("ul");

  pokemonData.abilities.forEach(h => {
    const li = document.createElement("li");
    li.textContent = h.ability.name;
    ul.appendChild(li);
  });

  div.appendChild(ul);
});

// Ver XML
document.getElementById("verXML").addEventListener("click", () => {
  const name = document.getElementById("pokemonName").value;
  window.open(`/pokemon/xml/${name}`, "_blank");
});