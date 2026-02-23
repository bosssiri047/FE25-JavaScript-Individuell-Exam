export function randomizer(movies, limiter) {
    const randomized = [];
    for (let i = 0; i < limiter; i++) {
        let randomedMovie = movies[Math.floor(Math.random() * movies.length)];
        while(listChecker(randomized, randomedMovie)){
            randomedMovie = movies[Math.floor(Math.random() * movies.length)];
        }
        randomized.push(randomedMovie);
    }
    return randomized;
}

function listChecker(randomized, randomedMovie) {
    for (let j = 0; j < randomized.length; j++){
            if(randomized[j] === randomedMovie) {
                return true;
            }
        }
    return false;
}

export function idFigSlicer(figID) {
    return figID.slice(3);
}