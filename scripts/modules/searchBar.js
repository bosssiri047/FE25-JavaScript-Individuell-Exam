export function searcher(searchBtnRef, searchBarRef) {
    searchBarRef.addEventListener('keydown', (event)=>{ if(event.code === 'Enter') location.href = `/search.html?s=${searchBarRef.value}`});
    searchBtnRef.addEventListener('click', (event) => {location.href = `/search.html?s=${searchBarRef.value}`});
}