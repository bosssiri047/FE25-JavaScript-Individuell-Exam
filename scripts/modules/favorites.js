import { saveFav, deleteFav } from '../modules/localeStorage.js';
import { idFigSlicer } from '../utils/utils.js';

export function favBtnHandler () {
    const favBtnRef = document.querySelectorAll('.favBtn');
    for(let btn of favBtnRef) {
        btn.addEventListener('click', (event) => {
            if(btn.dataset.faved === "") {
                saveFav(idFigSlicer(btn.id));
                document.querySelector(`#icon${idFigSlicer(btn.id)}`).src = "../res/icons/star-solid-full.svg";
                btn.dataset.faved = true;
            } else {
                deleteFav(idFigSlicer(btn.id));
                document.querySelector(`#icon${idFigSlicer(btn.id)}`).src = "../res/icons/star-regular-full.svg";
                btn.dataset.faved = '';
            }
        });
    }
}
    