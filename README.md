# Student Performance Predictor

A machine learning powered web application that estimates a student's exam performance from their current academic habits and provides personalized feedback based on their inputs and prediction history.

The project combines a Flask web application, a trained Random Forest regression model, interactive analytics, prediction history, and personalized student insights in a clean dashboard.

---

## Features

### Dashboard
- Latest predicted score
- Total predictions
- Personal highest score
- Performance trend
- Quick performance insight

### Performance Prediction
Students enter:
- Study Hours
- Attendance
- Assignment Completion
- Sleep Hours

The application generates:
- Predicted exam score
- Performance level
- Personalized suggestions
- Input summary
- Visual score indicator

### Analytics
- Average predicted score
- Highest and lowest scores
- Total predictions
- Performance trend chart
- Performance level distribution
- Prediction history

### Student Insights
Prediction history is used to identify:
- Strongest area
- Focus area
- Study pattern
- Attendance pattern
- Assignment completion pattern
- Sleep pattern
- Recent improvements or drops
- Personalized takeaway

### Prediction History
History is stored locally in the browser using `localStorage`.

Each entry records:
- Study Hours
- Attendance
- Assignment Completion
- Sleep Hours
- Predicted Marks
- Performance Level
- Prediction Time

---

## Machine Learning

The prediction model uses a **Random Forest Regressor** from Scikit-learn.

### Model Features

```text
StudyHours
Attendance
AssignmentCompletion
```

### Target

```text
ExamScore
```

### Sleep Hours

Sleep Hours is collected from the student but is **not used as a machine learning feature** because the dataset does not contain a corresponding SleepHours column.

Instead, Sleep Hours is used for personalized suggestions and routine analysis.

---

## Dataset

The project uses a student performance dataset containing academic, behavioral, and demographic information.

The model intentionally uses only:

```text
StudyHours
Attendance
AssignmentCompletion
```

`ExamScore` is the prediction target.

`FinalGrade` is excluded because it is strongly related to exam score and could introduce target leakage.

Duplicate records are removed during model preparation.

---

## Model Configuration

```python
RandomForestRegressor(
    n_estimators=300,
    random_state=42,
    n_jobs=-1,
    min_samples_leaf=2
)
```

The dataset is split into:
- 80% training data
- 20% testing data

Evaluation metrics:
- MAE
- RMSE
- R² Score

---

## Performance Levels

| Score | Performance |
|------:|-------------|
| 80–100 | Excellent |
| 50–79 | Average |
| Below 50 | Needs Improvement |

---

## Technology Stack

### Backend
- Python
- Flask
- Pandas
- Scikit-learn

### Machine Learning
- Random Forest Regression
- Train/Test Split
- MAE
- RMSE
- R² Score

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js
- Google Fonts

### Storage
- Browser `localStorage`

---

## Project Structure

```text
student-performance-predictor/
│
├── app.py
├── student_performance_predictor.py
├── README.md
│
├── dataset/
│   └── student_performance.csv
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

---

## How It Works

```text
Student enters academic information
                ↓
          Flask receives data
                ↓
       Input validation
                ↓
       Random Forest prediction
                ↓
        Predicted exam score
                ↓
     Performance level generated
                ↓
 Personalized suggestions created
                ↓
       Result shown to student
                ↓
 Prediction saved to local history
                ↓
 Analytics and insights updated
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/surmilaBM/student-performance-predictor.git
```

### 2. Open the project

```bash
cd student-performance-predictor
```

### 3. Create a virtual environment

Windows:

```bash
python -m venv venv
```

### 4. Activate it

Command Prompt:

```bash
venv\Scripts\activate
```

PowerShell:

```bash
venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install flask pandas scikit-learn
```

---

## Running the Application

Start the Flask server:

```bash
python app.py
```

Then open:

```text
http://127.0.0.1:5000
```

---

## Example

A student might enter:

```text
Study Hours: 15
Attendance: 85%
Assignment Completion: 90%
Sleep Hours: 7
```

The three model-supported academic inputs are sent to the Random Forest model.

Sleep Hours is used separately for personalized feedback.

The result includes:

```text
Predicted Marks
Performance Level
Personalized Suggestions
Input Summary
```

---

## Why Random Forest?

Random Forest can capture more complex relationships between academic features than a simple linear model.

The final application therefore uses Random Forest regression for the prediction pipeline.

---

## User Experience

The application is organized into three sections:

### Dashboard
A quick overview of recent performance and progress.

### Prediction
A focused interface for entering academic information and generating a prediction.

### Analytics
A detailed view of prediction history, trends, performance distribution, and personalized insights.

The student-facing interface stays simple while the machine learning pipeline operates behind the application.

---

## Important Note

This project is an educational machine learning application.

Predicted marks are estimates generated by a machine learning model and should not be treated as official examination results or guaranteed academic outcomes.

The application is intended for learning, experimentation, and understanding how student performance prediction can be implemented using machine learning.

---

## Future Improvements

Possible future improvements include:

- User accounts and cloud-based history
- Database storage
- Advanced model comparison
- Model performance monitoring
- Additional student analytics
- Improved recommendation logic
- Cloud deployment
- Authentication and personalized student profiles

---

## License

This project is created for educational and learning purposes.
