document.getElementById('prediction-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        age: parseFloat(formData.get('age')),
        cholesterol: parseFloat(formData.get('cholesterol')),
        blood_pressure: parseFloat(formData.get('blood_pressure')),
        glucose: parseFloat(formData.get('glucose')),
        bmi: parseFloat(formData.get('bmi'))
    };
    
    fetch('/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        const resultDiv = document.getElementById('result');
        const riskText = document.getElementById('risk-text');
        const probText = document.getElementById('probability-text');
        
        riskText.textContent = `Risk Level: ${result.risk}`;
        probText.textContent = `Probability: ${result.probability}%`;
        
        resultDiv.className = result.risk === 'High' ? 'result high-risk' : 'result low-risk';
        resultDiv.classList.remove('hidden');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    });
});