from flask import Flask, render_template, request, jsonify

from student_performance_predictor import predict_performance


app = Flask(__name__)


# =========================================================
# HOME PAGE
# =========================================================

@app.route("/")
def home():
    return render_template("index.html")


# =========================================================
# PREDICTION API
# =========================================================

@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        hours = float(data.get("hours", 0))
        attendance = float(data.get("attendance", 0))
        sleep = float(data.get("sleep", 0))

        # Get prediction from ML model
        result = predict_performance(
            hours,
            attendance,
            sleep
        )

        return jsonify({
            "success": True,
            "prediction": result["marks"],
            "performance": result["performance"],
            "description": result["description"],
            "suggestions": result["suggestions"],

            "inputs": {
                "hours": hours,
                "attendance": attendance,
                "sleep": sleep
            }
        })

    except ValueError as error:

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400

    except Exception:

        return jsonify({
            "success": False,
            "error": "Something went wrong while making the prediction."
        }), 500


# =========================================================
# RUN FLASK APPLICATION
# =========================================================

if __name__ == "__main__":
    app.run(debug=True)