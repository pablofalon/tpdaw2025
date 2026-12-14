'use strict';
function isValidPlayerName(name) {
    var trimmedName = name.trim();
    return /^[A-Za-zÀ-ÖØ-öø-ÿ ]+$/.test(trimmedName) && trimmedName.replace(/ /g, '').length >= 3;
}
function handleNameSubmit() {
    var enteredName = playerNameInputElement.value;
    if (isValidPlayerName(enteredName)) {
        playerName = enteredName.trim();
        nameErrorElement.classList.add('hidden');
        nameModalElement.classList.add('hidden');
        resetGame();
    } else {
        nameErrorElement.classList.remove('hidden');
    }
}
function handleDifficultyButtonClick(clickEvent) {
    var targetElement = clickEvent.target;
    var difficultyButtons;
    var buttonIndex;
    if (!targetElement.classList.contains('difficulty-button')) {
        return;
    }
    difficultyButtons = difficultySelectorElement.querySelectorAll('.difficulty-button');
    for (buttonIndex = 0; buttonIndex < difficultyButtons.length; buttonIndex++) {
        difficultyButtons[buttonIndex].classList.remove('selected');
    }
    targetElement.classList.add('selected');
    setDifficulty(parseInt(targetElement.dataset.size, 10), parseInt(targetElement.dataset.mines, 10));
}
function handleBoardClick(clickEvent) {
    var targetElement = clickEvent.target;
    var row;
    var col;
    if (!targetElement.classList.contains('board-cell')) {
        return;
    }
    row = parseInt(targetElement.dataset.row, 10);
    col = parseInt(targetElement.dataset.col, 10);
    if (gameBoard[row][col].isRevealed) {
        chordCell(row, col);
    } else {
        revealCell(row, col);
    }
}
function handleBoardRightClick(clickEvent) {
    var targetElement = clickEvent.target;
    var row;
    var col;
    clickEvent.preventDefault();
    if (!targetElement.classList.contains('board-cell')) {
        return;
    }
    row = parseInt(targetElement.dataset.row, 10);
    col = parseInt(targetElement.dataset.col, 10);
    toggleFlag(row, col);
}
function handleResetButtonClick() {
    resetGame();
}
function handleResultCloseButtonClick() {
    hideResultModal();
}
function handleRankingButtonClick() {
    showRankingModal();
}
function handleRankingCloseButtonClick() {
    hideRankingModal();
}
function handleSortButtonClick(clickEvent) {
    if (clickEvent.target.classList.contains('sort-button')) {
        selectRankingSort(clickEvent.target.dataset.sort);
    }
}
function handleKeyDown(keyEvent) {
    if (keyEvent.target.tagName.toLowerCase() === 'input') {
        return;
    }
    if (!nameModalElement.classList.contains('hidden') || !configErrorModalElement.classList.contains('hidden') || !rankingModalElement.classList.contains('hidden')) {
        return;
    }
    if (keyEvent.code === 'Space') {
        keyEvent.preventDefault();
        resetGame();
    }
}
function attachEventListeners() {
    nameSubmitButtonElement.addEventListener('click', handleNameSubmit);
    difficultySelectorElement.addEventListener('click', handleDifficultyButtonClick);
    gameBoardElement.addEventListener('click', handleBoardClick);
    gameBoardElement.addEventListener('contextmenu', handleBoardRightClick);
    resetButtonElement.addEventListener('click', handleResetButtonClick);
    resultRestartButtonElement.addEventListener('click', handleResetButtonClick);
    resultCloseButtonElement.addEventListener('click', handleResultCloseButtonClick);
    rankingButtonElement.addEventListener('click', handleRankingButtonClick);
    rankingCloseButtonElement.addEventListener('click', handleRankingCloseButtonClick);
    sortSelectorElement.addEventListener('click', handleSortButtonClick);
    document.addEventListener('keydown', handleKeyDown);
}
document.addEventListener('DOMContentLoaded', attachEventListeners);
