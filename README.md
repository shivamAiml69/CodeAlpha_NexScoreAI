# NexScore AI — Credit Score Intelligence Platform

A full-stack machine learning platform for **credit scoring**, **loan approval prediction**, and **default risk assessment**. Built with a Python ML backend and a React + TypeScript frontend.

---

## 🚀 Features

- **3 Trained ML Models**
  - **Loan Approval Classifier** — Predicts loan approval using Random Forest (trained on `loan_prediction_dataset.csv`)
  - **Default Risk Classifier** — Predicts customer default probability (trained on `credit_score.csv`)
  - **Credit Score Regressor** — Predicts credit score from financial profile (trained on `credit_score.csv`)
- **Interactive Dashboard** — Real-time dataset analytics with charts (Recharts)
- **Dual Prediction Forms** — Tab-based UI for Loan Approval and Credit Score analysis
- **AI-Powered Insights** — Contextual recommendations based on prediction results
- **Modern Glassmorphism UI** — Dark-mode fintech aesthetic with Framer Motion animations

---

## 🛠️ Tech Stack

| Layer      | Technology                                      |
|------------|------------------------------------------------|
| Frontend   | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts |
| Backend    | Python, Flask, Flask-CORS                       |
| ML         | Scikit-Learn (Random Forest, Logistic Regression, Decision Tree) |
| Data       | Pandas, NumPy, Joblib                           |

---

## 📁 Project Structure

```
NexScore AI/
├── data/
│   ├── loan_prediction_dataset.csv   # 2,000 loan records
│   └── credit_score.csv              # 1,000 customer financial profiles
├── src/
│   └── app/
│       ├── pages/
│       │   ├── Landing.tsx            # Hero landing page
│       │   ├── Dashboard.tsx          # Analytics dashboard
│       │   ├── PredictForm.tsx        # Dual-tab prediction form
│       │   └── Result.tsx             # Prediction results display
│       ├── components/
│       │   └── Layout.tsx             # App shell layout
│       └── routes.tsx                 # React Router config
├── train_model.py                    # ML training pipeline (3 models)
├── api_server.py                     # Flask API server
├── check_overfitting.py              # Model diagnostic script
├── requirements.txt                  # Python dependencies
├── package.json                      # Node.js dependencies
└── vite.config.ts                    # Vite configuration
```

---

## ⚡ Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+

### 1. Clone & Install

```cmd
REM Clone the repository
git clone https://github.com/yourusername/nexscore-ai.git
cd nexscore-ai

REM Python dependencies
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

REM Node dependencies
npm install
```

### 2. Train Models

```cmd
python train_model.py
```

This generates 3 model files:
- `credit_scoring_model.pkl` — Loan Approval
- `default_risk_model.pkl` — Default Risk
- `credit_score_regressor.pkl` — Credit Score Prediction

### 3. Start the API Server

```cmd
python api_server.py
```
> Runs on http://localhost:5000

### 4. Start the Frontend

```cmd
npm run dev
```
> Runs on http://localhost:5173

Open **http://localhost:5173** in your browser.

---

## 📊 Model Performance

### Model A — Loan Approval (loan_prediction_dataset.csv)

| Model               | Accuracy | Precision | Recall | F1 Score | ROC-AUC | CV AUC |
|---------------------|----------|-----------|--------|----------|---------|--------|
| Logistic Regression | 0.9150   | 0.7361    | 0.7794 | 0.7571   | 0.9665  | 0.9727 |
| Decision Tree       | 1.0000   | 1.0000    | 1.0000 | 1.0000   | 1.0000  | 0.9971 |
| **Random Forest**   | 0.9950   | 1.0000    | 0.9706 | 0.9851   | 1.0000  | 1.0000 |

> Best model selected: **Decision Tree** (AUC = 1.0000)

### Model B — Default Risk (credit_score.csv)

| Metric    | Value  |
|-----------|--------|
| Accuracy  | 0.6900 |
| Precision | 0.3529 |
| Recall    | 0.1053 |
| F1 Score  | 0.1622 |
| ROC-AUC   | 0.6040 |
| CV AUC    | 0.6060 |

### Model C — Credit Score Regressor (credit_score.csv)

| Metric | Value  |
|--------|--------|
| MAE    | 22.74  |
| RMSE   | 31.07  |
| R²     | 0.7568 |

---

## 🔗 API Endpoints

| Method | Endpoint              | Description                |
|--------|-----------------------|----------------------------|
| GET    | `/`                   | API status & info          |
| POST   | `/api/predict`        | Loan approval prediction   |
| POST   | `/api/predict-default`| Default risk prediction    |
| POST   | `/api/predict-score`  | Credit score prediction    |
| GET    | `/api/stats`          | Dashboard statistics       |
| GET    | `/api/health`         | Server health check        |

---

## 📄 License

This project is for educational purposes.