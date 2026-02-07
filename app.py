from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load models
lr_model = joblib.load('lr_model.pkl')
rf_model = joblib.load('rf_model.pkl')

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    features = np.array([[
        data['age'],
        data['cholesterol'],
        data['blood_pressure'],
        data['glucose'],
        data['bmi']
    ]])
    
    # Predict with Logistic Regression
    lr_prob = lr_model.predict_proba(features)[0][1]
    
    # Predict with Random Forest
    rf_prob = rf_model.predict_proba(features)[0][1]
    
    # Average probability
    avg_prob = (lr_prob + rf_prob) / 2
    
    risk = "High" if avg_prob > 0.5 else "Low"
    
    return jsonify({
        'risk': risk,
        'probability': round(avg_prob * 100, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)