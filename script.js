let startTime, updatedTime, difference = 0;
let timerInterval;
let running = false;

const display = document.getElementById('display');
const laps = document.getElementById('laps');

document.getElementById('startBtn').addEventListener('click', () => {
    if (!running) {
        startTime = new Date().getTime() - difference;
        timerInterval = setInterval(runTimer, 100);
        running = true;
    }
});

document.getElementById('pauseBtn').addEventListener('click', () => {
    if (running) {
        clearInterval(timerInterval);
        difference = new Date().getTime() - startTime;
        running = false;
    }
});

document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
    running = false;
    difference = 0;
    display.innerHTML = "00:00:00";
    laps.innerHTML = "";
});

document.getElementById('lapBtn').addEventListener('click', () => {
    if (running) {
        let lapTime = display.innerHTML;
        let lapElement = document.createElement('div');
        lapElement.textContent = "Lap: " + lapTime;
        laps.prepend(lapElement);
    }
});

function runTimer() {
    updatedTime = new Date().getTime() - startTime;
    let hours = Math.floor((updatedTime / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((updatedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((updatedTime / 1000) % 60);

    display.innerHTML =
        (hours < 10 ? "0" : "") + hours + ":" +
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds;
}
