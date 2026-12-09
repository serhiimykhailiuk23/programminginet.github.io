const baseA = document.getElementById("baseA");
const baseB = document.getElementById("baseB");
const height = document.getElementById("height");
const area = document.getElementById("area");

function calculateArea() {
    const a = Number(baseA.value);
    const b = Number(baseB.value);
    const h = Number(height.value);

    if (baseA.value === "" || baseB.value === "" || height.value === "") {
        area.value = "";
        return;
    }

    if (a <= 0 || b <= 0 || h <= 0 ||
        !Number.isFinite(a) ||
        !Number.isFinite(b) ||
        !Number.isFinite(h)) {
        area.value = "Invalid input";
        return;
    }

    const result = ((a + b) * h) / 2;

    area.value = result;
}

baseA.addEventListener("input", calculateArea);
baseB.addEventListener("input", calculateArea);
height.addEventListener("input", calculateArea);
