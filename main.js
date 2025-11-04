'use strict';

let totalSeconds = 0;
let remainingSeconds = 0;
let timerInterval = null;
let isRunning = false;

let secNum = document.getElementById('second');
let minNum = document.getElementById('minute');
let hrNum = document.getElementById('hour');

let seconds = 0;
let minutes = 0;
let hours = 0;

function restrictToNumeric(type) {
    document.getElementById(type).addEventListener('input', function(event) {
        let inputValue = event.target.value;

        inputValue = inputValue.replace(/\D|^0+/g, '');

        event.target.value = inputValue;
    });
}

restrictToNumeric('second');
restrictToNumeric('minute');
restrictToNumeric('hour');

let startButton = document.getElementById('start');
startButton.addEventListener('click', () => {
    removeAlert();

    if (isRunning) {
        clearInterval(timerInterval);
        startButton.textContent = 'Start';
        isRunning = false;

        hrNum.disabled = false;
        minNum.disabled = false;
        secNum.disabled = false;
    } else {
        if (remainingSeconds === 0) {
            seconds = getInputValue(secNum);
            minutes = getInputValue(minNum);
            hours = getInputValue(hrNum);

            totalSeconds = seconds + minutes * 60 + hours * 3600;
            remainingSeconds = totalSeconds;
        }

        if (remainingSeconds > 0) {
            startButton.textContent = 'Pause';
            startTimer();

            setInputsDisabled(true);
            isRunning = true;
        }
    }
});

let stopButton = document.getElementById('stop');
stopButton.addEventListener('click', () => {
    removeAlert();
    stopTimer();

    hrNum.value = 0;
    minNum.value = 0;
    secNum.value = 0;

    remainingSeconds = 0;

    setInputsDisabled(false);
});

let resetButton = document.getElementById('reset');
resetButton.addEventListener('click', () => {
    removeAlert();
    stopTimer();

    hrNum.value = hours;
    minNum.value = minutes;
    secNum.value = seconds;

    remainingSeconds = totalSeconds;

    setInputsDisabled(false);
});

[hrNum, minNum, secNum].forEach(input => {
  input.addEventListener('input', removeAlert);
});

function startTimer() {
    timerInterval = setInterval(() => {
        remainingSeconds--;
        updateDisplay();

        if (remainingSeconds <= 0) {
            stopTimer()
            makeAlert();
            setInputsDisabled(false);
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    startButton.textContent = 'Start';
    isRunning = false;
}

function updateDisplay() {
    hrNum.value = Math.floor(remainingSeconds / 3600);
    minNum.value = Math.floor((remainingSeconds % 3600) / 60);
    secNum.value = Math.floor(remainingSeconds % 60);
}

function setInputsDisabled(disabled) {
    hrNum.disabled = disabled;
    minNum.disabled = disabled;
    secNum.disabled = disabled;
}

function getInputValue(element, defaultValue = 0) {
    if (!element) return defaultValue;
    const value = element.value.trim();
    if (value === '') return defaultValue;
    const parsed = parseInt(value);
    if (parsed < 0) return defaultValue;
    return isNaN(parsed) ? defaultValue : parsed;
}

function makeAlert() {
    let alertDiv = document.createElement('div');
    let alertContent = document.createTextNode("TIME'S UP!");
    alertDiv.appendChild(alertContent);
    alertDiv.id = 'alert';
    let containerDiv = document.getElementsByClassName('container')[0];
    containerDiv.appendChild(alertDiv);
}

function removeAlert() {
    let oldAlert = document.querySelector('#alert');
    if (oldAlert) {
        oldAlert.remove();
    }
}
