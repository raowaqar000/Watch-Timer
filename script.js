let timer = document.querySelector("#timer");
let start = document.querySelector("#start");
let stop = document.querySelector("#stop");
let reset = document.querySelector("#reset");

let startTime = 0;
let elapsedTime = 0;
let timeInterval;

function startTimer() {
  startTime = Date.now() - elapsedTime;

  timeInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    timer.textContent = formatTime();
  }, 10);

  start.disabled = true
  stop.disabled = false
}

function formatTime() {
  const miliSecond = Math.floor((elapsedTime % 1000) / 10);
  const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
  const minutes = Math.floor((elapsedTime % (1000 * 60 *60)) / (1000*60));
  const hours = Math.floor((elapsedTime) / (1000*60*60));

  return (
    (hours ? (hours > 9 ? hours : "0" + hours) : "00")+
    ":" +
    (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00")+
    ":" +
    (seconds ? (seconds > 9 ? seconds : "0" + seconds) : "00") +
    ":" +
    (miliSecond > 9 ? miliSecond : "0" + miliSecond)
  );
}
function stopTimer() {
    clearInterval(timeInterval)  
    start.disabled = false
  stop.disabled = true
}
function resetTimer() {
  clearInterval(timeInterval)
  elapsedTime = 0;
  timer.textContent = formatTime();
  start.disabled = false
  stop.disabled = true
}

start.addEventListener("click", startTimer);
stop.addEventListener("click", stopTimer);
reset.addEventListener("click", resetTimer);
