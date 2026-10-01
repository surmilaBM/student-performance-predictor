// ============================================================
// STUDENT PERFORMANCE PREDICTOR
// ============================================================

let predictionHistory = [];


// ============================================================
// LOAD SAVED HISTORY
// ============================================================

try {
    predictionHistory =
        JSON.parse(localStorage.getItem("predictionHistory")) || [];
} catch (error) {
    predictionHistory = [];
}


// ============================================================
// PAGE INITIALIZATION
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    setupNavigation();
    setupSliders();
    setupPredictionForm();
    setupClearHistory();

    updateAllDashboardData();
    updateAnalytics();
});


// ============================================================
// NAVIGATION
// ============================================================

function setupNavigation() {

    const navItems =
        document.querySelectorAll(".nav-item");

    const sections =
        document.querySelectorAll(".page-section");


    navItems.forEach(function (navItem) {

        navItem.addEventListener("click", function (event) {

            event.preventDefault();

            const targetId =
                navItem.getAttribute("data-section");

            // Remove active from navigation
            navItems.forEach(function (item) {
                item.classList.remove("active");
            });

            // Activate clicked navigation
            navItem.classList.add("active");


            // Hide all sections
            sections.forEach(function (section) {
                section.classList.remove("active-section");
            });


            // Show selected section
            const targetSection =
                document.getElementById(targetId);

            if (targetSection) {
                targetSection.classList.add("active-section");
            }

        });

    });

}


// ============================================================
// SLIDERS
// ============================================================

function setupSliders() {

    const studyHours =
        document.getElementById("studyHours");

    const attendance =
        document.getElementById("attendance");

    const sleepHours =
        document.getElementById("sleepHours");


    if (studyHours) {

        studyHours.addEventListener("input", function () {

            document.getElementById(
                "studyHoursValue"
            ).textContent =
                this.value + " hrs";

        });

    }


    if (attendance) {

        attendance.addEventListener("input", function () {

            document.getElementById(
                "attendanceValue"
            ).textContent =
                this.value + "%";

        });

    }


    if (sleepHours) {

        sleepHours.addEventListener("input", function () {

            document.getElementById(
                "sleepHoursValue"
            ).textContent =
                this.value + " hrs";

        });

    }

}


// ============================================================
// PREDICTION FORM
// ============================================================

function setupPredictionForm() {

    const form =
        document.getElementById("predictionForm");

    if (!form) {
        console.error("Prediction form not found.");
        return;
    }


    form.addEventListener("submit", async function (event) {

        // VERY IMPORTANT:
        // Prevent normal browser form submission
        event.preventDefault();


        const hours =
            Number(
                document.getElementById("studyHours").value
            );

        const attendance =
            Number(
                document.getElementById("attendance").value
            );

        const sleep =
            Number(
                document.getElementById("sleepHours").value
            );


        const button =
            form.querySelector(".predict-button");


        // Button loading state

        if (button) {

            button.disabled = true;

            button.innerHTML =
                '<span>⏳</span> Analyzing...';

        }


        try {

            const response =
                await fetch("/predict", {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        hours: hours,

                        attendance: attendance,

                        sleep: sleep

                    })

                });


            const data =
                await response.json();


            if (!response.ok || !data.success) {

                throw new Error(
                    data.error ||
                    "Prediction failed."
                );

            }


            // Show result
            displayPrediction(data);


            // Save prediction
            savePrediction(
                hours,
                attendance,
                sleep,
                data
            );


            // Update dashboard
            updateDashboardData();


            // Update analytics
            updateAnalytics();


        } catch (error) {

            console.error(
                "Prediction error:",
                error
            );

            alert(
                "Prediction failed.\n\n" +
                error.message
            );

        } finally {

            if (button) {

                button.disabled = false;

                button.innerHTML =
                    '<span>🔮</span>' +
                    ' Predict Performance ' +
                    '<span class="arrow">→</span>';

            }

        }

    });

}


// ============================================================
// DISPLAY PREDICTION
// ============================================================

function displayPrediction(data) {

    const score =
        Number(data.prediction);


    // Score

    const scoreElement =
        document.getElementById("predictedScore");

    if (scoreElement) {

        scoreElement.textContent =
            score.toFixed(2);

    }


    // Performance

    const performanceElement =
        document.getElementById(
            "performanceLevel"
        );

    if (performanceElement) {

        performanceElement.textContent =
            data.performance;

    }


    // Description

    const descriptionElement =
        document.getElementById(
            "resultDescription"
        );

    if (descriptionElement) {

        descriptionElement.textContent =
            data.description;

    }


    // Result status

    const status =
        document.querySelector(".result-status");

    if (status) {

        status.textContent =
            "● Predicted";

    }


    // ========================================================
    // SCORE CIRCLE
    // ========================================================

    const circle =
        document.querySelector(".score-circle");

    if (circle) {

        const degrees =
            Math.max(
                0,
                Math.min(100, score)
            ) * 3.6;

        circle.style.background =
            `conic-gradient(
                #5b5ce2 ${degrees}deg,
                #eceef5 ${degrees}deg
            )`;

    }


    // ========================================================
    // SUGGESTIONS
    // ========================================================

    const suggestions =
        document.getElementById(
            "suggestions"
        );

    if (suggestions) {

        suggestions.innerHTML = "";


        data.suggestions.forEach(
            function (suggestion) {

                const item =
                    document.createElement("div");

                item.className =
                    "suggestion-item";

                item.textContent =
                    "✓ " + suggestion;

                suggestions.appendChild(item);

            }
        );

    }


    // ========================================================
    // PROFILE SUMMARY
    // ========================================================

    const inputs =
        data.inputs;


    document.getElementById(
        "summaryStudy"
    ).textContent =
        inputs.hours + " hrs/day";


    document.getElementById(
        "summaryAttendance"
    ).textContent =
        inputs.attendance + "%";


    document.getElementById(
        "summarySleep"
    ).textContent =
        inputs.sleep + " hrs/day";

}


// ============================================================
// SAVE PREDICTION
// ============================================================

function savePrediction(
    hours,
    attendance,
    sleep,
    data
) {

    const record = {

        hours: hours,

        attendance: attendance,

        sleep: sleep,

        marks: Number(data.prediction),

        performance:
            data.performance,

        time:
            new Date().toLocaleString()

    };


    predictionHistory.push(record);


    // Keep last 50 predictions

    if (predictionHistory.length > 50) {

        predictionHistory =
            predictionHistory.slice(-50);

    }


    localStorage.setItem(
        "predictionHistory",
        JSON.stringify(predictionHistory)
    );

}


// ============================================================
// DASHBOARD DATA
// ============================================================

function updateDashboardData() {

    const total =
        predictionHistory.length;


    const predictionElement =
        document.getElementById(
            "dashboardPredictions"
        );

    if (predictionElement) {

        predictionElement.textContent =
            total;

    }


    if (total === 0) {

        document.getElementById(
            "dashboardScore"
        ).textContent = "--";

        document.getElementById(
            "dashboardHighest"
        ).textContent = "--";

        return;

    }


    const scores =
        predictionHistory.map(
            record => Number(record.marks)
        );


    const latest =
        scores[scores.length - 1];


    const highest =
        Math.max(...scores);


    document.getElementById(
        "dashboardScore"
    ).textContent =
        latest.toFixed(2);


    document.getElementById(
        "dashboardHighest"
    ).textContent =
        highest.toFixed(2);

}


// ============================================================
// ANALYTICS
// ============================================================

function updateAnalytics() {

    const total =
        predictionHistory.length;


    // Total predictions

    document.getElementById(
        "totalPredictions"
    ).textContent =
        total;


    if (total === 0) {

        document.getElementById(
            "averageScore"
        ).textContent = "--";

        document.getElementById(
            "highestScore"
        ).textContent = "--";

        document.getElementById(
            "lowestScore"
        ).textContent = "--";

        updateDistribution();

        updateHistoryTable();

        updateChart();

        return;

    }


    const scores =
        predictionHistory.map(
            record => Number(record.marks)
        );


    const totalScore =
        scores.reduce(
            (sum, score) =>
                sum + score,
            0
        );


    const average =
        totalScore / total;


    const highest =
        Math.max(...scores);


    const lowest =
        Math.min(...scores);


    document.getElementById(
        "averageScore"
    ).textContent =
        average.toFixed(2);


    document.getElementById(
        "highestScore"
    ).textContent =
        highest.toFixed(2);


    document.getElementById(
        "lowestScore"
    ).textContent =
        lowest.toFixed(2);


    updateDistribution();

    updateHistoryTable();

    updateChart();

}


// ============================================================
// PERFORMANCE DISTRIBUTION
// ============================================================

function updateDistribution() {

    let excellent = 0;
    let average = 0;
    let improvement = 0;


    predictionHistory.forEach(
        function (record) {

            if (record.marks >= 80) {

                excellent++;

            } else if (record.marks >= 50) {

                average++;

            } else {

                improvement++;

            }

        }
    );


    document.getElementById(
        "excellentCount"
    ).textContent =
        excellent;


    document.getElementById(
        "averageCount"
    ).textContent =
        average;


    document.getElementById(
        "improvementCount"
    ).textContent =
        improvement;

}


// ============================================================
// HISTORY TABLE
// ============================================================

function updateHistoryTable() {

    const table =
        document.getElementById(
            "historyTable"
        );


    if (!table) {
        return;
    }


    if (predictionHistory.length === 0) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    class="history-empty"
                >
                    No predictions yet.
                    Make a prediction to see it here.

                </td>

            </tr>

        `;

        return;

    }


    table.innerHTML = "";


    const reversed =
        [...predictionHistory].reverse();


    reversed.forEach(
        function (record, index) {

            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>${index + 1}</td>

                <td>
                    ${record.hours} hrs
                </td>

                <td>
                    ${record.attendance}%
                </td>

                <td>
                    ${record.sleep} hrs
                </td>

                <td>
                    <strong>
                        ${record.marks.toFixed(2)}
                    </strong>
                </td>

                <td>
                    ${record.performance}
                </td>

                <td>
                    ${record.time}
                </td>

            `;


            table.appendChild(row);

        }
    );

}


// ============================================================
// SCORE CHART
// ============================================================

function updateChart() {

    const chart =
        document.getElementById(
            "scoreChart"
        );


    if (!chart) {
        return;
    }


    if (predictionHistory.length === 0) {

        chart.innerHTML = `

            <div class="chart-empty">
                Make predictions to see your score trend.
            </div>

        `;

        return;

    }


    chart.innerHTML = "";


    const scores =
        predictionHistory.map(
            record => Number(record.marks)
        );


    const maxScore =
        Math.max(
            100,
            ...scores
        );


    const chartContainer =
        document.createElement("div");


    chartContainer.className =
        "simple-chart";


    scores.forEach(
        function (score, index) {

            const barWrapper =
                document.createElement("div");


            barWrapper.className =
                "chart-bar-wrapper";


            const bar =
                document.createElement("div");


            bar.className =
                "chart-bar";


            const height =
                Math.max(
                    5,
                    (score / maxScore) * 100
                );


            bar.style.height =
                height + "%";


            bar.title =
                "Prediction " +
                (index + 1) +
                ": " +
                score.toFixed(2);


            const label =
                document.createElement("small");


            label.textContent =
                index + 1;


            barWrapper.appendChild(bar);

            barWrapper.appendChild(label);

            chartContainer.appendChild(
                barWrapper
            );

        }
    );


    chart.appendChild(
        chartContainer
    );

}


// ============================================================
// CLEAR HISTORY
// ============================================================

function setupClearHistory() {

    const button =
        document.getElementById(
            "clearHistory"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            if (predictionHistory.length === 0) {

                return;

            }


            const confirmed =
                confirm(
                    "Are you sure you want to clear all prediction history?"
                );


            if (!confirmed) {
                return;
            }


            predictionHistory = [];


            localStorage.removeItem(
                "predictionHistory"
            );


            updateDashboardData();

            updateAnalytics();

        }
    );

}


// ============================================================
// GLOBAL UPDATE
// ============================================================

function updateAllDashboardData() {

    updateDashboardData();

    updateAnalytics();

}