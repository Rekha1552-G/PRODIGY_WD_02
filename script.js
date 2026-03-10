let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let running = false;

function updateDisplay() {
  let h = hours.toString().padStart(2, "0");
  let m = minutes.toString().padStart(2, "0");
  let s = seconds.toString().padStart(2, "0");
  let ms = milliseconds.toString().padStart(2, "0");

  document.getElementById("display").innerText = `${h}:${m}:${s}:${ms}`;
}

function start() {
  if (!running) {
    running = true;

    timer = setInterval(() => {
      milliseconds++;

      if (milliseconds == 100) {
        milliseconds = 0;
        seconds++;
      }

      if (seconds == 60) {
        seconds = 0;
        minutes++;
      }

      if (minutes == 60) {
        minutes = 0;
        hours++;
      }

      updateDisplay();
    }, 10);
  }
}

function pause() {
  running = false;
  clearInterval(timer);
}

function stop() {
  running = false;
  clearInterval(timer);

  /* record time when stopped */

  let stopTime = document.getElementById("display").innerText;

  let li = document.createElement("li");
  li.textContent = "Stopped at: " + stopTime;

  document.getElementById("laps").appendChild(li);
}

function reset() {
  running = false;
  clearInterval(timer);

  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;

  updateDisplay();

  document.getElementById("laps").innerHTML = "";
}

function lap() {
  let lapTime = document.getElementById("display").innerText;

  let li = document.createElement("li");
  li.textContent = "Lap: " + lapTime;

  document.getElementById("laps").appendChild(li);
}
