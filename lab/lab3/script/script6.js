
const counter = document.getElementById("counter");
const counterButton = document.getElementById("counterButton");

const checkbox = document.getElementById("agree-check");
const checkboxButton = document.getElementById("checkboxButton");

const block = document.getElementById("block");
const blockButton = document.getElementById("blockButton");

counterButton.addEventListener("click", function () {
    if (counter.textContent === "0") {
        counter.textContent = "100";
        counterButton.textContent = "Change to 0";
    } else {
        counter.textContent = "0";
        counterButton.textContent = "Change to 100";
    }
});

checkboxButton.addEventListener("click", function () {
    checkbox.checked = !checkbox.checked;

    checkboxButton.textContent = checkbox.checked
        ? "Uncheck checkbox"
        : "Check checkbox";
});

let isRound = false;

blockButton.addEventListener("click", function () {
    if (!isRound) {
        block.style.width = "200px";
        block.style.height = "200px";
        block.style.borderRadius = "50%";

        blockButton.textContent = "Restore original block";
    } else {
        block.style.width = "100px";
        block.style.height = "100px";
        block.style.borderRadius = "0";

        blockButton.textContent = "Make block round";
    }

    isRound = !isRound;
});
