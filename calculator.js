const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const buttons = document.querySelectorAll("button");
const result = document.getElementById("result");

function toggleButtons() {
  if (num1.value.trim() !== "" && num2.value.trim() !== "") {
    buttons.forEach((btn) => (btn.disabled = false));
  } else {
    buttons.forEach((btn) => (btn.disabled = true));
  }
}

num1.addEventListener("input", toggleButtons);
num2.addEventListener("input", toggleButtons);

function add() {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let result = n1 + n2;
  document.getElementById("result").innerText = "Result: " + result;
}

function subtract() {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let result = n1 - n2;
  document.getElementById("result").innerText = "Result: " + result;
}

function multiply() {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let result = n1 * n2;
  document.getElementById("result").innerText = "Result: " + result;
}

function divide() {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  if (n2 === 0) {
    document.getElementById("result").innerText =
      "Result: Cannot divide by zero!";
  } else {
    let result = n1 / n2;
    document.getElementById("result").innerText = "Result: " + result;
  }
}
