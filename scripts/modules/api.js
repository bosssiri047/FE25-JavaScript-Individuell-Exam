export async function fetchRecommendedMovies() {
    const response = await fetch('https://santosnr6.github.io/Data/favoritemovies.json');
    return await response.json();
}

export async function fetchOMDBlist(movies) {
    let OMDBlist = [];
    for await (let movie of movies) {
        try {
            const response = await fetch(`https://www.omdbapi.com/?apikey=bb97d4a3&i=${movie.imdbID}&plot=full`);
            const data = await response.json();
            OMDBlist.push(data);
        } catch (error) {
            console.error(error.message);
            return [];
        }
    }
    return OMDBlist;
}

export async function fetchOMDB(id) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=bb97d4a3&i=${id}&plot=full`);
        return await response.json();
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

export async function fetchSearchlist(keyword) {
    try {
        const response = await fetch(`http://www.omdbapi.com/?apikey=bb97d4a3&s=${keyword}}`);
        return await response.json();
    } catch (error) {
        console.error(error.message);
        return [];
    }
}