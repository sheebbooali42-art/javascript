// WEATHER

const APIKey = "9e1ac06a6f72dc48dc80d70b4f040583";
let form = document.querySelector("form");
let input = document.querySelector("#cityName");
let response = document.querySelector("#response");

response.style.display = "none";

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // page reload hone se rokta hai

  let cityName = input.value;

  if (cityName == "") {
    response.style.display = "none";
    return;
  }

  let fetchdata = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${APIKey}`,
  );

  let finalres = await fetchdata.json();

  response.style.display = "block";

  if (finalres.cod == "404" || finalres.cod == "400") {
    response.innerHTML = "City not found";
  } else {
    let { name, sys, weather, main } = finalres;

    response.innerHTML = `
<h2>${name} <mark>${sys.country}</mark></h2>
<h1>${main.temp}°C</h1>
<img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png">
<p>${weather[0].description}</p>
`;
  }
});






const showMovies = (movies) => {
  movieContainer.innerHTML = "";

  movies.forEach((data) => {
    const div = document.createElement("div");
    div.classList.add("col-md-4");

    let poster = data.poster_path
      ? IMGPATH + data.poster_path
      : "https://via.placeholder.com/500x750";

    div.innerHTML = `
      <div class="card position-relative h-100 shadow">
        <img src="${poster}" class="card-img-top">

        <div class="card-body">
          <h5 class="card-title">${data.title}</h5>
          <p class="card-text">${data.overview.slice(0, 120)}...</p>
        </div>

        <div class="card-footer d-flex justify-content-between align-items-center">
          <span class="badge bg-warning text-dark">${data.vote_average}</span>
          <button class="btn btn-primary btn-sm">Watch Now</button>
        </div>
      </div>
    `;

    movieContainer.appendChild(div);
  });
};

const search = document.querySelector("#inp");

search.addEventListener("keyup", (e) => {
  if (e.target.value !== "") {
    getMovies(SEARCHAPI + e.target.value);
  } else {
    getMovies(TOP_MOVIES_APIURL);
  }
});
