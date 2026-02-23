import { fetchRecommendedMovies, fetchOMDB, fetchSearchlist } from './modules/api.js';
import { randomizer } from './utils/utils.js';
import { carousselRandomizerRender, recRandomizerRender, movieRender, searchListRender, favoriteListRender } from './modules/gui.js';
import { searcher } from './modules/searchBar.js';
import { favBtnHandler } from './modules/favorites.js';
import { checkFaved } from './modules/checkFaved.js';
import { getFav } from './modules/localeStorage.js';

if(window.location.pathname === '/' || window.location.pathname.includes ('index.html')) {
    console.log('index.html');
    pageSetup();

} else if(window.location.pathname.includes('favorites.html')) {
    console.log('favorites.html');
    favoritesSetup();

} else if(window.location.pathname.includes('movie.html')) {
    console.log('movie.html');
    movieSetup();

} else if(window.location.pathname.includes('search.html')) {
    console.log('search.html');
    searchSetup();
}

const carousselTrailers = 5;
const movieRecs = 20;
const movieSearches = 10;

async function pageSetup() {
    const movies = await fetchRecommendedMovies();
    const randomizedCarousselMovies = randomizer(movies, carousselTrailers);
    const randomizedRecMovies = randomizer(movies, movieRecs);
    const searchBtnRef = document.querySelector('#searchBtn');
    const searchBarRef = document.querySelector('#searchInput');
    
    console.log(movies);
    console.log(randomizedCarousselMovies);

    //Pick 5 random movies from recommended movies for caroussel
    carousselRandomizerRender(randomizedCarousselMovies);
    console.log(randomizedRecMovies);

    //Render 20 random recommended movies
    await recRandomizerRender(randomizedRecMovies);

    //Handle the search bar and the search button
    searcher(searchBtnRef, searchBarRef);

    //Handle favorite button
    favBtnHandler();

    //Handle if a movie is already favorited
    for(let movie of randomizedRecMovies) {
        checkFaved(movie.imdbID);
    }

    //Add click listener to the recommended movie posters
    const recListRef = document.querySelectorAll('.card-poster');
    for(let movie of recListRef) {
        movie.addEventListener('click', (event) => {location.href = `/movie.html?movie=${movie.id}`});
    }
}

async function movieSetup() {
    //Use url link to get movie ID
    const params = new URLSearchParams(window.location.search);
    const id = params.get('movie');
    const movieDetails = await fetchOMDB(id);

    console.log(movieDetails);
    await movieRender(movieDetails);

    favBtnHandler();
    checkFaved(id);
}

async function searchSetup() {
    //Use url link to get search string
    const params = new URLSearchParams(window.location.search);
    const keyword = params.get('s');
    const searchList = await fetchSearchlist(keyword)
   
    console.log(searchList);
    await searchListRender(searchList, movieSearches);

    favBtnHandler();
    for(let movie of searchList.Search) {
        checkFaved(movie.imdbID);
    }

    const recListRef = document.querySelectorAll('.card-poster');
    for(let movie of recListRef) {
        movie.addEventListener('click', (event) => {location.href = `/movie.html?movie=${movie.id}`});
    }
}

async function favoritesSetup() {
    //Get favorite list from localestorage
    const favList = getFav();
    const OMDBlist = [];
    
    for(let id of favList){
        OMDBlist.push(await fetchOMDB(id));
    }

    console.log(OMDBlist);
    await favoriteListRender(OMDBlist);

    favBtnHandler();
    for(let movie of OMDBlist) {
        checkFaved(movie.imdbID);
    }

    const recListRef = document.querySelectorAll('.card-poster');
    for(let movie of recListRef) {
        movie.addEventListener('click', (event) => {location.href = `/movie.html?movie=${movie.id}`});
    }

}