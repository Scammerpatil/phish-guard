import json
import sys
import os
import nltk
import string
import joblib
import numpy as np
from nltk.stem.snowball import SnowballStemmer
from nltk.corpus import stopwords

# --- Safe UTF-8 output for Next.js ---
sys.stdout.reconfigure(encoding="utf-8")

# --- Ensure NLTK data is available ---
nltk.download('punkt', quiet=True)
nltk.download('punkt_tab', quiet=True)
nltk.download('stopwords', quiet=True)

# --- Paths to model and vectorizer ---
MODEL_PATH = "python/models/sms_spam_detection.pkl"
VECTORIZER_PATH = "python/models/tfidf_vectorizer.pkl"

# --- Load Model and Vectorizer ---
try:
    model = joblib.load(MODEL_PATH)
except Exception as e:
    print(json.dumps({"error": f"Failed to load model: {str(e)}"}))
    sys.exit(1)

try:
    vectorizer = joblib.load(VECTORIZER_PATH)
except Exception as e:
    print(json.dumps({"error": f"Failed to load vectorizer: {str(e)}"}))
    sys.exit(1)

# --- Initialize Stemmer ---
ss = SnowballStemmer('english')

# --- Preprocessing Function ---
def transform_text(text):
    text = text.lower()
    text = nltk.word_tokenize(text)

    corpus = [i for i in text if i.isalnum()]

    filtered = []
    for i in corpus:
        if i not in stopwords.words('english') and i not in string.punctuation:
            filtered.append(ss.stem(i))

    return " ".join(filtered)

# --- Analysis Function ---
def analyze_sms(body):
    if not body.strip():
        return {"error": "SMS body is empty."}

    transformed = transform_text(body)
    X = vectorizer.transform([transformed]).toarray()

    prediction = model.predict(X)[0]
    if hasattr(model, "decision_function"):
        confidence = float(abs(model.decision_function(X)[0]))
    elif hasattr(model, "predict_proba"):
        confidence = float(np.max(model.predict_proba(X)[0]))
    else:
        confidence = 0.0

    label = "Phishing" if prediction == 1 else "Legitimate"
    return {"label": label, "confidence": confidence}

# --- Entry Point ---
if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Insufficient arguments provided."}))
        sys.exit(1)

    body = sys.argv[1]
    try:
        result = analyze_sms(body)
        print(json.dumps(result, ensure_ascii=False))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
