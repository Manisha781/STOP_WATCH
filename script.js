var minutes = 0;
var seconds = 0;
var miliseconds = 0;

var getMinutes = document.getElementById("min");
var getSeconds = document.getElementById("sec");
var getMiliseconds = document.getElementById("msec");

var interval;

function start() {
    if (!interval) {
        interval = setInterval(function () {
            miliseconds++;

            if (miliseconds >= 100) {
                miliseconds = 0;
                seconds++;
            }

            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }

            getMinutes.innerHTML = pad(minutes);
            getSeconds.innerHTML = pad(seconds);
            getMiliseconds.innerHTML = pad(miliseconds);

        }, 10); // 100 updates = 1 second
        document.getElementById('s').disabled = true;
    }
}

function pause() {
    clearInterval(interval);
    interval = null;
    document.getElementById('s').disabled = false;
}

function reset() {
    clearInterval(interval);
    interval = null;
    minutes = 0;
    seconds = 0;
    miliseconds = 0;

    getMinutes.innerHTML = "00";
    getSeconds.innerHTML = "00";
    getMiliseconds.innerHTML = "00";
    document.getElementById('s').disabled = false;
}

function pad(num) {
    return num < 10 ? "0" + num : num;
}
