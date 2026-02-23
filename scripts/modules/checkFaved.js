import { getFav } from '../modules/localeStorage.js';

const favList = getFav();
console.log(favList);

export function checkFaved(id) {
    for(let movie of favList) {
        if(id === movie) {
            document.querySelector(`#fig${id}`).dataset.faved = true
            document.querySelector(`#icon${id}`).src = "../res/icons/star-solid-full.svg"
        } 
    }
}