let number
let square_root = false

const make = document.getElementById("make-problem")
const min = document.getElementById("min")
const max = document.getElementById("max")
const prob = document.getElementById("problem")
const show = document.getElementById("show")
const sol = document.getElementById("solution")
const square_root_s = document.getElementById("square_root")

make.onclick = createProblem;
show.onclick = showSolution;

square_root_s.addEventListener("input", () => {
    sol.innerText = ""
    prob.innerText = ""
    number = 0
})

document.addEventListener("keydown", e => {
    if (e.key === "Backspace") createProblem();
    if (e.key === "Enter") showSolution();
    if (e.key.toLowerCase() === "s") {
        cycleMode();
    }
});


function createProblem() {
    let newNum;
    let iteration = 0
    do {
        newNum = Math.floor(Math.random() * (max.value - min.value + 1)) + Number(min.value);
        iteration++
    } while (newNum === number && iteration < 10);

    if (square_root_s.value == "true") {
        square_root = true
    } else if (square_root_s.value == "false") {
        square_root = false
    } else if (square_root_s.value == "random") {
        if (Math.floor(Math.random() * 2) == 0) {
            square_root = false
        } else {
            square_root = true
        }
    }

    number = newNum;
    if (square_root == true) {
        prob.innerText = "√" + number ** 2;
    } else {
        prob.innerText = number + "²";
    }

    sol.innerText = "";
}

function showSolution() {
    if (square_root == true) {
        sol.innerText = number;
    } else {
        sol.innerText = number ** 2
    }
}

function cycleMode() {
    const modes = ["true", "false", "random"];
    let current = square_root_s.value;
    let index = modes.indexOf(current);

    // move to next mode
    let nextIndex = (index + 1) % modes.length;
    square_root_s.value = modes[nextIndex];
}
