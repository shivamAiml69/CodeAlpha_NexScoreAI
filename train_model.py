"""
CrediWise AI - Credit Scoring Model Training Script
=====================================================
TASK 1: Credit Scoring Model

Uses TWO datasets:
  1. loan_prediction_dataset.csv  -> Loan Approval Prediction (classification)
  2. credit_score.csv             -> Credit Score Prediction (regression) + Default Prediction (classification)

Models trained:
  - Model A: Loan Approval  (Logistic Regression, Decision Tree, Random Forest)
  - Model B: Default Risk   (Random Forest on credit_score.csv)
  - Model C: Credit Score    (Random Forest Regressor on credit_score.csv)
"""

import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, classification_report, confusion_matrix,
    mean_absolute_error, mean_squared_error, r2_score
)
import warnings

warnings.filterwarnings('ignore')


# =============================================================
# Custom Transformers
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


def train_loan_model():
    """Train Model A: Loan Approval Prediction using loan_prediction_dataset.csv"""
    print("\n" + "=" * 65)
    print("  MODEL A: Loan Approval Prediction")
    print("  Dataset: loan_prediction_dataset.csv")
    print("=" * 65)

    df = pd.read_csv('data/loan_prediction_dataset.csv')
    print(f"\n  [1] Dataset: {df.shape[0]} records, {df.shape[1]} columns")
    print(f"      Target (Loan_Approved): {(df['Loan_Approved']==1).sum()} approved, {(df['Loan_Approved']==0).sum()} rejected")

    X = df.drop('Loan_Approved', axis=1)
    y = df['Loan_Approved']

    numerical_cols = [
        'Age', 'Income', 'Credit_Score', 'Loan_Amount', 'Loan_Term',
        'Loan_to_Income', 'Monthly_Payment', 'Monthly_Income',
        'DTI_Ratio', 'Credit_Risk_Flag', 'Income_per_Age'
    ]
    categorical_cols = ['Employment_Status']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numerical_cols),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_cols)
        ])

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print(f"      Train: {X_train.shape[0]}, Test: {X_test.shape[0]}")

    models = {
        "Logistic Regression": LogisticRegression(random_state=42, max_iter=1000),
        "Decision Tree": DecisionTreeClassifier(random_state=42, max_depth=5, min_samples_split=10),
        "Random Forest": RandomForestClassifier(random_state=42, n_estimators=100, max_depth=8, min_samples_split=5),
    }

    print(f"\n  [2] Training 3 classifiers...\n")

    results = {}
    best_model_name = None
    best_roc_auc = 0
    best_pipeline = None

    for name, model in models.items():
        clf = Pipeline(steps=[
            ('feature_engineer', LoanFeatureEngineer()),
            ('preprocessor', preprocessor),
            ('model', model)
        ])
        clf.fit(X_train, y_train)
        y_pred = clf.predict(X_test)
        y_proba = clf.predict_proba(X_test)[:, 1]

        acc = accuracy_score(y_test, y_pred)
        prec = precision_score(y_test, y_pred, zero_division=0)
        rec = recall_score(y_test, y_pred, zero_division=0)
        f1 = f1_score(y_test, y_pred, zero_division=0)
        roc = roc_auc_score(y_test, y_proba)

        cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
        cv_scores = cross_val_score(clf, X, y, cv=cv, scoring='roc_auc')

        cm = confusion_matrix(y_test, y_pred)
        tn, fp, fn, tp = cm.ravel()

        results[name] = {'accuracy': acc, 'precision': prec, 'recall': rec, 'f1': f1, 'roc_auc': roc, 'cv_mean': cv_scores.mean()}

        print(f"      {name}:")
        print(f"        Accuracy={acc:.4f}  Precision={prec:.4f}  Recall={rec:.4f}  F1={f1:.4f}  ROC-AUC={roc:.4f}")
        print(f"        CV ROC-AUC: {cv_scores.mean():.4f} (+/- {cv_scores.std():.4f})")
        print(f"        Confusion: TN={tn} FP={fp} FN={fn} TP={tp}")
        print(f"        {classification_report(y_test, y_pred, target_names=['Rejected','Approved'], zero_division=0)}")

        if roc > best_roc_auc:
            best_roc_auc = roc
            best_model_name = name
            best_pipeline = clf

    # Comparison table
    print(f"  [3] Model Comparison:")
    print(f"      {'Model':<25} {'Acc':>8} {'Prec':>8} {'Rec':>8} {'F1':>8} {'AUC':>8} {'CV':>8}")
    print(f"      {'-'*25} {'-'*8} {'-'*8} {'-'*8} {'-'*8} {'-'*8} {'-'*8}")
    for name, r in results.items():
        marker = " <--BEST" if name == best_model_name else ""
        print(f"      {name:<25} {r['accuracy']:>8.4f} {r['precision']:>8.4f} {r['recall']:>8.4f} {r['f1']:>8.4f} {r['roc_auc']:>8.4f} {r['cv_mean']:>8.4f}{marker}")

    # Feature importance
    print(f"\n  [4] Feature Importance (Random Forest):")
    rf_pipeline = Pipeline(steps=[
        ('feature_engineer', LoanFeatureEngineer()),
        ('preprocessor', preprocessor),
        ('model', RandomForestClassifier(random_state=42, n_estimators=100, max_depth=8, min_samples_split=5))
    ])
    rf_pipeline.fit(X_train, y_train)
    num_features = numerical_cols
    cat_features = list(rf_pipeline.named_steps['preprocessor'].named_transformers_['cat'].get_feature_names_out(categorical_cols))
    all_features = num_features + cat_features
    importances = rf_pipeline.named_steps['model'].feature_importances_
    for feat, imp in sorted(zip(all_features, importances), key=lambda x: x[1], reverse=True)[:8]:
        bar = '#' * int(imp * 50)
        print(f"      {feat:<30} {imp:.4f}  {bar}")

    # Save
    joblib.dump(best_pipeline, 'credit_scoring_model.pkl')
    print(f"\n  [5] Saved: credit_scoring_model.pkl (Best: {best_model_name}, AUC={best_roc_auc:.4f})")


def train_credit_models():
    """Train Model B (Default Prediction) and Model C (Credit Score Regression) from credit_score.csv"""
    print("\n" + "=" * 65)
    print("  MODEL B & C: Default Risk + Credit Score Prediction")
    print("  Dataset: credit_score.csv")
    print("=" * 65)

    df = pd.read_csv('data/credit_score.csv')
    print(f"\n  [1] Dataset: {df.shape[0]} records, {df.shape[1]} columns")
    print(f"      Default: {(df['DEFAULT']==1).sum()} yes, {(df['DEFAULT']==0).sum()} no")
    print(f"      Credit Score range: {df['CREDIT_SCORE'].min()} - {df['CREDIT_SCORE'].max()} (mean={df['CREDIT_SCORE'].mean():.0f})")

    # Drop customer ID
    df = df.drop('CUST_ID', axis=1)

    # Select key features (not all 84 columns - pick the most meaningful)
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

    numerical_features = [f for f in key_features if f != 'CAT_GAMBLING']
    categorical_features = ['CAT_GAMBLING']

    # ---- MODEL B: Default Prediction (Classification) ----
    print(f"\n  --- MODEL B: Default Risk Prediction ---")

    X_b = df[key_features]
    y_b = df['DEFAULT']

    preprocessor_b = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numerical_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ])

    X_train_b, X_test_b, y_train_b, y_test_b = train_test_split(
        X_b, y_b, test_size=0.2, random_state=42, stratify=y_b
    )

    clf_default = Pipeline(steps=[
        ('preprocessor', preprocessor_b),
        ('model', RandomForestClassifier(random_state=42, n_estimators=150, max_depth=10, min_samples_split=5))
    ])
    clf_default.fit(X_train_b, y_train_b)

    y_pred_b = clf_default.predict(X_test_b)
    y_proba_b = clf_default.predict_proba(X_test_b)[:, 1]

    acc_b = accuracy_score(y_test_b, y_pred_b)
    prec_b = precision_score(y_test_b, y_pred_b, zero_division=0)
    rec_b = recall_score(y_test_b, y_pred_b, zero_division=0)
    f1_b = f1_score(y_test_b, y_pred_b, zero_division=0)
    roc_b = roc_auc_score(y_test_b, y_proba_b)

    cv_b = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    cv_scores_b = cross_val_score(clf_default, X_b, y_b, cv=cv_b, scoring='roc_auc')
    cm_b = confusion_matrix(y_test_b, y_pred_b)
    tn_b, fp_b, fn_b, tp_b = cm_b.ravel()

    print(f"      Accuracy={acc_b:.4f}  Precision={prec_b:.4f}  Recall={rec_b:.4f}  F1={f1_b:.4f}  ROC-AUC={roc_b:.4f}")
    print(f"      CV ROC-AUC: {cv_scores_b.mean():.4f} (+/- {cv_scores_b.std():.4f})")
    print(f"      Confusion: TN={tn_b} FP={fp_b} FN={fn_b} TP={tp_b}")
    print(f"      {classification_report(y_test_b, y_pred_b, target_names=['No Default','Default'], zero_division=0)}")

    joblib.dump(clf_default, 'default_risk_model.pkl')
    print(f"      Saved: default_risk_model.pkl")

    # ---- MODEL C: Credit Score Prediction (Regression) ----
    print(f"\n  --- MODEL C: Credit Score Prediction (Regression) ---")

    X_c = df[key_features]
    y_c = df['CREDIT_SCORE']

    preprocessor_c = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numerical_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ])

    X_train_c, X_test_c, y_train_c, y_test_c = train_test_split(
        X_c, y_c, test_size=0.2, random_state=42
    )

    reg_credit = Pipeline(steps=[
        ('preprocessor', preprocessor_c),
        ('model', RandomForestRegressor(random_state=42, n_estimators=150, max_depth=12))
    ])
    reg_credit.fit(X_train_c, y_train_c)

    y_pred_c = reg_credit.predict(X_test_c)

    mae_c = mean_absolute_error(y_test_c, y_pred_c)
    rmse_c = np.sqrt(mean_squared_error(y_test_c, y_pred_c))
    r2_c = r2_score(y_test_c, y_pred_c)

    print(f"      MAE:  {mae_c:.2f}")
    print(f"      RMSE: {rmse_c:.2f}")
    print(f"      R2:   {r2_c:.4f}")

    # Feature importance
    print(f"\n      Top Features:")
    feat_names_c = numerical_features + list(reg_credit.named_steps['preprocessor'].named_transformers_['cat'].get_feature_names_out(categorical_features))
    importances_c = reg_credit.named_steps['model'].feature_importances_
    for feat, imp in sorted(zip(feat_names_c, importances_c), key=lambda x: x[1], reverse=True)[:8]:
        bar = '#' * int(imp * 50)
        print(f"        {feat:<35} {imp:.4f}  {bar}")

    joblib.dump(reg_credit, 'credit_score_regressor.pkl')
    print(f"\n      Saved: credit_score_regressor.pkl")


def main():
    print("=" * 65)
    print("  CrediWise AI - Multi-Model Training Pipeline")
    print("  Datasets: loan_prediction_dataset.csv + credit_score.csv")
    print("=" * 65)

    train_loan_model()
    train_credit_models()

    print("\n" + "=" * 65)
    print("  ALL MODELS TRAINED SUCCESSFULLY!")
    print("  Files created:")
    print("    1. credit_scoring_model.pkl    (Loan Approval)")
    print("    2. default_risk_model.pkl      (Default Prediction)")
    print("    3. credit_score_regressor.pkl  (Credit Score Regression)")
    print("=" * 65 + "\n")


if __name__ == "__main__":
    main()