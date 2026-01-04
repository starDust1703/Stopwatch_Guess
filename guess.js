const secretNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
  const guess = Number(document.getElementById("guess").value);
  const result = document.getElementById("result");

  if (!guess) {
    result.innerText = "Please enter a number!";
    return;
  }

  if (guess==secretNumber) {
    result.innerText = "Correct! You guessed it!";
  } else if (guess>secretNumber) {
    result.innerText = "Too High!";
  } else {
    result.innerText = "Too Low!";
  }
}
