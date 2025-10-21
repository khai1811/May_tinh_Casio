const display = document.getElementById("display");
function appendToDisplay(input) {
    if (display.value === "0" && input != "0") {
        display.value = input;
    } else if (input === "x") {
        display.value += "*";
    } else {
        display.value += input;
    }
}

function deleteDisplay() {
    display.value = display.value.slice(0, -1);
    if (display.value === "")
        display.value = "0";
}

function clearDisplay() {
    display.value = "0";
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error"
    }
}