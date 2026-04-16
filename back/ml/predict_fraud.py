import sys
import json
import numpy as np
import xgboost as xgb

# Dummy historical telemetry data for model training
# Features: [distance_from_event_km, event_intensity_index, historical_fraud_flags]
# Target: 1 (Fraudulent / Anomalous), 0 (Legitimate)
X_train = np.array([
    [5,    80, 0],   # Close, High intensity, 0 flags -> Legit (0)
    [100,  20, 3],   # Far away, low intensity, 3 flags -> Fraud (1)
    [2,    90, 1],   # Close, Critical intensity, 1 flags -> Legit (0)
    [50,   40, 5],   # Medium distance, medium intensity, 5 flags -> Fraud (1)
    [1,   100, 0],   # Very close, highest intensity, 0 flags -> Legit (0)
    [200,  10, 2],   # Very far, very low intensity, 2 flags -> Fraud (1)
])
y_train = np.array([0, 1, 0, 1, 0, 1])

def predict(policy_data):
    # Train robust XGBoost classifier on initialization
    model = xgb.XGBClassifier(use_label_encoder=False, eval_metric='logloss')
    model.fit(X_train, y_train)

    user_id = policy_data.get('workerId', 'Unknown')
    intensity = float(policy_data.get('intensity', 65))
    
    # Generate deterministic features based on hash
    user_hash = hash(user_id) % 100
    distance_km = float(policy_data.get('distance_km', user_hash))
    historical_flags = float(policy_data.get('historical_flags', (user_hash % 5)))
    
    X_test = np.array([[distance_km, intensity, historical_flags]])
    
    fraud_prob = model.predict_proba(X_test)[0][1]
    is_fraud = bool(model.predict(X_test)[0])
    
    # Optional logic threshold override
    if fraud_prob > 0.55:
        is_fraud = True
    
    return {
        "workerId": user_id,
        "fraud_probability": round(float(fraud_prob), 4),
        "is_fraud": is_fraud,
        "features_used": {
            "distance_km": distance_km,
            "event_intensity": intensity,
            "historical_flags": historical_flags
        }
    }

if __name__ == "__main__":
    try:
        input_data = sys.argv[1]
        data = json.loads(input_data)
        
        results = []
        if isinstance(data, list):
            for item in data:
                results.append(predict(item))
        else:
            results.append(predict(data))
            
        print(json.dumps(results))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
