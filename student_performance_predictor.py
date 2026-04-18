import numpy as np
from sklearn.linear_model import LinearRegression

# -----------------------------
# TRAINING DATA (REALISTIC MULTI-FEATURE)
# Features: [Study Hours, Attendance %, Sleep Hours]
# -----------------------------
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
    [10, 95, 8],
])

# Marks
y = np.array([20, 25, 35, 45, 55, 65, 75, 85, 92, 98])

# -----------------------------
# TRAIN MODEL
# -----------------------------
model = LinearRegression()
model.fit(X, y)

# -----------------------------
# USER INPUT
# -----------------------------
try:
    hours = float(input("Enter study hours: "))
    attendance = float(input("Enter attendance %: "))
    sleep = float(input("Enter sleep hours: "))

    # validation
    if hours < 0 or attendance < 0 or sleep < 0:
        print("Invalid input values!")
    else:
        prediction = model.predict([[hours, attendance, sleep]])

        print("\n------ RESULT ------")
        print(f"Predicted Marks: {round(prediction[0], 2)}")

        # classification logic
        if prediction[0] >= 80:
            print("Performance: Excellent 🔥")
        elif prediction[0] >= 50:
            print("Performance: Average 🙂")
        else:
            print("Performance: Needs Improvement ⚠️")

        # extra insight (THIS MAKES IT LOOK PROFESSIONAL)
        print("\n--- Suggestions ---")
        if attendance < 70:
            print("- Improve attendance")
        if sleep < 6:
            print("- Improve sleep schedule")
        if hours < 3:
            print("- Increase study hours")

except ValueError:
    print("Please enter valid numeric inputs!")