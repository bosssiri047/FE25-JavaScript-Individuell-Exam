export async function checkImageExists(movie) {
    try {
        const response = await fetch(movie.Poster, { method: "HEAD" });
        if(!response.ok) {
            throw new Error('Image does not exist on ' + movie.Title);
        }
        return true;
    } catch (error) {
        console.log(error.message);
        return false;
    }
}