'use strict';
function showConfigErrorModal() {
    configErrorModalElement.classList.remove('hidden');
}
function showNameModal() {
    nameModalElement.classList.remove('hidden');
}
function showResultModal(didWin) {
    if (didWin) {
        resultTitleElement.textContent = '¡Ganaste!';
        resultMessageElement.textContent = playerName + ', completaste el tablero en ' + timerSeconds + ' segundos.';
    } else {
        resultTitleElement.textContent = '¡Perdiste!';
        resultMessageElement.textContent = playerName + ', pisaste una mina.';
    }
    resultModalElement.classList.remove('hidden');
}
function hideResultModal() {
    resultModalElement.classList.add('hidden');
}
