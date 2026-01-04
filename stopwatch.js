let timer = null;
let seconds = 0;

function start() {
  if (timer!==null){
    return
  };

  timer = setInterval(() => {
    seconds++;

    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    document.getElementById("time").innerText =
      `${String(hrs).padStart(2, '0')}:` +
      `${String(mins).padStart(2, '0')}:` +
      `${String(secs).padStart(2, '0')}`;
  }, 1000);
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  pause();
  seconds = 0;
  document.getElementById("time").innerText = "00:00:00";
}
