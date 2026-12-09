const testForm = document.getElementById("testForm");
const results = document.getElementById("results");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

burger.addEventListener("click", function () {
    menu.classList.toggle("active");

    const isActive = menu.classList.contains("active");

    burger.setAttribute("aria-expanded", isActive);
});

testForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const questions = testForm.querySelectorAll("fieldset");

    let totalScore = 0;

    const table = document.createElement("table");

    const headerRow = document.createElement("tr");

    const headers = [
        "Question",
        "Selected answers",
        "Score"
    ];

    headers.forEach(function (header) {
        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);
    });

    table.appendChild(headerRow);

    questions.forEach(function (question, index) {
        const questionText = question.querySelector("legend").textContent;

        let selectedAnswers = [];
        let score = 0;

        if (index === 6) {
            const input = question.querySelector("input[type='text']");
            const answer = input.value.trim().toLowerCase();

            if (answer !== "") {
                selectedAnswers.push(input.value);

                if (answer === "const") {
                    score = 1;
                } else {
                    score = -1;
                }
            }
        } else {
            const selectedElements = question.querySelectorAll(
                "input:checked, select option:checked"
            );

            selectedElements.forEach(function (element) {
                selectedAnswers.push(
                    element.closest("label")
                        ? element.closest("label").textContent.trim()
                        : element.textContent.trim()
                );

                if (element.dataset.correct === "true") {
                    score++;
                } else {
                    score--;
                }
            });
        }

        score = Math.max(0, score);

        totalScore += score;

        const row = document.createElement("tr");

        const questionCell = document.createElement("td");
        questionCell.textContent = questionText;

        const answersCell = document.createElement("td");
        answersCell.textContent = selectedAnswers.length > 0
            ? selectedAnswers.join(", ")
            : "No answer";

        const scoreCell = document.createElement("td");
        scoreCell.textContent = score;

        row.appendChild(questionCell);
        row.appendChild(answersCell);
        row.appendChild(scoreCell);

        table.appendChild(row);
    });

    results.replaceChildren();

    const resultTitle = document.createElement("h2");
    resultTitle.textContent = "Test Results";

    const total = document.createElement("p");
    total.classList.add("total-score");
    total.textContent = "Total score: " + totalScore + " / 12";

    results.appendChild(resultTitle);
    results.appendChild(table);
    results.appendChild(total);
});

tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        // Deactivate all tabs
        tabButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        tabContents.forEach(function (content) {
            content.classList.remove("active");
        });

        // Activate selected tab
        button.classList.add("active");

        const selectedTab = document.getElementById(
            button.dataset.tab
        );

        selectedTab.classList.add("active");
    });
});