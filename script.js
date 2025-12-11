let hours = 0, minutes = 0, seconds = 0;
let interval;

const timeDisplay = document.getElementById("time");

function updateTime() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  const h = hours < 10 ? "0" + hours : hours;
  const m = minutes < 10 ? "0" + minutes : minutes;
  const s = seconds < 10 ? "0" + seconds : seconds;

  timeDisplay.textContent = `${h}:${m}:${s}`;
}

function start() {
  if (!interval) {
    interval = setInterval(updateTime, 1000);
  }
}

function stop() {
  clearInterval(interval);
  interval = null;
}

function reset() {
  stop();
  hours = 0;
  minutes = 0;
  seconds = 0;
  timeDisplay.textContent = "00:00:00";
}
