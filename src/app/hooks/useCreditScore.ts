import { useState } from 'react';
import { predictCreditScore, predictDefaultRisk, CreditScoreInput } from '../services/api';

export interface CreditScoreFormData {
  annualIncome: number;
  totalSavings: number;
  totalDebt: number;
  annualExpenditure: number;
  gamblingActivity: string;
  hasCreditCard: string;
  hasMortgage: string;
  hasSavingsAccount: string;
  hasDependents: string;
  hasExistingDebt: string;
}

export interface CreditScoreResult {
  predictedScore: number;
  riskCategory: string;
  defaultRisk: number;
  rating: string;
}

const getRating = (score: number): string => {
  if (score >= 750) return 'Excellent';
  if (score >= 700) return 'Good';
  if (score >= 650) return 'Fair';
  if (score >= 600) return 'Below Average';
  return 'Poor';
};

const getRiskCategory = (defaultRisk: number): string => {
  if (defaultRisk <= 30) return 'Low Risk';
  if (defaultRisk <= 60) return 'Moderate Risk';
  return 'High Risk';
};

const toApiInput = (data: CreditScoreFormData): CreditScoreInput => {
  const income = data.annualIncome || 1;
  const savings = data.totalSavings || 1;
  return {
    INCOME: data.annualIncome,
    SAVINGS: data.totalSavings,
    DEBT: data.totalDebt,
    T_EXPENDITURE_12: data.annualExpenditure,
    CAT_GAMBLING: data.gamblingActivity === 'Yes' ? 'High' : data.gamblingActivity === 'Sometimes' ? 'Low' : 'No',
    CAT_CREDIT_CARD: data.hasCreditCard === 'Yes' ? 1 : 0,
    CAT_MORTGAGE: data.hasMortgage === 'Yes' ? 1 : 0,
    CAT_SAVINGS_ACCOUNT: data.hasSavingsAccount === 'Yes' ? 1 : 0,
    CAT_DEPENDENTS: data.hasDependents === 'Yes' ? 1 : 0,
    CAT_DEBT: data.hasExistingDebt === 'Yes' ? 1 : 0,
    R_EXPENDITURE_INCOME: data.annualExpenditure / income,
    R_SAVINGS_INCOME: data.totalSavings / income,
    R_DEBT_INCOME: data.totalDebt / income,
    R_DEBT_SAVINGS: data.totalDebt / savings,
  };
};

export const useCreditScore = () => {
  const [result, setResult] = useState<CreditScoreResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predict = async (data: CreditScoreFormData) => {
    try {
      setLoading(true);
      setError(null);
      const input = toApiInput(data);

      const [scoreRes, riskRes] = await Promise.all([
        predictCreditScore(input),
        predictDefaultRisk(input),
      ]);

      const riskPct = typeof riskRes.risk_assessment === 'number'
        ? riskRes.risk_assessment * (riskRes.risk_assessment <= 1 ? 100 : 1)
        : 50;

      const prediction: CreditScoreResult = {
        predictedScore: Math.round(scoreRes.predicted_credit_score),
        rating: scoreRes.rating || getRating(scoreRes.predicted_credit_score),
        defaultRisk: parseFloat(riskPct.toFixed(1)),
        riskCategory: riskRes.risk_level || getRiskCategory(riskPct),
      };

      setResult(prediction);
      return prediction;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed. Is the backend running?');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setResult(null); setError(null); };
  return { result, loading, error, predict, reset };
};
