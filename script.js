/**
 * Movie Search App
 * A simple movie search application using the OMDb API
 * 
 * @author Noelia Pérez Mojica
 * @version 0.1
 * @date 12/03/2026
*/

const searchBar = document.querySelector("#search-bar");
const nextPage = document.querySelector("#next-page");
const title = document.querySelector("#title");
const image = document.querySelector("#image");
const year = document.querySelector("#year");
const posterGrid = document.querySelector("#poster-grid"); 

const apiUrl = 'http://www.omdbapi.com/?apikey=6bd83bfe&'

let pageNumber = 1;
let actualSearch = '';

function searchMovies(actualSearch, pageNumber) {
  const response = fetch(apiUrl + 's=' + actualSearch + '&page=' + pageNumber)
  .then(response => response.json())
  .then(data => {
    title.innerHTML = '';
    image.innerHTML = '';
    year.innerHTML = '';
    data.Search.forEach(movie => {
      const p = document.createElement('p');
      p.textContent = movie.Title;
      title.appendChild(p);

      const poster = document.createElement('img');
      poster.src = movie.Poster;
      image.appendChild(poster);

      const yearNew = document.createElement('p');
      yearNew.textContent = movie.Year;
      year.appendChild(yearNew);
    });
  })
  .catch(error => console.error('Error', error))
};

searchBar.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    actualSearch = searchBar.value;
    searchMovies(actualSearch, pageNumber);
  }
});

nextPage.addEventListener('click', function() {
  if (pageNumber < 3) {
    pageNumber++;
    searchMovies(actualSearch, pageNumber);
  }
});
