import { useState } from 'react';
import { predictLoanEligibility, LoanApplicantData, LoanPredictionResult } from '../services/api';

export const useLoanPrediction = () => {
  const [result, setResult] = useState<LoanPredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predict = async (data: LoanApplicantData) => {
    try {
      setLoading(true);
      setError(null);
      const prediction = await predictLoanEligibility(data);
      setResult(prediction);
      return prediction;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setResult(null); setError(null); };
  return { result, loading, error, predict, reset };
};
