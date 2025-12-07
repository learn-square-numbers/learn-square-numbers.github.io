let number;
let square_root = false;
let inverse_random;

const make = document.getElementById("make-problem");
const min = document.getElementById("min");
const max = document.getElementById("max");
const prob = document.getElementById("problem");
const show = document.getElementById("show");
const sol = document.getElementById("solution");
const square_root_s = document.getElementById("square_root");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");

make.onclick = createProblem;
show.onclick = showSolution;

function min_max() {
    if (Number(min.value) > Number(max.value)) {
        label1.innerText = "max";
        label2.innerText = "min";
        inverse_random = true;
    } else {
        label1.innerText = "min";
        label2.innerText = "max";
        inverse_random = false;
    }
}

min.addEventListener("input", () => min_max());
max.addEventListener("input", () => min_max());
min_max();

square_root_s.addEventListener("input", () => {
    sol.innerText = "";
    prob.innerText = "";
    number = 0;
});

document.addEventListener("keydown", e => {
    if (e.key === "Backspace") createProblem();
    if (e.key === "Enter") showSolution();
    if (e.key.toLowerCase() === "s") cycleMode();
});

function createProblem() {
    let newNum;
    let iteration = 0;

    // bulletproof random integer generator
    do {
        newNum = Math.floor(Math.random() * (Math.abs(Number(max.value) - Number(min.value)) + 1)) + Math.min(Number(min.value), Number(max.value));
        iteration++;
    } while (newNum === number && iteration < 10);

    // Determine square root mode
    if (square_root_s.value == "true") {
        square_root = true;
    } else if (square_root_s.value == "false") {
        square_root = false;
    } else if (square_root_s.value == "random") {
        square_root = Math.random() < 0.5;
    }

    number = newNum;

    // Display problem
    if (square_root) {
        if (number < 0) {
            prob.innerText = "√" + (-(number ** 2));
        } else {
            prob.innerText = "√" + number ** 2;
        }
    } else {
        prob.innerText = number + "²";
    }

    sol.innerText = "";
}

function showSolution() {
    if (square_root) {
        if (number < 0) {
            sol.innerText = "n.l.";
        } else {
            sol.innerText = number;
        }
    } else {
        sol.innerText = number ** 2;
    }
}

function cycleMode() {
    const modes = ["true", "false", "random"];
    let current = square_root_s.value;
    let index = modes.indexOf(current);
    square_root_s.value = modes[(index + 1) % modes.length];
}
