
let balance = parseInt(localStorage.getItem("balance")) || 10000;
document.getElementById("balance").textContent = balance;

function updateBalance(amount) {
  balance += amount;
  document.getElementById("balance").textContent = balance;
  localStorage.setItem("balance", balance);
}

function getBet() {
  const amt = parseInt(document.getElementById("betAmount").value);
  return isNaN(amt) || amt <= 0 ? 100 : amt;
}

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  document.getElementById("log").prepend(li);
}

function playRoulette() {
  const bet = getBet();
  const win = Math.random() < 0.45;
  const result = win ? bet * 2 : -bet;
  updateBalance(result);
  addLog(`🎡 Roulette ${win ? "WIN" : "LOSE"}: ${result}₩`);
}

function playCrash() {
  const bet = getBet();
  const crashAt = Math.random() * 3 + 1;
  const survive = Math.random() < 0.5;
  const result = survive ? Math.floor(bet * crashAt) : -bet;
  updateBalance(result);
  addLog(`💥 Crash ${survive ? `x${crashAt.toFixed(2)}` : "CRASHED"}: ${result}₩`);
}

function rollDice() {
  const bet = getBet();
  const win = Math.random() > 0.5;
  const result = win ? bet : -bet;
  updateBalance(result);
  addLog(`🎲 Dice ${win ? "WIN" : "LOSE"}: ${result}₩`);
}

function renderStocks() {
  const stocksEl = document.getElementById("stocks");
  stocksEl.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const val = (Math.random() * 5000 + 1000).toFixed(0);
    const d = document.createElement("div");
    d.textContent = `📈 STK${i+1} - ${val}₩`;
    stocksEl.appendChild(d);
  }
}
