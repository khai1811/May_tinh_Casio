
const display = document.getElementById("display");
// const memory = 0;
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

function Arrowkeys(direction) {
    let pos = display.selectionStart;

    if (direction === "left" && pos > 0) {
        display.setSelectionRange(pos - 1, pos - 1)
    } else if (direction === "right" && pos < display.value.length) {
        display.setSelectionRange(pos + 1, pos + 1)

    } display.focus();

}

// function SHIFT() {

// }
// function MODE() {

// }
// function DRG() {

// }
// function MR() {

// }
// function MS() {

// }
// function M() {

// }
// function hyp() {

// }
function sin() {
    const x = parseFloat(display.value);
    display.value = Math.sin(x).toFixed(6)
}
function cos() {
    const x = parseFloat(display.value);
    display.value = Math.cos(x).toFixed(6);
}
function tan() {
    const x = parseFloat(display.value);
    display.value = Math.tan(x).toFixed(6);
}
function ln() {
    const x = parseFloat(display.value);
    if (x <= 0) {
        display.value = "Error";
        return;
    }
    display.value = Math.log(x).toFixed(6);

}
function log10() {
    const x = parseFloat(display.value);
    if (x <= 0) {
        display.value = " Error";
        return;

    } else {
        const result = Math.log(x) / Math.log(10);
        display.value = result.toFixed(6);
    }
}
// function inverse() {

// }
function sprt() {
    const x = parseFloat(display.value);
    if (x <= 0) {
        display.value = " Error";
        return;

    }
    display.value = Math.sqrt(x).toFixed(4);
}
function square() {
    const x = parseFloat(display.value);
    display.value = Math.pow(x, 2);
}
// function power() {

// }