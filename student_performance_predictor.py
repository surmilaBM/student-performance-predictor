import numpy as np
from sklearn.linear_model import LinearRegression


# =========================================================
# TRAINING DATA
# Features:
# [Study Hours, Attendance %, Sleep Hours]
# =========================================================

X = np.array([
    [1, 50, 5],
    [2, 55, 5],
    [3, 60, 6],
    [4, 65, 6],
    [5, 70, 6],
    [6, 75, 7],
    [7, 80, 7],
    [8, 85, 8],
    [9, 90, 8],
    [10, 95, 8]
])

# Target: Student Marks
y = np.array([
    20, 25, 35, 45, 55,
    65, 75, 85, 92, 98
])


# =========================================================
# TRAIN MODEL
# =========================================================

model = LinearRegression()
model.fit(X, y)


# =========================================================
# PREDICTION FUNCTION
# =========================================================

def predict_performance(hours, attendance, sleep):

    # Input validation
    if hours < 0:
        raise ValueError("Study hours cannot be negative.")

    if attendance < 0 or attendance > 100:
        raise ValueError("Attendance must be between 0 and 100.")

    if sleep < 0:
        raise ValueError("Sleep hours cannot be negative.")

    # Make prediction
    prediction = model.predict([
        [hours, attendance, sleep]
    ])

    marks = float(prediction[0])

    # Keep prediction within a realistic marks range
    marks = max(0, min(100, marks))

    marks = round(marks, 2)


    # =====================================================
    # PERFORMANCE CLASSIFICATION
    # =====================================================

    if marks >= 80:

        performance = "Excellent"

        description = (
            "Strong academic indicators. "
            "Keep maintaining your current habits."
        )

    elif marks >= 50:

        performance = "Average"

        description = (
            "There is room for improvement. "
            "Small improvements in your routine can help."
        )

    else:

        performance = "Needs Improvement"

        description = (
            "Your current indicators suggest that "
            "you should focus on improving your academic habits."
        )


    # =====================================================
    # PERSONALIZED SUGGESTIONS
    # =====================================================

    suggestions = []

    if attendance < 70:
        suggestions.append(
            "Improve your attendance for better academic consistency."
        )

    if sleep < 6:
        suggestions.append(
            "Try to maintain at least 6 hours of sleep."
        )

    if hours < 3:
        suggestions.append(
            "Consider increasing your daily study time."
        )

    if not suggestions:
        suggestions.append(
            "Your study, attendance and sleep indicators are balanced."
        )

    if marks >= 80:
        suggestions.append(
            "Keep following your current routine and maintain consistency."
        )


    # =====================================================
    # RETURN RESULTS
    # =====================================================

    return {
        "marks": marks,
        "performance": performance,
        "description": description,
        "suggestions": suggestions
    }


# =========================================================
# MODEL INFORMATION
# =========================================================

def get_model_info():

    return {
        "model": "Linear Regression",
        "features": [
            "Study Hours",
            "Attendance",
            "Sleep Hours"
        ],
        "training_samples": len(X)
    }


# =========================================================
# TEST WHEN RUN DIRECTLY
# =========================================================

if __name__ == "__main__":

    result = predict_performance(
        hours=6,
        attendance=80,
        sleep=7
    )

    print("\n------ STUDENT PERFORMANCE PREDICTOR ------")

    print(f"Predicted Marks: {result['marks']}")

    print(f"Performance: {result['performance']}")

    print(f"\n{result['description']}")

    print("\nSuggestions:")

    for suggestion in result["suggestions"]:
        print(f"- {suggestion}")