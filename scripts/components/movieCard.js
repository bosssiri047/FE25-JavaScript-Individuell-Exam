import { checkImageExists } from '../utils/imageChecker.js';

export async function createMovieCard(movie) {
    if(await checkImageExists(movie)) {
        return `
        <article class="movie-card" id="${movie.imdbID}">
            <figure data-faved="" class="favBtn" id="fig${movie.imdbID}">   
                <img class="favIcon filter-yellow" src="../res/icons/star-regular-full.svg" id="icon${movie.imdbID}" alt="Star Icon">
            </figure>
            <img class="card-poster" src="${movie.Poster}" id="${movie.imdbID}" alt="Movie Poster"></img>
            <h3 class="card-title"">${movie.Title}</h2>
        </article>
    `;
    } else {
        return `
        <article class="movie-card" id="${movie.imdbID}">
            <figure data-faved="" class="favBtn" id="fig${movie.imdbID}">   
                <img class="favIcon filter-yellow" src="../res/icons/star-regular-full.svg" id="icon${movie.imdbID}" alt="Star Icon">
            </figure>
            <img class="card-poster" src="../res/icons/missing-poster.svg" id="${movie.imdbID}" alt="Missing Poster">
            <h3 class="card-title"">${movie.Title}</h2>
        </article>
    `;
    }
}