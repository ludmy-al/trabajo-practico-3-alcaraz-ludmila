
addEventListener("DOMContentLoaded", async (event) => {

const response = await fetch('https://thesimpsonsapi.com/api/characters')
const data = await response.json();

console.log(data.item)

 data.item.array.forEach(personaje => {
    let colElement = ' <div class="container ">
  <div class="row w-100 d-flex flex-row mb-4">
    <div class="col">
      <div class="card" style="width: 18rem">
        <img src="$(personaje.image)" class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">
            Some quick example text to build on the card title and make up
            the bulk of the card’s content.
          </p>
          <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
      </div>
    </div>
  </div>
 </div> '
});




})