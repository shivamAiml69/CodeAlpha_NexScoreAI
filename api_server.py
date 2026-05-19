"""
CrediWise AI - Flask API Server
Serves predictions from trained credit scoring models
and dataset statistics for the dashboard.

Models:
  1. credit_scoring_model.pkl    -> Loan Approval (POST /api/predict)
  2. default_risk_model.pkl      -> Default Risk  (POST /api/predict-default)
  3. credit_score_regressor.pkl  -> Credit Score   (POST /api/predict-score)

Stats:
  GET /api/stats -> Combined stats from both datasets
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import os
from sklearn.base import BaseEstimator, TransformerMixin


# =============================================================
# Custom Transformers (MUST be defined before loading models)
# =============================================================

class LoanFeatureEngineer(BaseEstimator, TransformerMixin):
    """Creates derived features for the Loan Approval model."""
    def fit(self, X, y=None):
        return self

    def transform(self, X):
        X = X.copy()
        X['Loan_to_Income'] = X['Loan_Amount'] / (X['Income'] + 1)
        X['Monthly_Payment'] = X['Loan_Amount'] / (X['Loan_Term'] + 1)
        X['Monthly_Income'] = X['Income'] / 12
        X['DTI_Ratio'] = X['Monthly_Payment'] / (X['Monthly_Income'] + 1)
        X['Credit_Risk_Flag'] = (X['Credit_Score'] < 600).astype(int)
        X['Income_per_Age'] = X['Income'] / (X['Age'] + 1)
        return X


class CreditScoreFeatureEngineer(BaseEstimator, TransformerMixin):
    """Creates derived features for the Credit Score / Default model."""
    def fit(self, X, y=None):
        return self

    def transform(self, X):
        X = X.copy()
        # Key financial ratios
        X['Net_Worth'] = X['SAVINGS'] - X['DEBT']
        X['Expenditure_Ratio'] = X['R_EXPENDITURE_INCOME']
        X['Gambling_Flag'] = (X['CAT_GAMBLING'] == 'High').astype(int)
        X['Has_Mortgage'] = X['CAT_MORTGAGE'].astype(int)
        X['Has_Credit_Card'] = X['CAT_CREDIT_CARD'].astype(int)
        X['Has_Dependents'] = X['CAT_DEPENDENTS'].astype(int)
        return X


# =============================================================
# Flask App Setup
# =============================================================

app = Flask(__name__)
CORS(app)

# Load models
print("Loading trained models...")
model_loan = joblib.load('credit_scoring_model.pkl')
print("  [1] Loan Approval model loaded")

model_default = None
model_score = None
if os.path.exists('default_risk_model.pkl'):
    model_default = joblib.load('default_risk_model.pkl')
    print("  [2] Default Risk model loaded")
if os.path.exists('credit_score_regressor.pkl'):
    model_score = joblib.load('credit_score_regressor.pkl')
    print("  [3] Credit Score Regressor loaded")

# Load datasets
print("Loading datasets...")
df_loan = pd.read_csv('data/loan_prediction_dataset.csv')
print(f"  Loan dataset: {len(df_loan)} records")

df_credit = None
if os.path.exists('data/credit_score.csv'):
    df_credit = pd.read_csv('data/credit_score.csv')
    print(f"  Credit Score dataset: {len(df_credit)} records")


@app.route('/')
def home():
    return jsonify({
        'name': 'CrediWise AI API Server',
        'status': 'online',
        'models': {
            'loan_approval': 'credit_scoring_model.pkl',
            'default_risk': 'default_risk_model.pkl' if model_default else 'not loaded',
            'credit_score': 'credit_score_regressor.pkl' if model_score else 'not loaded',
        },
        'datasets': {
            'loan_prediction': f'{len(df_loan)} records',
            'credit_score': f'{len(df_credit)} records' if df_credit is not None else 'not loaded'
        },
        'endpoints': {
            'POST /api/predict': 'Loan approval prediction',
            'POST /api/predict-default': 'Default risk prediction',
            'POST /api/predict-score': 'Credit score prediction',
            'GET /api/stats': 'Dashboard statistics',
            'GET /api/health': 'Server health check'
        },
        'frontend': 'Open http://localhost:5173 in your browser for the UI'
    })


@app.route('/api/predict', methods=['POST'])
def predict():
    """Loan Approval prediction from loan_prediction_dataset model."""
    try:
        data = request.get_json()
        required_fields = ['Age', 'Income', 'Credit_Score', 'Loan_Amount', 'Loan_Term', 'Employment_Status']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        input_df = pd.DataFrame([{
            'Age': int(data['Age']),
            'Income': float(data['Income']),
            'Credit_Score': int(data['Credit_Score']),
            'Loan_Amount': float(data['Loan_Amount']),
            'Loan_Term': int(data['Loan_Term']),
            'Employment_Status': data['Employment_Status']
        }])

        prediction = model_loan.predict(input_df)[0]
        probabilities = model_loan.predict_proba(input_df)[0]
        approval_probability = float(probabilities[1])

        credit_score = int(data['Credit_Score'])
        income = float(data['Income'])
        loan_amount = float(data['Loan_Amount'])
        loan_term_months = int(data['Loan_Term'])

        monthly_payment = loan_amount / loan_term_months if loan_term_months > 0 else 0
        monthly_income = income / 12
        dti_ratio = round((monthly_payment / monthly_income * 100), 1) if monthly_income > 0 else 0

        if credit_score >= 750:
            utilization = np.random.randint(10, 25)
            risk_level = "Low"
        elif credit_score >= 650:
            utilization = np.random.randint(25, 45)
            risk_level = "Medium"
        else:
            utilization = np.random.randint(45, 80)
            risk_level = "High"

        recommendations = []
        if prediction == 1:
            recommendations.append({
                "type": "positive",
                "title": "Strong Approval Signal",
                "description": f"The applicant's profile scores a {approval_probability*100:.1f}% approval probability. The model's classifier has identified favorable patterns."
            })
        else:
            recommendations.append({
                "type": "warning",
                "title": "High Default Risk Detected",
                "description": f"The model predicts a {(1-approval_probability)*100:.1f}% chance of default. Key risk factors should be reviewed."
            })

        if dti_ratio > 30:
            recommendations.append({
                "type": "warning",
                "title": "Elevated Debt-to-Income Ratio",
                "description": f"DTI ratio of {dti_ratio}% exceeds the recommended 30% threshold. Consider a smaller loan amount or longer term."
            })
        else:
            recommendations.append({
                "type": "positive",
                "title": "Healthy Debt-to-Income Ratio",
                "description": f"DTI ratio of {dti_ratio}% is well within the recommended 30% threshold."
            })

        if credit_score < 650:
            recommendations.append({
                "type": "warning",
                "title": "Below-Average Credit Score",
                "description": f"A credit score of {credit_score} is below the 650 threshold. Improving this could increase approval odds."
            })

        response = {
            'approved': bool(prediction == 1),
            'approval_probability': round(approval_probability * 100, 1),
            'confidence': round(max(probabilities) * 100, 1),
            'credit_score': credit_score,
            'risk_level': risk_level,
            'dti_ratio': dti_ratio,
            'credit_utilization': utilization,
            'recommendations': recommendations,
            'input_summary': {
                'age': int(data['Age']),
                'income': float(data['Income']),
                'loan_amount': float(data['Loan_Amount']),
                'loan_term': int(data['Loan_Term']),
                'employment': data['Employment_Status']
            }
        }
        return jsonify(response)

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/predict-default', methods=['POST'])
def predict_default():
    """Default Risk prediction from credit_score.csv model."""
    if model_default is None:
        return jsonify({'error': 'Default risk model not loaded. Run train_model.py first.'}), 503

    try:
        data = request.get_json()
        required = ['INCOME', 'SAVINGS', 'DEBT', 'T_EXPENDITURE_12', 'CAT_GAMBLING']
        for field in required:
            if field not in data:
                return jsonify({'error': f'Missing field: {field}'}), 400

        # Build input with defaults for missing optional fields
        input_dict = {}
        key_features = [
            'INCOME', 'SAVINGS', 'DEBT',
            'R_SAVINGS_INCOME', 'R_DEBT_INCOME', 'R_DEBT_SAVINGS',
            'T_EXPENDITURE_12', 'T_EXPENDITURE_6', 'R_EXPENDITURE',
            'R_EXPENDITURE_INCOME', 'R_EXPENDITURE_SAVINGS', 'R_EXPENDITURE_DEBT',
            'T_HOUSING_12', 'R_HOUSING_INCOME',
            'T_GROCERIES_12', 'R_GROCERIES_INCOME',
            'T_GAMBLING_12', 'R_GAMBLING_INCOME',
            'T_HEALTH_12', 'R_HEALTH_INCOME',
            'T_EDUCATION_12', 'R_EDUCATION_INCOME',
            'T_UTILITIES_12', 'R_UTILITIES_INCOME',
            'CAT_DEBT', 'CAT_CREDIT_CARD',
            'CAT_MORTGAGE', 'CAT_SAVINGS_ACCOUNT', 'CAT_DEPENDENTS',
        ]
        for f in key_features:
            input_dict[f] = data.get(f, 0)
        input_dict['CAT_GAMBLING'] = data.get('CAT_GAMBLING', 'No')

        input_df = pd.DataFrame([input_dict])
        pred = model_default.predict(input_df)[0]
        proba = model_default.predict_proba(input_df)[0]
        risk_pct = round(float(proba[1]) * 100, 1)

        if risk_pct < 25:
            risk_level = "Low Risk"
        elif risk_pct < 50:
            risk_level = "Moderate Risk"
        else:
            risk_level = "High Risk"

        return jsonify({
            'default_risk': bool(pred == 1),
            'risk_assessment': risk_pct,
            'risk_level': risk_level,
            'confidence': round(float(max(proba)) * 100, 1)
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/predict-score', methods=['POST'])
def predict_score():
    """Credit Score prediction (regression) from credit_score.csv model."""
    if model_score is None:
        return jsonify({'error': 'Credit score model not loaded. Run train_model.py first.'}), 503

    try:
        data = request.get_json()
        key_features = [
            'INCOME', 'SAVINGS', 'DEBT',
            'R_SAVINGS_INCOME', 'R_DEBT_INCOME', 'R_DEBT_SAVINGS',
            'T_EXPENDITURE_12', 'T_EXPENDITURE_6', 'R_EXPENDITURE',
            'R_EXPENDITURE_INCOME', 'R_EXPENDITURE_SAVINGS', 'R_EXPENDITURE_DEBT',
            'T_HOUSING_12', 'R_HOUSING_INCOME',
            'T_GROCERIES_12', 'R_GROCERIES_INCOME',
            'T_GAMBLING_12', 'R_GAMBLING_INCOME',
            'T_HEALTH_12', 'R_HEALTH_INCOME',
            'T_EDUCATION_12', 'R_EDUCATION_INCOME',
            'T_UTILITIES_12', 'R_UTILITIES_INCOME',
            'CAT_GAMBLING', 'CAT_DEBT', 'CAT_CREDIT_CARD',
            'CAT_MORTGAGE', 'CAT_SAVINGS_ACCOUNT', 'CAT_DEPENDENTS',
        ]
        input_dict = {}
        for f in key_features:
            input_dict[f] = data.get(f, 0)
        input_dict['CAT_GAMBLING'] = data.get('CAT_GAMBLING', 'No')

        input_df = pd.DataFrame([input_dict])
        predicted_score = int(model_score.predict(input_df)[0])
        predicted_score = max(300, min(850, predicted_score))

        return jsonify({
            'predicted_credit_score': predicted_score,
            'rating': 'Excellent' if predicted_score >= 750 else 'Good' if predicted_score >= 650 else 'Fair' if predicted_score >= 550 else 'Poor'
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Returns combined statistics from BOTH datasets."""
    try:
        # ---- Loan dataset stats ----
        total = len(df_loan)
        approved = int(df_loan['Loan_Approved'].sum())
        rejected = total - approved
        approval_rate = round(approved / total * 100, 1)

        avg_credit_score = round(df_loan['Credit_Score'].mean(), 0)
        avg_income = round(df_loan['Income'].mean(), 0)
        avg_loan_amount = round(df_loan['Loan_Amount'].mean(), 0)

        # Income distribution
        income_bins = [0, 30000, 60000, 90000, 120000, 150000]
        income_labels = ['<30K', '30-60K', '60-90K', '90-120K', '120-150K']
        df_loan['Income_Bin'] = pd.cut(df_loan['Income'], bins=income_bins, labels=income_labels, right=False)
        income_dist = df_loan['Income_Bin'].value_counts().sort_index().to_dict()

        # Credit score distribution
        score_bins = [300, 400, 500, 600, 700, 850]
        score_labels = ['300-399', '400-499', '500-599', '600-699', '700-850']
        df_loan['Score_Bin'] = pd.cut(df_loan['Credit_Score'], bins=score_bins, labels=score_labels, right=False)
        score_dist = df_loan['Score_Bin'].value_counts().sort_index().to_dict()

        # Employment approval
        emp_stats = df_loan.groupby('Employment_Status')['Loan_Approved'].agg(['sum', 'count']).reset_index()
        emp_approval = []
        for _, row in emp_stats.iterrows():
            emp_approval.append({
                'status': row['Employment_Status'],
                'approved': int(row['sum']),
                'total': int(row['count']),
                'rate': round(row['sum'] / row['count'] * 100, 1)
            })

        # Term approval
        term_stats = df_loan.groupby('Loan_Term')['Loan_Approved'].agg(['sum', 'count']).reset_index()
        term_approval = []
        for _, row in term_stats.iterrows():
            term_approval.append({
                'term': int(row['Loan_Term']),
                'approved': int(row['sum']),
                'total': int(row['count']),
                'rate': round(row['sum'] / row['count'] * 100, 1)
            })

        response = {
            'total_applications': total,
            'approved': approved,
            'rejected': rejected,
            'approval_rate': approval_rate,
            'avg_credit_score': int(avg_credit_score),
            'avg_income': int(avg_income),
            'avg_loan_amount': int(avg_loan_amount),
            'income_distribution': {k: int(v) for k, v in income_dist.items()},
            'credit_score_distribution': {k: int(v) for k, v in score_dist.items()},
            'employment_approval': emp_approval,
            'term_approval': term_approval
        }

        # ---- Credit score dataset stats (if available) ----
        if df_credit is not None:
            cs = df_credit
            cs_score_bins = [300, 400, 500, 600, 700, 850]
            cs_score_labels = ['300-399', '400-499', '500-599', '600-699', '700-850']
            cs['Score_Bin'] = pd.cut(cs['CREDIT_SCORE'], bins=cs_score_bins, labels=cs_score_labels, right=False)
            cs_score_dist = cs['Score_Bin'].value_counts().sort_index().to_dict()

            # Gambling category distribution
            gambling_dist = cs['CAT_GAMBLING'].value_counts().to_dict()

            # Default rate by gambling
            gambling_default = []
            for cat in cs['CAT_GAMBLING'].unique():
                subset = cs[cs['CAT_GAMBLING'] == cat]
                gambling_default.append({
                    'category': cat,
                    'default_count': int(subset['DEFAULT'].sum()),
                    'total': int(len(subset)),
                    'default_rate': round(subset['DEFAULT'].mean() * 100, 1)
                })

            # Income vs Credit Score correlation
            income_cs_bins = [0, 50000, 100000, 200000, 400000, 700000]
            income_cs_labels = ['<50K', '50-100K', '100-200K', '200-400K', '400K+']
            cs['Inc_Bin'] = pd.cut(cs['INCOME'], bins=income_cs_bins, labels=income_cs_labels, right=False)
            income_score = cs.groupby('Inc_Bin', observed=True)['CREDIT_SCORE'].mean().round(0).to_dict()

            response['credit_dataset'] = {
                'total_customers': len(cs),
                'avg_credit_score': round(cs['CREDIT_SCORE'].mean(), 0),
                'default_rate': round(cs['DEFAULT'].mean() * 100, 1),
                'defaults': int(cs['DEFAULT'].sum()),
                'avg_income': round(cs['INCOME'].mean(), 0),
                'avg_debt': round(cs['DEBT'].mean(), 0),
                'avg_savings': round(cs['SAVINGS'].mean(), 0),
                'credit_score_distribution': {k: int(v) for k, v in cs_score_dist.items()},
                'gambling_distribution': gambling_dist,
                'gambling_default_rates': gambling_default,
                'income_vs_score': {k: int(v) for k, v in income_score.items()}
            }

        return jsonify(response)

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'online',
        'models': {
            'loan_approval': 'loaded',
            'default_risk': 'loaded' if model_default else 'not available',
            'credit_score': 'loaded' if model_score else 'not available',
        },
        'datasets': {
            'loan': len(df_loan),
            'credit_score': len(df_credit) if df_credit is not None else 0
        }
    })


if __name__ == '__main__':
    print("\n[*] CrediWise AI API Server starting...")
    print("   Endpoints:")
    print("   POST /api/predict         - Loan approval prediction")
    print("   POST /api/predict-default - Default risk prediction")
    print("   POST /api/predict-score   - Credit score prediction")
    print("   GET  /api/stats           - Dashboard statistics")
    print("   GET  /api/health          - Server health check\n")
    app.run(debug=True, port=5000)