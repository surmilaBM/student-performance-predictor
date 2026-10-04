import os
import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)


# =========================================================
# DATASET
# =========================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATASET_PATH = os.path.join(
    BASE_DIR,
    "dataset",
    "student_performance.csv"
)


# =========================================================
# LOAD AND CLEAN DATA
# =========================================================

df = pd.read_csv(DATASET_PATH)

# Remove duplicate records
df = df.drop_duplicates().reset_index(drop=True)


# =========================================================
# FEATURES AND TARGET
# =========================================================
#
# The model uses only the three actual academic features
# selected for this project.
#
# SleepHours is NOT an ML feature because the dataset does
# not contain a SleepHours column. It is used only for
# personalized suggestions.
#
# FinalGrade is excluded because it is strongly related to
# ExamScore and could cause target leakage.
# =========================================================

FEATURES = [
    "StudyHours",
    "Attendance",
    "AssignmentCompletion"
]

TARGET = "ExamScore"


X = df[FEATURES]
y = df[TARGET]


# =========================================================
# TRAIN / TEST SPLIT
# =========================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)


# =========================================================
# RANDOM FOREST MODEL
# =========================================================

model = RandomForestRegressor(
    n_estimators=300,
    random_state=42,
    n_jobs=-1,
    min_samples_leaf=2
)

model.fit(
    X_train,
    y_train
)


# =========================================================
# MODEL EVALUATION
# =========================================================

test_predictions = model.predict(X_test)

MAE = mean_absolute_error(
    y_test,
    test_predictions
)

RMSE = mean_squared_error(
    y_test,
    test_predictions
) ** 0.5

R2 = r2_score(
    y_test,
    test_predictions
)


# =========================================================
# PERFORMANCE CLASSIFICATION
# =========================================================

def classify_performance(marks):

    if marks >= 80:

        return (
            "Excellent",
            "Strong academic indicators. Keep maintaining "
            "your current learning routine."
        )

    elif marks >= 50:

        return (
            "Average",
            "There is room for improvement. Small improvements "
            "in your academic routine can help."
        )

    else:

        return (
            "Needs Improvement",
            "The current academic indicators suggest that "
            "some areas of your academic routine need attention."
        )


# =========================================================
# PERSONALIZED SUGGESTIONS
# =========================================================

def generate_suggestions(
    study_hours,
    attendance,
    assignment_completion,
    sleep=None
):

    suggestions = []


    # -----------------------------------------------------
    # STUDY HOURS
    # -----------------------------------------------------

    if study_hours < 8:

        suggestions.append(
            "Consider gradually increasing your focused "
            "study time."
        )


    # -----------------------------------------------------
    # ATTENDANCE
    # -----------------------------------------------------

    if attendance < 70:

        suggestions.append(
            "Try to improve your attendance for better "
            "academic consistency."
        )


    # -----------------------------------------------------
    # ASSIGNMENT COMPLETION
    # -----------------------------------------------------

    if assignment_completion < 70:

        suggestions.append(
            "Try to complete assignments more consistently "
            "to strengthen your academic performance."
        )


    # -----------------------------------------------------
    # SLEEP
    # -----------------------------------------------------

    if sleep is not None and sleep < 6:

        suggestions.append(
            "Try to maintain a more consistent sleep "
            "routine to support your studies."
        )


    # -----------------------------------------------------
    # POSITIVE FEEDBACK
    # -----------------------------------------------------

    if not suggestions:

        if (
            study_hours >= 15
            and attendance >= 80
            and assignment_completion >= 85
        ):

            suggestions.append(
                "Your academic indicators look well balanced. "
                "Keep maintaining this consistency."
            )

        else:

            suggestions.append(
                "Your current academic routine looks reasonably "
                "balanced. Keep building consistency."
            )


    # -----------------------------------------------------
    # LIMIT TO THREE
    # -----------------------------------------------------

    return suggestions[:3]


# =========================================================
# PREDICTION FUNCTION
# =========================================================

def predict_performance(
    study_hours,
    attendance,
    sleep=None,
    assignment_completion=None
):

    # -----------------------------------------------------
    # VALIDATE STUDY HOURS
    # -----------------------------------------------------
    #
    # The dataset contains study-hour values from 5 to 44.
    # The application intentionally limits the student UI
    # to 5-24 hours, so predictions remain within a
    # realistic daily range while staying inside the
    # dataset's observed range.
    # -----------------------------------------------------

    if study_hours < 5 or study_hours > 24:

        raise ValueError(
            "Study hours must be between 5 and 24."
        )


    # -----------------------------------------------------
    # VALIDATE ATTENDANCE
    # -----------------------------------------------------

    if attendance < 60 or attendance > 100:

        raise ValueError(
            "Attendance must be between 60 and 100."
        )


    # -----------------------------------------------------
    # VALIDATE ASSIGNMENT COMPLETION
    # -----------------------------------------------------

    if assignment_completion is None:

        raise ValueError(
            "Assignment completion is required."
        )


    if (
        assignment_completion < 50
        or assignment_completion > 100
    ):

        raise ValueError(
            "Assignment completion must be between 50 and 100."
        )


    # -----------------------------------------------------
    # VALIDATE SLEEP
    # -----------------------------------------------------

    if sleep is not None:

        if sleep < 0 or sleep > 24:

            raise ValueError(
                "Sleep hours must be between 0 and 24."
            )


    # -----------------------------------------------------
    # CREATE MODEL INPUT
    # -----------------------------------------------------

    input_data = pd.DataFrame([{

        "StudyHours": study_hours,

        "Attendance": attendance,

        "AssignmentCompletion":
            assignment_completion

    }])


    # -----------------------------------------------------
    # MAKE PREDICTION
    # -----------------------------------------------------

    prediction = model.predict(
        input_data[FEATURES]
    )


    marks = float(
        prediction[0]
    )


    # Keep prediction within valid exam-score range
    marks = max(
        0,
        min(100, marks)
    )


    marks = round(
        marks,
        2
    )


    # -----------------------------------------------------
    # PERFORMANCE CLASSIFICATION
    # -----------------------------------------------------

    performance, description = classify_performance(
        marks
    )


    # -----------------------------------------------------
    # PERSONALIZED SUGGESTIONS
    # -----------------------------------------------------

    suggestions = generate_suggestions(

        study_hours,

        attendance,

        assignment_completion,

        sleep

    )


    # -----------------------------------------------------
    # RETURN RESULT
    # -----------------------------------------------------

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

        "model": "Random Forest Regressor",

        "features": FEATURES,

        "target": TARGET,

        "training_samples": len(X_train),

        "testing_samples": len(X_test),

        "dataset_rows": len(df),

        "mae": round(MAE, 2),

        "rmse": round(RMSE, 2),

        "r2": round(R2, 4)

    }


# =========================================================
# TEST WHEN RUN DIRECTLY
# =========================================================

if __name__ == "__main__":

    result = predict_performance(

        study_hours=20,

        attendance=80,

        assignment_completion=85,

        sleep=7

    )


    print("\n========================================")

    print(
        "   STUDENT PERFORMANCE PREDICTOR"
    )

    print("========================================")


    print(
        f"Dataset rows     : {len(df)}"
    )

    print(
        f"Training samples : {len(X_train)}"
    )

    print(
        f"Testing samples  : {len(X_test)}"
    )

    print(
        "Model            : Random Forest Regressor"
    )


    print("\n----------------------------------------")

    print("Model Evaluation")

    print("----------------------------------------")


    print(
        f"MAE              : {MAE:.2f}"
    )

    print(
        f"RMSE             : {RMSE:.2f}"
    )

    print(
        f"R2 Score         : {R2:.4f}"
    )


    print("\n----------------------------------------")

    print("Features")

    print("----------------------------------------")


    for feature in FEATURES:

        print(
            f"- {feature}"
        )


    print("\n----------------------------------------")

    print("Sample Prediction")

    print("----------------------------------------")


    print(
        f"Predicted Marks : {result['marks']}"
    )

    print(
        f"Performance     : {result['performance']}"
    )


    print(
        f"\n{result['description']}"
    )


    print("\nSuggestions:")


    for suggestion in result["suggestions"]:

        print(
            f"- {suggestion}"
        )