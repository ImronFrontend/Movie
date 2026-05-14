const API_KEY = "c65fcde9&";
const BASE_URL = `http://www.omdbapi.com/?apikey=${API_KEY}`;

const elLoading = document.querySelector(".loading");
const elList = document.querySelector(".cards");
const elForm = document.querySelector(".search-form");
const elInput = document.querySelector(".search-input");

const getData = (url) => {
  elLoading.innerHTML = "Loading...";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      showData(data);
    })
    .catch((err) => {
      console.error(err);
      elList.innerHTML = `<p class="error">Po prikolu</p>`;
    })
    .finally(() => {
      elLoading.innerHTML = "";
    });
};

elForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = elInput.value.trim();
  if (query) {
    getData(`${BASE_URL}&s=${query}`);
  }
});

// Initial load
getData(`${BASE_URL}&s=Spider`);
function showData(movies) {
  elList.innerHTML = "";
  if(movies.Response === "True") {
    const { Search } = movies;
    Search.forEach((element) => {
      elList.innerHTML += `
      <div class="card">
        <img src="${element.Poster !== 'N/A' ? element.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${element.Title}">
        <div class="card-content">
          <h3>${element.Title}</h3>
          <div class="info">
            <span class="year">${element.Year}</span>
            <span class="type">${element.Type}</span>
          </div>
        </div>
      </div>
      `;
      console.log(element);
    });
  } else {
    elList.innerHTML = `<p class="error">Netu Filma</p>`;
    console.log("not found");
  }
}
