/* =========================================================
   STUDENT PERFORMANCE — APP JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const sections =
        document.querySelectorAll(".page-section");

    const navItems =
        document.querySelectorAll(".nav-item");

    const navTriggers =
        document.querySelectorAll(".nav-trigger");

    const predictionForm =
        document.getElementById("predictionForm");

    const hoursSlider =
        document.getElementById("hours");

    const attendanceSlider =
        document.getElementById("attendance");

    const assignmentCompletionSlider =
        document.getElementById("assignmentCompletion");

    const sleepSlider =
        document.getElementById("sleep");

    const hoursValue =
        document.getElementById("hoursValue");

    const attendanceValue =
        document.getElementById("attendanceValue");

    const assignmentCompletionValue =
        document.getElementById(
            "assignmentCompletionValue"
        );

    const sleepValue =
        document.getElementById("sleepValue");

    const predictionResult =
        document.getElementById("predictionResult");

    const performanceLevel =
        document.getElementById("performanceLevel");

    const predictionDescription =
        document.getElementById("predictionDescription");

    const suggestionsList =
        document.getElementById("suggestionsList");

    const scoreProgress =
        document.getElementById("scoreProgress");

    const resultStatus =
        document.querySelector(".result-status");

    const summaryHours =
        document.getElementById("summaryHours");

    const summaryAttendance =
        document.getElementById("summaryAttendance");

    const summaryAssignmentCompletion =
        document.getElementById(
            "summaryAssignmentCompletion"
        );

    const summarySleep =
        document.getElementById("summarySleep");

    const latestScore =
        document.getElementById("latestScore");

    const latestPerformance =
        document.getElementById("latestPerformance");

    const totalPredictions =
        document.getElementById("totalPredictions");

    const highestScore =
        document.getElementById("highestScore");

    const dashboardInsightScore =
        document.getElementById(
            "dashboardInsightScore"
        );

    const dashboardInsightTitle =
        document.getElementById(
            "dashboardInsightTitle"
        );

    const dashboardInsightText =
        document.getElementById(
            "dashboardInsightText"
        );

    const averageScore =
        document.getElementById("averageScore");

    const analyticsHighest =
        document.getElementById("analyticsHighest");

    const lowestScore =
        document.getElementById("lowestScore");

    const analyticsTotal =
        document.getElementById("analyticsTotal");

    const historyTableBody =
        document.getElementById("historyTableBody");

    const clearHistoryButton =
        document.getElementById("clearHistory");

    const emptyTrend =
        document.getElementById("emptyTrend");

    const analyticsEmptyTrend =
        document.getElementById(
            "analyticsEmptyTrend"
        );

    const analyticsEmptyDistribution =
        document.getElementById(
            "analyticsEmptyDistribution"
        );

    /* Student insight elements */

    const insightStrongest =
        document.getElementById("insightStrongest");

    const insightFocus =
        document.getElementById("insightFocus");

    const insightStudy =
        document.getElementById("insightStudy");

    const insightAttendance =
        document.getElementById(
            "insightAttendance"
        );

    const insightAssignment =
        document.getElementById(
            "insightAssignment"
        );

    const insightSleep =
        document.getElementById("insightSleep");

    const insightTakeaway =
        document.getElementById("insightTakeaway");

    const insightTakeawayText =
        document.getElementById(
            "insightTakeawayText"
        );


    /* =====================================================
       HISTORY
    ===================================================== */

    let predictionHistory = [];

    try {

        const storedHistory =
            JSON.parse(
                localStorage.getItem(
                    "predictionHistory"
                )
            );

        if (Array.isArray(storedHistory)) {
            predictionHistory = storedHistory;
        }

    } catch (error) {

        console.warn(
            "Could not load prediction history.",
            error
        );

        predictionHistory = [];

    }


    let dashboardTrendChart = null;
    let trendChart = null;
    let performanceChart = null;


    /* =====================================================
       NAVIGATION
    ===================================================== */

    function showSection(sectionId) {

        sections.forEach(section => {

            section.classList.remove(
                "active-section"
            );

        });

        const targetSection =
            document.getElementById(sectionId);

        if (targetSection) {

            targetSection.classList.add(
                "active-section"
            );

        }

        navItems.forEach(item => {

            item.classList.remove("active");

            if (
                item.dataset.section ===
                sectionId
            ) {

                item.classList.add("active");

            }

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        updateAllData();

    }


    navItems.forEach(item => {

        item.addEventListener(
            "click",
            () => {

                const sectionId =
                    item.dataset.section;

                if (sectionId) {
                    showSection(sectionId);
                }

            }
        );

    });


    navTriggers.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const target =
                    button.dataset.target;

                if (target) {
                    showSection(target);
                }

            }
        );

    });


    /* =====================================================
       SLIDERS
    ===================================================== */

    function updateSliderValues() {

        if (hoursSlider && hoursValue) {

            hoursValue.textContent =
                hoursSlider.value;

        }

        if (
            attendanceSlider &&
            attendanceValue
        ) {

            attendanceValue.textContent =
                attendanceSlider.value;

        }

        if (
            assignmentCompletionSlider &&
            assignmentCompletionValue
        ) {

            assignmentCompletionValue.textContent =
                assignmentCompletionSlider.value;

        }

        if (sleepSlider && sleepValue) {

            sleepValue.textContent =
                sleepSlider.value;

        }

    }


    [
        hoursSlider,
        attendanceSlider,
        assignmentCompletionSlider,
        sleepSlider

    ].forEach(slider => {

        if (slider) {

            slider.addEventListener(
                "input",
                updateSliderValues
            );

        }

    });


    updateSliderValues();


    /* =====================================================
       SCORE RING
    ===================================================== */

    function updateScoreRing(score) {

        if (!scoreProgress) {
            return;
        }

        const circumference = 327;

        const safeScore =
            Math.max(
                0,
                Math.min(
                    100,
                    Number(score) || 0
                )
            );

        const offset =
            circumference -
            (
                safeScore / 100
            ) *
            circumference;

        scoreProgress.style.strokeDashoffset =
            offset;

    }


    /* =====================================================
       PREDICTION
    ===================================================== */

    if (predictionForm) {

        predictionForm.addEventListener(
            "submit",
            async event => {

                event.preventDefault();


                const hours =
                    parseFloat(
                        hoursSlider.value
                    );

                const attendance =
                    parseFloat(
                        attendanceSlider.value
                    );

                const assignmentCompletion =
                    parseFloat(
                        assignmentCompletionSlider.value
                    );

                const sleep =
                    parseFloat(
                        sleepSlider.value
                    );


                const submitButton =
                    predictionForm.querySelector(
                        ".prediction-button"
                    );


                const originalButtonText =
                    submitButton
                        ? submitButton.innerHTML
                        : "";


                if (submitButton) {

                    submitButton.disabled = true;

                    submitButton.innerHTML = `
                        <span>Calculating...</span>
                        <span>...</span>
                    `;

                }


                if (resultStatus) {

                    resultStatus.textContent =
                        "CALCULATING";

                }


                try {

                    const response =
                        await fetch(
                            "/predict",
                            {

                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body: JSON.stringify({

                                    hours:
                                        hours,

                                    attendance:
                                        attendance,

                                    assignmentCompletion:
                                        assignmentCompletion,

                                    sleep:
                                        sleep

                                })

                            }
                        );


                    const data =
                        await response.json();


                    if (
                        !response.ok ||
                        !data.success
                    ) {

                        throw new Error(
                            data.error ||
                            "Prediction failed."
                        );

                    }


                    const score =
                        Math.round(
                            Number(
                                data.prediction
                            )
                        );


                    const performance =
                        data.performance ||
                        "Average";


                    const suggestions =
                        Array.isArray(
                            data.suggestions
                        )
                            ? data.suggestions
                            : [];


                    /* -------------------------------------
                       RESULT TEXT
                    ------------------------------------- */

                    predictionResult.textContent =
                        score;

                    performanceLevel.textContent =
                        performance;


                    let description =
                        data.description ||
                        "Prediction completed successfully.";


                    if (score >= 90) {

                        description =
                            "Your current academic routine is producing a very strong estimated performance.";

                    } else if (score >= 75) {

                        description =
                            "Your current routine is producing a solid estimated performance with room to keep improving.";

                    } else if (score >= 60) {

                        description =
                            "Your current routine is showing moderate performance. Consistency in the right areas can help raise your result.";

                    } else {

                        description =
                            "Your current routine suggests that several areas may need more consistent attention.";

                    }


                    predictionDescription.textContent =
                        description;


                    /* -------------------------------------
                       SUGGESTIONS
                    ------------------------------------- */

                    suggestionsList.innerHTML = "";


                    if (suggestions.length === 0) {

                        const li =
                            document.createElement("li");

                        li.innerHTML = `
                            <span>01</span>
                            Keep building consistency across your academic routine.
                        `;

                        suggestionsList.appendChild(li);

                    } else {

                        suggestions.forEach(
                            (
                                suggestion,
                                index
                            ) => {

                                const li =
                                    document.createElement(
                                        "li"
                                    );

                                const number =
                                    String(
                                        index + 1
                                    ).padStart(
                                        2,
                                        "0"
                                    );

                                li.innerHTML = `
                                    <span>${number}</span>
                                    ${suggestion}
                                `;

                                suggestionsList.appendChild(
                                    li
                                );

                            }
                        );

                    }


                    /* -------------------------------------
                       INPUT SUMMARY
                    ------------------------------------- */

                    if (summaryHours) {

                        summaryHours.textContent =
                            `${hours} hrs`;

                    }

                    if (summaryAttendance) {

                        summaryAttendance.textContent =
                            `${attendance}%`;

                    }

                    if (
                        summaryAssignmentCompletion
                    ) {

                        summaryAssignmentCompletion.textContent =
                            `${assignmentCompletion}%`;

                    }

                    if (summarySleep) {

                        summarySleep.textContent =
                            `${sleep} hrs`;

                    }


                    updateScoreRing(score);


                    if (resultStatus) {

                        resultStatus.textContent =
                            "COMPLETE";

                    }


                    /* -------------------------------------
                       SAVE HISTORY
                    ------------------------------------- */

                    const historyItem = {

                        score:
                            score,

                        performance:
                            performance,

                        hours:
                            hours,

                        attendance:
                            attendance,

                        assignmentCompletion:
                            assignmentCompletion,

                        sleep:
                            sleep,

                        timestamp:
                            new Date()
                                .toISOString()

                    };


                    predictionHistory.push(
                        historyItem
                    );


                    localStorage.setItem(
                        "predictionHistory",
                        JSON.stringify(
                            predictionHistory
                        )
                    );


                    updateAllData();


                } catch (error) {

                    console.error(
                        "Prediction error:",
                        error
                    );


                    if (resultStatus) {

                        resultStatus.textContent =
                            "ERROR";

                    }


                    predictionDescription.textContent =
                        error.message ||
                        "Something went wrong while making the prediction.";

                } finally {

                    if (submitButton) {

                        submitButton.disabled =
                            false;

                        submitButton.innerHTML =
                            originalButtonText;

                    }

                }

            }
        );

    }


    /* =====================================================
       DASHBOARD
    ===================================================== */

    function updateDashboardStats() {

        const count =
            predictionHistory.length;


        if (count === 0) {

            latestScore.textContent =
                "--";

            latestPerformance.textContent =
                "Make your first prediction to get started.";

            totalPredictions.textContent =
                "0";

            highestScore.textContent =
                "--";

            dashboardInsightScore.textContent =
                "--";

            dashboardInsightTitle.textContent =
                "Nothing to analyse yet.";

            dashboardInsightText.textContent =
                "Once you make a prediction, this space will highlight useful information about your recent performance.";

            return;

        }


        const latest =
            predictionHistory[count - 1];


        const scores =
            predictionHistory.map(
                item =>
                    Number(item.score)
            );


        const highest =
            Math.max(...scores);


        latestScore.textContent =
            latest.score;

        latestPerformance.textContent =
            latest.performance;

        totalPredictions.textContent =
            count;

        highestScore.textContent =
            highest;


        dashboardInsightScore.textContent =
            latest.score;

        dashboardInsightTitle.textContent =
            latest.performance;


        if (latest.score >= 90) {

            dashboardInsightText.textContent =
                "Your latest prediction is in the excellent range. Keep maintaining the habits that are working for you.";

        } else if (latest.score >= 75) {

            dashboardInsightText.textContent =
                "Your latest prediction is looking strong. Consistency could help you push your performance further.";

        } else if (latest.score >= 60) {

            dashboardInsightText.textContent =
                "Your latest prediction has room for improvement. Small, consistent changes can make a difference.";

        } else {

            dashboardInsightText.textContent =
                "Your latest prediction suggests that your current routine could use some attention.";

        }

    }


    /* =====================================================
       ANALYTICS STATS
    ===================================================== */

    function updateAnalyticsStats() {

        const count =
            predictionHistory.length;


        if (count === 0) {

            averageScore.textContent =
                "--";

            analyticsHighest.textContent =
                "--";

            lowestScore.textContent =
                "--";

            analyticsTotal.textContent =
                "0";

            return;

        }


        const scores =
            predictionHistory.map(
                item =>
                    Number(item.score)
            );


        const average =
            scores.reduce(
                (
                    sum,
                    score
                ) =>
                    sum + score,
                0
            ) /
            scores.length;


        averageScore.textContent =
            Math.round(average);

        analyticsHighest.textContent =
            Math.max(...scores);

        lowestScore.textContent =
            Math.min(...scores);

        analyticsTotal.textContent =
            count;

    }


    /* =====================================================
       STUDENT INSIGHTS
    ===================================================== */

    function updateStudentInsights() {

        const count =
            predictionHistory.length;


        if (count === 0) {

            if (insightStrongest) {
                insightStrongest.textContent =
                    "Make more predictions to see";
            }

            if (insightFocus) {
                insightFocus.textContent =
                    "Make more predictions to see";
            }

            if (insightStudy) {
                insightStudy.textContent =
                    "No history yet";
            }

            if (insightAttendance) {
                insightAttendance.textContent =
                    "No history yet";
            }

            if (insightAssignment) {
                insightAssignment.textContent =
                    "No history yet";
            }

            if (insightSleep) {
                insightSleep.textContent =
                    "No history yet";
            }

            if (insightTakeaway) {
                insightTakeaway.textContent =
                    "Your personalized takeaway will appear here after you build some prediction history.";
            }

            if (insightTakeawayText) {
                insightTakeawayText.textContent =
                    "Make a few predictions using different study routines. Your history will then be used to highlight useful patterns.";
            }

            return;
        }


        const average = key => {

            return (
                predictionHistory.reduce(
                    (sum, item) =>
                        sum + Number(item[key] || 0),
                    0
                ) / count
            );

        };


        const studyAvg =
            average("hours");

        const attendanceAvg =
            average("attendance");

        const assignmentAvg =
            average("assignmentCompletion");

        const sleepAvg =
            average("sleep");


        /* ---------------------------------------------
           RECENT VS HISTORICAL
        --------------------------------------------- */

        const recentCount =
            Math.min(
                3,
                count
            );


        const recent =
            predictionHistory.slice(
                -recentCount
            );


        const recentAverage = key => {

            return (
                recent.reduce(
                    (sum, item) =>
                        sum + Number(item[key] || 0),
                    0
                ) /
                recent.length
            );

        };


        const recentStudy =
            recentAverage("hours");

        const recentAttendance =
            recentAverage("attendance");

        const recentAssignment =
            recentAverage(
                "assignmentCompletion"
            );

        const recentSleep =
            recentAverage("sleep");


        function trendText(
            recentValue,
            averageValue,
            unit,
            decimals = 1
        ) {

            const difference =
                recentValue -
                averageValue;


            if (Math.abs(difference) < 0.5) {

                return `Stable · ${averageValue.toFixed(decimals)}${unit} avg`;

            }


            if (difference > 0) {

                return `Recent improvement · ${recentValue.toFixed(decimals)}${unit} vs ${averageValue.toFixed(decimals)}${unit} avg`;

            }


            return `Recent drop · ${recentValue.toFixed(decimals)}${unit} vs ${averageValue.toFixed(decimals)}${unit} avg`;

        }


        /* ---------------------------------------------
           PATTERN LABELS
        --------------------------------------------- */

        if (insightStudy) {

            insightStudy.textContent =
                trendText(
                    recentStudy,
                    studyAvg,
                    " hrs"
                );

        }


        if (insightAttendance) {

            insightAttendance.textContent =
                trendText(
                    recentAttendance,
                    attendanceAvg,
                    "%",
                    1
                );

        }


        if (insightAssignment) {

            insightAssignment.textContent =
                trendText(
                    recentAssignment,
                    assignmentAvg,
                    "%",
                    1
                );

        }


        if (insightSleep) {

            const sleepDifference =
                Math.abs(
                    recentSleep - 7.5
                );


            if (sleepDifference <= 1) {

                insightSleep.textContent =
                    `Balanced sleep · ${recentSleep.toFixed(1)} hrs avg`;

            } else if (recentSleep < 6) {

                insightSleep.textContent =
                    `Low sleep · ${recentSleep.toFixed(1)} hrs avg`;

            } else {

                insightSleep.textContent =
                    `High sleep · ${recentSleep.toFixed(1)} hrs avg`;

            }

        }


        /* ---------------------------------------------
           STRENGTH / FOCUS
        --------------------------------------------- */

        const areas = [

            {
                name: "Study routine",
                value:
                    Math.min(
                        studyAvg / 15,
                        1
                    ) * 100
            },

            {
                name: "Attendance",
                value:
                    attendanceAvg
            },

            {
                name: "Assignment completion",
                value:
                    assignmentAvg
            },

            {
                name: "Sleep routine",
                value:
                    Math.max(
                        0,
                        100 -
                        Math.abs(
                            sleepAvg - 7.5
                        ) * 15
                    )
            }

        ];


        const strongest =
            [...areas].sort(
                (a, b) =>
                    b.value - a.value
            )[0];


        const focus =
            [...areas].sort(
                (a, b) =>
                    a.value - b.value
            )[0];


        if (insightStrongest) {

            insightStrongest.textContent =
                strongest.name;

        }


        if (insightFocus) {

            insightFocus.textContent =
                focus.name;

        }


        /* ---------------------------------------------
           PERSONAL TAKEAWAY
        --------------------------------------------- */

        if (
            insightTakeaway &&
            insightTakeawayText
        ) {

            if (
                recentAttendance >
                attendanceAvg + 2
            ) {

                insightTakeaway.textContent =
                    "Your recent attendance is improving.";

                insightTakeawayText.textContent =
                    `Your latest attendance pattern is stronger than your historical average. Keep that consistency going.`;

            } else if (
                recentStudy <
                studyAvg - 1
            ) {

                insightTakeaway.textContent =
                    "Your biggest opportunity is your study routine.";

                insightTakeawayText.textContent =
                    `Your recent study time is below your historical average. Increasing focused study time gradually may help create a more consistent academic pattern.`;

            } else if (
                recentAssignment <
                assignmentAvg - 3
            ) {

                insightTakeaway.textContent =
                    "Your assignment completion needs attention.";

                insightTakeawayText.textContent =
                    `Your recent assignment completion is below your historical average. Staying more consistent here could strengthen your academic routine.`;

            } else if (
                recentSleep <
                sleepAvg - 1
            ) {

                insightTakeaway.textContent =
                    "Your recent sleep pattern has dropped.";

                insightTakeawayText.textContent =
                    `Your recent sleep average is lower than your historical pattern. A more consistent sleep routine may support your overall study routine.`;

            } else {

                insightTakeaway.textContent =
                    `Your strongest area is ${strongest.name.toLowerCase()}.`;

                insightTakeawayText.textContent =
                    `Your recent history is relatively consistent. Keep monitoring your routine and use future predictions to spot meaningful changes.`;

            }

        }

    }


    /* =====================================================
       HISTORY TABLE
    ===================================================== */

    function updateHistoryTable() {

        if (!historyTableBody) {
            return;
        }


        if (predictionHistory.length === 0) {

            historyTableBody.innerHTML = `
                <tr class="empty-history">
                    <td colspan="7">
                        No predictions yet.
                    </td>
                </tr>
            `;

            return;
        }


        const recent =
            [...predictionHistory]
                .reverse()
                .slice(0, 10);


        historyTableBody.innerHTML = "";


        recent.forEach(item => {

            const row =
                document.createElement("tr");


            const date =
                new Date(item.timestamp);


            const formattedTime =
                date.toLocaleString(
                    undefined,
                    {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                );


            const assignment =
                item.assignmentCompletion !==
                undefined
                    ? `${item.assignmentCompletion}%`
                    : "--";


            const sleep =
                item.sleep !== undefined
                    ? `${item.sleep} hrs`
                    : "--";


            row.innerHTML = `

                <td>
                    ${item.hours} hrs
                </td>

                <td>
                    ${item.attendance}%
                </td>

                <td>
                    ${assignment}
                </td>

                <td>
                    ${sleep}
                </td>

                <td>
                    <strong>
                        ${item.score}
                    </strong>
                </td>

                <td>
                    ${item.performance}
                </td>

                <td>
                    ${formattedTime}
                </td>

            `;


            historyTableBody.appendChild(row);

        });

    }


    /* =====================================================
       CHARTS
    ===================================================== */

    function updateCharts() {

        if (
            typeof Chart ===
            "undefined"
        ) {
            return;
        }


        const scores =
            predictionHistory.map(
                item =>
                    Number(item.score)
            );


        const labels =
            predictionHistory.map(
                (_, index) =>
                    index + 1
            );


        if (emptyTrend) {

            emptyTrend.style.display =
                scores.length === 0
                    ? "flex"
                    : "none";

        }


        if (analyticsEmptyTrend) {

            analyticsEmptyTrend.style.display =
                scores.length === 0
                    ? "flex"
                    : "none";

        }


        if (analyticsEmptyDistribution) {

            analyticsEmptyDistribution.style.display =
                scores.length === 0
                    ? "flex"
                    : "none";

        }


        const commonOptions = {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                x: {

                    grid: {
                        display: false
                    },

                    ticks: {

                        color:
                            "#9aa2b2",

                        font: {

                            family:
                                "Manrope",

                            size: 9

                        }

                    }

                },

                y: {

                    beginAtZero: true,

                    max: 100,

                    grid: {

                        color:
                            "#edf0f5"

                    },

                    ticks: {

                        color:
                            "#9aa2b2",

                        font: {

                            family:
                                "Manrope",

                            size: 9

                        }

                    }

                }

            }

        };


        /* Dashboard trend */

        const dashboardCanvas =
            document.getElementById(
                "dashboardTrendChart"
            );


        if (dashboardCanvas) {

            if (dashboardTrendChart) {
                dashboardTrendChart.destroy();
            }


            dashboardTrendChart =
                new Chart(
                    dashboardCanvas,
                    {

                        type: "line",

                        data: {

                            labels: labels,

                            datasets: [

                                {

                                    data: scores,

                                    borderColor:
                                        "#4c6fff",

                                    backgroundColor:
                                        "rgba(76, 111, 255, 0.08)",

                                    borderWidth: 2,

                                    fill: true,

                                    tension: 0.4,

                                    pointRadius: 3,

                                    pointBackgroundColor:
                                        "#4c6fff"

                                }

                            ]

                        },

                        options:
                            commonOptions

                    }
                );

        }


        /* Analytics trend */

        const trendCanvas =
            document.getElementById(
                "trendChart"
            );


        if (trendCanvas) {

            if (trendChart) {
                trendChart.destroy();
            }


            trendChart =
                new Chart(
                    trendCanvas,
                    {

                        type: "line",

                        data: {

                            labels: labels,

                            datasets: [

                                {

                                    data: scores,

                                    borderColor:
                                        "#4c6fff",

                                    backgroundColor:
                                        "rgba(76, 111, 255, 0.08)",

                                    borderWidth: 2,

                                    fill: true,

                                    tension: 0.4,

                                    pointRadius: 4,

                                    pointBackgroundColor:
                                        "#4c6fff"

                                }

                            ]

                        },

                        options:
                            commonOptions

                    }
                );

        }


        /* Performance distribution */

        const performanceCanvas =
            document.getElementById(
                "performanceChart"
            );


        if (performanceCanvas) {

            if (performanceChart) {
                performanceChart.destroy();
            }


            let excellent = 0;
            let good = 0;
            let average = 0;
            let needsImprovement = 0;


            scores.forEach(score => {

                if (score >= 90) {

                    excellent++;

                } else if (score >= 75) {

                    good++;

                } else if (score >= 60) {

                    average++;

                } else {

                    needsImprovement++;

                }

            });


            performanceChart =
                new Chart(
                    performanceCanvas,
                    {

                        type: "doughnut",

                        data: {

                            labels: [
                                "Excellent",
                                "Good",
                                "Average",
                                "Needs Improvement"
                            ],

                            datasets: [

                                {

                                    data: [

                                        excellent,
                                        good,
                                        average,
                                        needsImprovement

                                    ],

                                    backgroundColor: [

                                        "#4c6fff",
                                        "#718aff",
                                        "#a0b0ff",
                                        "#d2d9ff"

                                    ],

                                    borderWidth: 0

                                }

                            ]

                        },

                        options: {

                            responsive: true,

                            maintainAspectRatio:
                                false,

                            cutout: "70%",

                            plugins: {

                                legend: {

                                    position:
                                        "bottom",

                                    labels: {

                                        color:
                                            "#69738a",

                                        font: {

                                            family:
                                                "Manrope",

                                            size: 9

                                        },

                                        padding: 14,

                                        usePointStyle:
                                            true

                                    }

                                }

                            }

                        }

                    }
                );

        }

    }


    /* =====================================================
       CLEAR HISTORY
    ===================================================== */

    if (clearHistoryButton) {

        clearHistoryButton.addEventListener(
            "click",
            () => {

                if (
                    predictionHistory.length === 0
                ) {
                    return;
                }


                const confirmed =
                    confirm(
                        "Are you sure you want to clear your prediction history?"
                    );


                if (!confirmed) {
                    return;
                }


                predictionHistory = [];


                localStorage.removeItem(
                    "predictionHistory"
                );


                updateAllData();

            }
        );

    }


    /* =====================================================
       MASTER UPDATE
    ===================================================== */

    function updateAllData() {

        updateDashboardStats();

        updateAnalyticsStats();

        updateStudentInsights();

        updateHistoryTable();

        updateCharts();

    }


    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    updateSliderValues();

    updateAllData();

});