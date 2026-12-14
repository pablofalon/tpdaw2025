'use strict';
var RESULTS_STORAGE_KEY = 'minesweeperResults';
var BASE_SCORES = { 8: 1000, 12: 2500, 16: 4000 };
function calculateScore(didWin, boardSize, seconds) {
    if (!didWin) {
        return 0;
    }
    return Math.max(BASE_SCORES[boardSize] - seconds, 0);
}
function loadResults() {
    var storedResults;
    try {
        storedResults = JSON.parse(localStorage.getItem(RESULTS_STORAGE_KEY));
    } catch (error) {
        return [];
    }
    if (!Array.isArray(storedResults)) {
        return [];
    }
    return storedResults;
}
function saveResult(name, didWin, boardSize, seconds) {
    var results = loadResults();
    results.push({
        name: name,
        score: calculateScore(didWin, boardSize, seconds),
        date: Date.now(),
        duration: seconds
    });
    try {
        localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(results));
    } catch (error) {
        return;
    }
}
