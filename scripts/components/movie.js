import { checkImageExists } from '../utils/imageChecker.js';

export async function createMovieDetails(movie) {
    if(await checkImageExists(movie)) {
        return `
            <h2 class="movie-title">${movie.Title}</h2>
            <figure data-faved="" class="favBtn" id="fig${movie.imdbID}">   
                    <img class="favIcon filter-yellow" src="../res/icons/star-regular-full.svg" id="icon${movie.imdbID}" alt="Star Icon">
                </figure>
            <img class="movie-poster" id="${movie.imdbID}" src="${movie.Poster}" alt="Movie Poster">
            <section class="movie-details-wrapper">
                <section class="movie-details__top">
                    <h4>Rated: ${movie.Rated}</h4>
                    <h4>Genre: ${movie.Genre}</h4>
                    <h4>Runtime: ${movie.Runtime}</h4>
                    <h4>Released: ${movie.Released}</h4>
                    <h4>Rating: ${movie.imdbRating}</h4>
                </section>

                <section class="movie-details__middle">
                    <h3>Plot</h3>
                    <p>${movie.Plot}</p>
                </section>

                <section class="movie-details__bottom">
                    <section class="director-wrapper">
                        <h3>Director</h3>
                        <p>${movie.Director}</p>
                    </section>
                    <section class="writer-wrapper">
                        <h3>Writer</h3>
                        <p>${movie.Writer}</p>
                    </section>
                    <section class="actor-wrapper">
                        <h3>Actors</h3>
                        <p>${movie.Actors}</p>
                    </section>
                </section>
            </section>
    `;
    } else {
        return `
            <h2 class="movieTitle">${movie.Title}</h2>
            <img class="movie-poster" id="${movie.imdbID}" src="../res/icons/missing-poster.svg" alt="Missing Poster">
            <section class="movieDetails-wrapper">
                <figure data-faved="" class="favBtn" id="fig${movie.imdbID}">   
                    <img class="favIcon filter-yellow" src="../res/icons/star-regular-full.svg" id="icon${movie.imdbID}" alt="Star Icon">
                </figure>
                <section class="movieDetails-top">
                    <h4>Rated: ${movie.Rated}</h4>
                    <h4>Genre: ${movie.Genre}</h4>
                    <h4>Runtime: ${movie.Runtime}</h4>
                    <h4>Released: ${movie.Released}</h4>
                    <h4>Rating: ${movie.imdbRating}</h4>
                </section>

                <section class="movieDetails-middle">
                    <h3>Plot</h3>
                    <p>${movie.Plot}</p>
                </section>

                <section class="movieDetails-bottom">
                    <section class="director-wrapper">
                        <h3>Director</h3>
                        <p>${movie.Director}</p>
                    </section>
                    <section class="writer-wrapper">
                        <h3>Writer</h3>
                        <p>${movie.Writer}</p>
                    </section>
                    <section class="actor-wrapper">
                        <h3>Actors</h3>
                        <p>${movie.Actors}</p>
                    </section>
                </section>
            </section>
    `;
    }

    
}