import { renderTrailer } from '../modules/caroussel.js';
import { createMovieCard } from '../components/movieCard.js';
import { createMovieDetails } from '../components/movie.js';
import { getElement, createElement, addClass, removeClass } from '../utils/domUtils.js';

let i = 1;

export function carousselRandomizerRender(randomizedCarousselMovies) {
    randomizedCarousselMovies.forEach(movie => {
        renderTrailer(movie, i);
        i++;
    });
}

export async function recRandomizerRender(list) {
    for (let movie of list) {
        getElement('.card-wrapper').innerHTML += await createMovieCard(movie);
    }
}

export async function movieRender(movieDetails) {
    getElement('.movie-panel').innerHTML += await createMovieDetails(movieDetails);
}

export async function searchListRender(list, limit){
    for(let i = 0; i < limit; i++) {
        getElement('.card-wrapper').innerHTML += await createMovieCard(list.Search[i]);
    }
}

export async function favoriteListRender(list){
    for (let movie of list) {
        getElement('.card-wrapper').innerHTML += await createMovieCard(movie);
    }
}