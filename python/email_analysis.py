import argparse
import json
import sys
import os
import joblib
import numpy as np

# --- Safe UTF-8 output for Next.js ---
sys.stdout.reconfigure(encoding="utf-8")

# --- Model Path ---
MODEL_PATH = "python/models/svm_phishing_detector.pkl"

# --- Load Model ---
try:
    model = joblib.load(MODEL_PATH)
except Exception as e:
    print(json.dumps({"error": f"Failed to load model: {str(e)}"}))
    sys.exit(1)


def analyze_email(sender, receiver, date, subject, body):
    if not body.strip():
        return {"error": "Email body is empty."}

    X_input = [body]

    # Predict
    prediction = model.predict(X_input)[0]
    # Confidence estimation
    if hasattr(model, "decision_function"):
        confidence = float(abs(model.decision_function(X_input)[0]))
    elif hasattr(model, "predict_proba"):
        confidence = float(np.max(model.predict_proba(X_input)[0]))
    else:
        confidence = 0.0
    label = "Phishing" if prediction == 1 else "Legitimate"
    return {
        "label": label,
        "confidence": confidence,
    }


# --- Entry Point ---
if __name__ == "__main__":
    sender = sys.argv[1]
    receiver = sys.argv[2]
    date = sys.argv[3]
    subject = sys.argv[4]
    body = sys.argv[5]
    
    if len(sys.argv) < 6:
        print(json.dumps({"error": "Insufficient arguments provided."}))
        sys.exit(1)

    try:
        result = analyze_email(
            sender,
            receiver,
            date,
            subject,
            body,
        )
        print(json.dumps(result, ensure_ascii=False))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
