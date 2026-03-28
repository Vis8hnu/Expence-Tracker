const balance = document.querySelector("#balance");
const inc_amt = document.querySelector("#inc-amt");
const exp_amt = document.querySelector("#exp-amt");
const trans = document.querySelector("#trans");
const form = document.querySelector("#form");
const description = document.querySelector("#desc");
const amount = document.querySelector("#amount");
/*
const dummyData = [
  { id: 1, desc: "Mobile Recharge", amount: -300 },
  { id: 2, desc: "Salary", amount: 35000 },
  { id: 3, desc: "Book", amount: -200 },
  { id: 4, desc: "Camera", amount: -160 },
  { id: 5, desc: "Headphone", amount: -50 },
  { id: 6, desc: "Freelancing", amount: 8000 },
  { id: 7, desc: "Stocks", amount: 12000 },
  { id: 8, desc: "Electric Bill", amount: -1000 },
  { id: 9, desc: "Internet Bill", amount: -5000 },
  { id: 10, desc: "Gift", amount: 2000 },
  { id: 11, desc: "Groceries", amount: -4000 },
  { id: 12, desc: "Rent", amount: -15000 },
];

let transactions = dummyData;
*/

const localStorageTrans = JSON.parse(localStorage.getItem("trans"));
let transactions =
  localStorage.getItem("trans") !== null ? localStorageTrans : [];

function loadTransactionDetails(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");
  item.classList.add(transaction.amount < 0 ? "exp" : "inc");
  item.innerHTML = `${transaction.description} <span> ${sign} ${Math.abs(transaction.amount)}</span>
  <button class="btn-del" onclick="removeTrans(${transaction.id})">x</button>`;
  trans.appendChild(item);
}

function removeTrans(id) {
  if (confirm("Are you sure to delete this transaction?")) {
    transactions = transactions.filter((transaction) => transaction.id != id);
    config();
    updatelocalStorage();
  } else {
    return;
  }
}
function updateAmount() {
  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  balance.innerHTML = `₹ ${total}`;

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  inc_amt.innerHTML = `₹ ${income}`;

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  exp_amt.innerHTML = `₹ ${Math.abs(expense)}`;
}
function config() {
  trans.innerHTML = "";
  transactions.forEach(loadTransactionDetails);
  updateAmount();
}

function addTransaction(e) {
  e.preventDefault();
  if (description.value.trim() === "" || amount.value.trim() === "") {
    alert("Please Enter Description and Amount");
  } else {
    const transaction = {
      id: uniqueId(),
      description: description.value,
      amount: +amount.value,
    };
    transactions.push(transaction);
    loadTransactionDetails(transaction);
    description.value = "";
    amount.value = "";
    updateAmount();
    updatelocalStorage();
  }
}
function uniqueId() {
  return Math.floor(Math.random() * 100000000);
}

form.addEventListener("submit", addTransaction);

window.addEventListener("load", function () {
  config();
});

function updatelocalStorage() {
  localStorage.setItem("trans", JSON.stringify(transactions));
}
