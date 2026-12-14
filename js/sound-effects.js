'use strict';
var winSound = new Audio('audio/win.wav');
var loseSound = new Audio('audio/lose.wav');
function ignorePlaybackError() {
    return;
}
function playResultSound(didWin) {
    var sound = didWin ? winSound : loseSound;
    var playback;
    sound.currentTime = 0;
    playback = sound.play();
    if (playback) {
        playback.catch(ignorePlaybackError);
    }
}
