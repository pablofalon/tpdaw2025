'use strict';
var nameModalElement;
var playerNameInputElement;
var nameErrorElement;
var nameSubmitButtonElement;
var difficultySelectorElement;
var gameBoardElement;
var mineCounterElement;
var timerDisplayElement;
var resetButtonElement;
var resultModalElement;
var resultTitleElement;
var resultMessageElement;
var configErrorModalElement;
var resultRestartButtonElement;
var resultCloseButtonElement;
var rankingButtonElement;
var rankingModalElement;
var rankingListElement;
var rankingEmptyElement;
var rankingCloseButtonElement;
function initializeDom() {
    nameModalElement = document.getElementById('name-modal');
    playerNameInputElement = document.getElementById('player-name-input');
    nameErrorElement = document.getElementById('name-error');
    nameSubmitButtonElement = document.getElementById('name-submit-button');
    difficultySelectorElement = document.getElementById('difficulty-selector');
    gameBoardElement = document.getElementById('game-board');
    mineCounterElement = document.getElementById('mine-counter');
    timerDisplayElement = document.getElementById('timer-display');
    resetButtonElement = document.getElementById('reset-button');
    resultModalElement = document.getElementById('result-modal');
    resultTitleElement = document.getElementById('result-title');
    resultMessageElement = document.getElementById('result-message');
    configErrorModalElement = document.getElementById('config-error-modal');
    resultRestartButtonElement = document.getElementById('result-restart-button');
    resultCloseButtonElement = document.getElementById('result-close-button');
    rankingButtonElement = document.getElementById('ranking-button');
    rankingModalElement = document.getElementById('ranking-modal');
    rankingListElement = document.getElementById('ranking-list');
    rankingEmptyElement = document.getElementById('ranking-empty');
    rankingCloseButtonElement = document.getElementById('ranking-close-button');
    if (!isValidBoardConfig()) {
        showConfigErrorModal();
        return;
    }
    showNameModal();
}
document.addEventListener('DOMContentLoaded', initializeDom);
