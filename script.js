let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function(event) {
  let key = event.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    appendValue(key);
  } 
  else if (key === "Enter") {
    calculate();
  } 
  else if (key === "Backspace") {
    deleteLast();
  } 
  else if (key === "Escape") {
    clearDisplay();
  }
});

let sound = new Audio("click.mp3");

function playSound() {
  sound.currentTime = 0;
  sound.play();
}
function appendValue(value) {
  playSound();
  display.value += value;
}

function clearDisplay() {
  playSound();
  display.value = "";
}

function deleteLast() {
  playSound();
  display.value = display.value.slice(0, -1);
}

function calculate() {
  playSound();
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}