'use strict';
function compareByScore(firstResult, secondResult) {
    return secondResult.score - firstResult.score || firstResult.duration - secondResult.duration;
}
function compareByDate(firstResult, secondResult) {
    return secondResult.date - firstResult.date;
}
function createRankingCell(text) {
    var cellElement = document.createElement('span');
    cellElement.className = 'ranking-cell';
    cellElement.textContent = text;
    return cellElement;
}
function createRankingRow(result) {
    var rowElement = document.createElement('li');
    rowElement.className = 'ranking-row';
    rowElement.appendChild(createRankingCell(result.name));
    rowElement.appendChild(createRankingCell(result.score));
    rowElement.appendChild(createRankingCell(new Date(result.date).toLocaleString('es-AR', { hour12: false })));
    rowElement.appendChild(createRankingCell(result.duration + ' s'));
    return rowElement;
}
function renderRanking(sortKey) {
    var results = loadResults().sort(sortKey === 'date' ? compareByDate : compareByScore);
    var resultIndex;
    while (rankingListElement.firstChild) {
        rankingListElement.removeChild(rankingListElement.firstChild);
    }
    for (resultIndex = 0; resultIndex < results.length; resultIndex++) {
        rankingListElement.appendChild(createRankingRow(results[resultIndex]));
    }
    rankingEmptyElement.classList.toggle('hidden', results.length > 0);
}
function selectRankingSort(sortKey) {
    var sortButtons = sortSelectorElement.querySelectorAll('.sort-button');
    var buttonIndex;
    for (buttonIndex = 0; buttonIndex < sortButtons.length; buttonIndex++) {
        sortButtons[buttonIndex].classList.toggle('selected', sortButtons[buttonIndex].dataset.sort === sortKey);
    }
    renderRanking(sortKey);
}
function showRankingModal() {
    selectRankingSort('score');
    rankingModalElement.classList.remove('hidden');
}
function hideRankingModal() {
    rankingModalElement.classList.add('hidden');
}
