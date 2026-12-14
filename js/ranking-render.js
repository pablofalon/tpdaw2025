'use strict';
function compareByScore(firstResult, secondResult) {
    return secondResult.score - firstResult.score || firstResult.duration - secondResult.duration;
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
function renderRanking() {
    var results = loadResults().sort(compareByScore);
    var resultIndex;
    while (rankingListElement.firstChild) {
        rankingListElement.removeChild(rankingListElement.firstChild);
    }
    for (resultIndex = 0; resultIndex < results.length; resultIndex++) {
        rankingListElement.appendChild(createRankingRow(results[resultIndex]));
    }
    rankingEmptyElement.classList.toggle('hidden', results.length > 0);
}
function showRankingModal() {
    renderRanking();
    rankingModalElement.classList.remove('hidden');
}
function hideRankingModal() {
    rankingModalElement.classList.add('hidden');
}
