let userScore = 0;
let compScore = 0;
let isAnimating = false;

const userScoreEl = document.getElementById('user-score');
const compScoreEl = document.getElementById('comp-score');
const resultEl = document.getElementById('result');
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');
const resetBtn = document.getElementById('reset');

function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(userChoice, compChoice) {
  if (userChoice === compChoice) return 'draw';
  if (
    (userChoice === 'rock' && compChoice === 'scissors') ||
    (userChoice === 'scissors' && compChoice === 'paper') ||
    (userChoice === 'paper' && compChoice === 'rock')
  ) {
    return 'win';
  }
  return 'lose';
}

function updateScores(result) {
  if (result === 'win') {
    userScore++;
  } else if (result === 'lose') {
    compScore++;
  }

  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;

  localStorage.setItem('user-score', userScore);
  localStorage.setItem('comp-score', compScore);
}

function displayResult(userChoice, compChoice, result) {
  const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1);
  const outcomeText = result === 'win' ? 'You Win!' : result === 'lose' ? 'You Lose!' : 'It\'s a Draw!';
  resultEl.textContent = `You picked ${capitalize(userChoice)} — CPU picked ${capitalize(compChoice)} — ${outcomeText}`;

  const userBtn = document.getElementById(userChoice);
  const compBtn = document.getElementById(compChoice);

  userBtn.classList.add('selected');
  compBtn.classList.add('selected');

  setTimeout(() => {
    userBtn.classList.remove('selected');
    compBtn.classList.remove('selected');
    isAnimating = false;
  }, 1000);
}

function playRound(userChoice) {
  if (isAnimating) return;
  isAnimating = true;

  const compChoice = getComputerChoice();
  const result = determineWinner(userChoice, compChoice);
  updateScores(result);
  displayResult(userChoice, compChoice, result);
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;
  resultEl.textContent = '';
  localStorage.setItem('user-score', userScore);
  localStorage.setItem('comp-score', compScore);
}

function init() {
  userScore = parseInt(localStorage.getItem('user-score') || 0);
  compScore = parseInt(localStorage.getItem('comp-score') || 0);

  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;

  rockBtn.addEventListener('click', () => playRound('rock'));
  paperBtn.addEventListener('click', () => playRound('paper'));
  scissorsBtn.addEventListener('click', () => playRound('scissors'));
  resetBtn.addEventListener('click', resetGame);
}

window.addEventListener('DOMContentLoaded', init);
