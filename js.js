// CALCULATOR PROGRAM

// Find the display (calculator screen) in HTML
const display = document.getElementById("display");

// Add numbers or symbols to the display
function appendToDisplay(input) {
    display.value += input;
}

// Clear the display (make it empty)
function clearDisplay() {
    display.value = "";
}

// Do the math (calculate the result)
function calculate() {
    try {
        display.value = eval(display.value);  // eval() solves the math
    } catch (error) {
        display.value = "Error";  // if something goes wrong
    }
}
