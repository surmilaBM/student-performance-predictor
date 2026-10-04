from flask import Flask, render_template, request, jsonify

from student_performance_predictor import predict_performance

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "error": "No prediction data was received."
            }), 400

        # Read the 4 values coming from the student form
        hours = float(data.get("hours", 0))
        attendance = float(data.get("attendance", 0))
        assignment_completion = float(
            data.get("assignmentCompletion", 0)
        )
        sleep = float(data.get("sleep", 0))

        print("\n========== PREDICTION REQUEST ==========")
        print("Study Hours:", hours)
        print("Attendance:", attendance)
        print("Assignment Completion:", assignment_completion)
        print("Sleep Hours:", sleep)

        # ML model uses only:
        # StudyHours, Attendance, AssignmentCompletion
        #
        # Sleep is passed separately so it can be used
        # for personalized suggestions.
        result = predict_performance(
            study_hours=hours,
            attendance=attendance,
            assignment_completion=assignment_completion,
            sleep=sleep
        )

        print("MODEL RESULT:", result)
        print("========================================\n")

        return jsonify({
            "success": True,
            "prediction": result["marks"],
            "performance": result["performance"],
            "description": result["description"],
            "suggestions": result["suggestions"],
            "inputs": {
                "hours": hours,
                "attendance": attendance,
                "assignmentCompletion": assignment_completion,
                "sleep": sleep
            }
        })

    except ValueError as error:
        print("VALUE ERROR:", error)

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400

    except Exception as error:
        print("\n========== PREDICTION ERROR ==========")
        print(type(error).__name__)
        print(str(error))
        print("======================================\n")

        return jsonify({
            "success": False,
            "error": f"{type(error).__name__}: {str(error)}"
        }), 500


if __name__ == "__main__":
    app.run(debug=True)