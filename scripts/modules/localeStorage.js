export function saveFav(id) {
    let favList = JSON.parse(localStorage.getItem('favorites')) || [];
    favList.push(id);
    localStorage.setItem('favorites', JSON.stringify(favList));
}

export function deleteFav(id) {
    let favList = JSON.parse(localStorage.getItem('favorites')) || [];
    favList.splice(favList.indexOf(id), 1);
    localStorage.setItem('favorites', JSON.stringify(favList));
}

export function getFav() {
    let favList = JSON.parse(localStorage.getItem('favorites')) || [];
    return favList;
}