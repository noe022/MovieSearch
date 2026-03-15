/**
 * Movie Search App
 * A simple movie search application using the OMDb API
 * 
 * @author Noelia Pérez Mojica
 * @version 0.2
 * @date 12/03/2026
*/

const searchBar = document.querySelector("#search-bar");
const title = document.querySelector("#title");
const image = document.querySelector("#image");
const year = document.querySelector("#year");
const posterGrid = document.querySelector("#posters-grid");
const movePageFirst = document.querySelector("#move-page-first");
const nextPage1 = document.querySelector("#next-page1");
const prevPage1 = document.querySelector("#previous-page1");
const movePage = document.querySelector("#move-page");
const nextPage2 = document.querySelector("#next-page2");
const prevPage2 = document.querySelector("#previous-page2");
const goUp = document.querySelector("#go-up");
const logo = document.querySelector("#logo")

const apiUrl = 'https://www.omdbapi.com/?apikey=6bd83bfe&'

let pageNumber = 1;
let actualSearch = '';

function searchMovies(actualSearch, pageNumber) {
  const response = fetch(apiUrl + 's=' + actualSearch + '&page=' + pageNumber)
  .then(response => response.json())
  .then(data => {
    posterGrid.innerHTML = '';
    movePageFirst.style.display = 'flex';
    movePage.style.display = 'flex';
    goUp.style.display = 'flex';

    data.Search.forEach(movie => {
      const card = document.createElement('div');
      card.classList.add('movie-card');

      const poster = document.createElement('img');
      poster.src = movie.Poster;

      const title = document.createElement('p');
      title.classList.add('movie-title');
      title.textContent = movie.Title;

      const year = document.createElement('p');
      year.classList.add('movie-year');
      year.textContent = movie.Year;

      card.appendChild(poster);
      card.appendChild(title);
      card.appendChild(year);
      posterGrid.appendChild(card);
    });
  })
  .catch(error => console.error('Error', error))
};

searchBar.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    pageNumber = 1;
    actualSearch = searchBar.value;
    searchMovies(actualSearch, pageNumber);
  }
});

nextPage1.addEventListener('click', function() {
  if (pageNumber < 3) {
    pageNumber++;
    searchMovies(actualSearch, pageNumber);
  }
});

prevPage1.addEventListener('click', function() {
  if (pageNumber > 1) {
    pageNumber--;
    searchMovies(actualSearch, pageNumber);
  }
});

nextPage2.addEventListener('click', function() {
  if (pageNumber < 3) {
    pageNumber++;
    searchMovies(actualSearch, pageNumber);
  }
});

prevPage2.addEventListener('click', function() {
  if (pageNumber > 1) {
    pageNumber--;
    searchMovies(actualSearch, pageNumber);
  }
});

goUp.addEventListener('click', function() {
  window.scrollTo(0,0);
});

logo.addEventListener('click', function(){
  location.reload();
});
