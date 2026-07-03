const apiTodosLosPersonajes = "https://thesimpsonsapi.com/api/characters";
const urlApiIndividualPerso = "https://thesimpsonsapi.com/api/characters/1";
const sectionCard = document.querySelector("#section-card");
const inputFiltrarPersonajes = document.querySelector("#input-busqueda");
const botonBuscar = document.querySelector("#boton-busqueda");

// estos son todos los ID que necesito para el modal
const modalNombre = document.querySelector("#modal-nombre");
const modalImagen = document.querySelector("#modal-imagen");
const modalEdad = document.querySelector("#modal-edad");
const modalNacimiento = document.querySelector("#modal-nacimiento");
const modalGenero = document.querySelector("#modal-genero");
const modalOcupacion = document.querySelector("#modal-ocupacion");
const modalEstado = document.querySelector("#modal-estado");
const modalFrase = document.querySelector("#modal-frase");

let personajes = [];

const obtenerPersonajes = async () => {
  try {
    const response = await fetch(apiTodosLosPersonajes);

    const data = await response.json();

    return data.results.slice(0, 10);
  } catch (error) {
    console.error("error al obtener personajes", error);
  }
};

const misPersonajes = async () => {
  const mostrarPersonajes = await obtenerPersonajes();
  personajes = mostrarPersonajes;
  renderizarPersonajes(personajes);
  // console.log(personajes);
};

const renderizarPersonajes = (personajesRender) => {
  sectionCard.innerHTML = " ";

  personajesRender.forEach((personaje) => {
    const urlImagenCompleta = `https://cdn.thesimpsonsapi.com/500${personaje.portrait_path}`;

    sectionCard.innerHTML += `
            <div class="col-md-3 p-2">
                <div class="card h-100 bg-light bg-opacity-75">
                    <img src="${urlImagenCompleta}" class="card-img-top" alt="${personaje.name}">
                    <div class="card-body">
                        <h5 class="card-title">${personaje.name}</h5>
                        <p>Ocupación: ${personaje.occupation}</p>
                        <p>Estado: ${personaje.status}</p>
                        <button class="btn btn-primary" data-id="${personaje.id}">Ver detalle</button>
                    </div>
                </div>
            </div>
  
        `;
  });
};

misPersonajes();

const filtrarPersonajes = () => {
  const texto = inputFiltrarPersonajes.value.toLowerCase().trim();

  if (texto === "") {
    renderizarPersonajes(personajes);
    return;
  }

  const filtrados = personajes.filter((personaje) =>
    personaje.name.toLowerCase().includes(texto),
  );

  if (filtrados.length === 0) {
    sectionCard.innerHTML = `<p class="text-center w-100">No se encontraron personajes con el nombre "${texto}"</p>`;
  } else {
    renderizarPersonajes(filtrados);
  }
};

const mostrarModal = (personaje) => {
  modalNombre.innerText = personaje.name;
  modalImagen.src = `https://cdn.thesimpsonsapi.com/500${personaje.portrait_path}`;
  modalEdad.innerText = personaje.age || "Desconocida";
  modalNacimi.innerText = personaje.birthdate || "Desconocida";
  modalGenero.innerText = personaje.gender;
  modalOcupac.innerText = personaje.occupation;
  modalEstado.innerText = personaje.status;

  modalFrase.innerText =
    personaje.phrases && personaje.phrases.length > 0
      ? personaje.phrases
      : "Sin frases disponibles";

  const myModal = new bootstrap.Modal(document.getElementById("detalleModal"));
};

botonBuscar.addEventListener("click", filtrarPersonajes);

sectionCard.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-id")) {
    const id = Number(e.target.getAttribute("data-id"));
    const personaje = personajes.find((p) => p.id === id);
    if (personaje) mostrarModal(personaje);
  }
});

inputFiltrarPersonajes.addEventListener("keyup", (event) => {
  if (event.key === "Enter") filtrarPersonajes();
});
