const apiTodosLosPersonajes = "https://thesimpsonsapi.com/api/characters";
const urlApiIndividualPerso = "https://thesimpsonsapi.com/api/characters/1";
const sectionCard = document.querySelector("#section-card")
cons inputFiltrarPersonajes = document.querySelector("#input-busqueda")
const botonBuscar = document.querySelector("#boton-busqueda")

let personajes = [];

const obtenerPersonajes = async () => {
  try {
    const response = await fetch(apiTodosLosPersonajes)

    const data = await response.json()

    return data.results.slice(0, 10);

  } catch (error) {
    console.error("error al obtener personajes", error);
  }
}
