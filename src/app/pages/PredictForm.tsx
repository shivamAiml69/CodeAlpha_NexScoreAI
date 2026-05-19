import { useState } from "react";
import { useNavigate } from "react-router";
import { ShieldCheck, Activity, DollarSign, Briefcase, CreditCard, Sparkles, Brain, AlertCircle, TrendingUp, Wallet } from "lucide-react";
import { motion } from "motion/react";

const API_URL = "http://localhost:5000";

type TabType = "loan" | "credit";

export function PredictForm() {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("loan");

  // Loan form state
  const [loanForm, setLoanForm] = useState({
    Age: "", Income: "", Credit_Score: "", Loan_Amount: "", Loan_Term: "", Employment_Status: "",
  });

  // Credit score form state
  const [creditForm, setCreditForm] = useState({
    INCOME: "", SAVINGS: "", DEBT: "", T_EXPENDITURE_12: "", CAT_GAMBLING: "No",
    CAT_DEBT: "0", CAT_CREDIT_CARD: "0", CAT_MORTGAGE: "0", CAT_SAVINGS_ACCOUNT: "0", CAT_DEPENDENTS: "0",
  });

  const updateLoanField = (field: string, value: string) => {
    setLoanForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const updateCreditField = (field: string, value: string) => {
    setCreditForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleLoanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setError(null);
    try {
      const payload = {
        Age: parseInt(loanForm.Age), Income: parseFloat(loanForm.Income),
        Credit_Score: parseInt(loanForm.Credit_Score), Loan_Amount: parseFloat(loanForm.Loan_Amount),
        Loan_Term: parseInt(loanForm.Loan_Term), Employment_Status: loanForm.Employment_Status,
      };
      const res = await fetch(`${API_URL}/api/predict`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      if (!res.ok) { const errData = await res.json(); throw new Error(errData.error || "Prediction failed"); }
      const result = await res.json();
      navigate("/result", { state: { prediction: result, type: "loan" } });
    } catch (err: any) {
      setError(err.message || "Failed to connect to the AI server.");
      setIsAnalyzing(false);
    }
  };

  const handleCreditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setError(null);
    try {
      const income = parseFloat(creditForm.INCOME);
      const savings = parseFloat(creditForm.SAVINGS);
      const debt = parseFloat(creditForm.DEBT);
      const expenditure = parseFloat(creditForm.T_EXPENDITURE_12);

      const payload = {
        INCOME: income, SAVINGS: savings, DEBT: debt,
        T_EXPENDITURE_12: expenditure, T_EXPENDITURE_6: expenditure / 2,
        R_SAVINGS_INCOME: income > 0 ? savings / income : 0,
        R_DEBT_INCOME: income > 0 ? debt / income : 0,
        R_DEBT_SAVINGS: savings > 0 ? debt / savings : 0,
        R_EXPENDITURE: 0.5, R_EXPENDITURE_INCOME: income > 0 ? expenditure / income : 0,
        R_EXPENDITURE_SAVINGS: savings > 0 ? expenditure / savings : 0,
        R_EXPENDITURE_DEBT: debt > 0 ? expenditure / debt : 0,
        T_HOUSING_12: expenditure * 0.3, R_HOUSING_INCOME: income > 0 ? (expenditure * 0.3) / income : 0,
        T_GROCERIES_12: expenditure * 0.15, R_GROCERIES_INCOME: income > 0 ? (expenditure * 0.15) / income : 0,
        T_GAMBLING_12: 0, R_GAMBLING_INCOME: 0,
        T_HEALTH_12: expenditure * 0.05, R_HEALTH_INCOME: income > 0 ? (expenditure * 0.05) / income : 0,
        T_EDUCATION_12: expenditure * 0.1, R_EDUCATION_INCOME: income > 0 ? (expenditure * 0.1) / income : 0,
        T_UTILITIES_12: expenditure * 0.08, R_UTILITIES_INCOME: income > 0 ? (expenditure * 0.08) / income : 0,
        CAT_GAMBLING: creditForm.CAT_GAMBLING,
        CAT_DEBT: parseInt(creditForm.CAT_DEBT), CAT_CREDIT_CARD: parseInt(creditForm.CAT_CREDIT_CARD),
        CAT_MORTGAGE: parseInt(creditForm.CAT_MORTGAGE), CAT_SAVINGS_ACCOUNT: parseInt(creditForm.CAT_SAVINGS_ACCOUNT),
        CAT_DEPENDENTS: parseInt(creditForm.CAT_DEPENDENTS),
      };

      // Call both endpoints
      const [scoreRes, defaultRes] = await Promise.all([
        fetch(`${API_URL}/api/predict-score`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
        fetch(`${API_URL}/api/predict-default`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
      ]);

      if (!scoreRes.ok || !defaultRes.ok) throw new Error("Credit prediction failed");
      const scoreResult = await scoreRes.json();
      const defaultResult = await defaultRes.json();

      navigate("/result", {
        state: {
          prediction: { ...scoreResult, ...defaultResult, input_credit: creditForm },
          type: "credit",
        },
      });
    } catch (err: any) {
      setError(err.message || "Failed to connect to the AI server.");
      setIsAnalyzing(false);
    }
  };

  const inputClass = "w-full bg-[#0B1020] border border-white/10 rounded-xl py-3.5 px-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#00D1FF] focus:shadow-[0_0_15px_rgba(0,209,255,0.3)] transition-all";
  const selectClass = "w-full bg-[#0B1020] border border-white/10 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-[#00D1FF] focus:shadow-[0_0_15px_rgba(0,209,255,0.3)] appearance-none transition-all cursor-pointer";
  const purpleInput = inputClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237");
  const pinkInput = inputClass.replace("#00D1FF", "#FF4FD8").replace("0,209,255", "255,79,216");
  const pinkSelect = selectClass.replace("#00D1FF", "#FF4FD8").replace("0,209,255", "255,79,216");

  return (
    <div className="w-full max-w-4xl mx-auto pb-20 relative z-10">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full bg-[#00D1FF]/10 blur-[150px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#7C3AED]/10 blur-[150px]" />
      </div>

      <div className="text-center mb-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00D1FF]/10 border border-[#00D1FF]/30 text-[#00D1FF] text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(0,209,255,0.2)]">
          <Sparkles className="w-4 h-4 text-[#FF4FD8]" />
          AI Prediction Engine — Multi-Model Pipeline
        </motion.div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-4 tracking-tight">
          Credit Risk Analysis
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto font-medium text-lg">
          Choose an analysis type below. Our trained ML models will predict results in real-time.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex justify-center mb-8 relative z-10">
        <div className="inline-flex bg-[#0B1020] border border-white/10 rounded-2xl p-1.5">
          <button onClick={() => setActiveTab("loan")}
            className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === "loan" ? "bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] text-white shadow-lg" : "text-slate-400 hover:text-white"}`}>
            <Briefcase className="w-4 h-4" /> Loan Approval
          </button>
          <button onClick={() => setActiveTab("credit")}
            className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === "credit" ? "bg-gradient-to-r from-[#FF4FD8] to-[#7C3AED] text-white shadow-lg" : "text-slate-400 hover:text-white"}`}>
            <TrendingUp className="w-4 h-4" /> Credit Score
          </button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 p-[1px] rounded-[24px] bg-gradient-to-br from-white/10 to-transparent shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
        <div className="bg-[#111827]/90 backdrop-blur-xl p-8 md:p-10 rounded-[23px] relative overflow-hidden">

          {/* ===== LOAN APPROVAL FORM ===== */}
          {activeTab === "loan" && (
            <form onSubmit={handleLoanSubmit} className="space-y-10 relative z-10">
              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2 rounded-lg bg-[#00D1FF]/10 border border-[#00D1FF]/20 text-[#00D1FF]"><Briefcase className="w-5 h-5" /></div>
                  Personal & Employment
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Applicant Age</label>
                    <input required type="number" min="18" max="100" placeholder="e.g. 34" value={loanForm.Age} onChange={(e) => updateLoanField("Age", e.target.value)} className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Employment Status</label>
                    <select required value={loanForm.Employment_Status} onChange={(e) => updateLoanField("Employment_Status", e.target.value)} className={selectClass}>
                      <option value="" disabled>Select status...</option>
                      <option value="Employed">Employed</option>
                      <option value="Self-Employed">Self-Employed</option>
                      <option value="Unemployed">Unemployed</option>
                    </select>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2 rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED]"><DollarSign className="w-5 h-5" /></div>
                  Financial Metrics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Annual Income ($)</label>
                    <input required type="number" placeholder="e.g. 75000" value={loanForm.Income} onChange={(e) => updateLoanField("Income", e.target.value)} className={purpleInput} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Requested Loan Amount ($)</label>
                    <input required type="number" placeholder="e.g. 25000" value={loanForm.Loan_Amount} onChange={(e) => updateLoanField("Loan_Amount", e.target.value)} className={purpleInput} />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2 rounded-lg bg-[#FF4FD8]/10 border border-[#FF4FD8]/20 text-[#FF4FD8]"><CreditCard className="w-5 h-5" /></div>
                  Credit & Loan Profile
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Credit Score (300–850)</label>
                    <input required type="number" min="300" max="850" placeholder="e.g. 720" value={loanForm.Credit_Score} onChange={(e) => updateLoanField("Credit_Score", e.target.value)} className={pinkInput} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Loan Term (Months)</label>
                    <select required value={loanForm.Loan_Term} onChange={(e) => updateLoanField("Loan_Term", e.target.value)} className={pinkSelect}>
                      <option value="" disabled>Select term...</option>
                      <option value="12">12 Months</option>
                      <option value="24">24 Months</option>
                      <option value="36">36 Months</option>
                      <option value="48">48 Months</option>
                      <option value="60">60 Months</option>
                    </select>
                  </div>
                </div>
              </div>

              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-red-400 mt-0.5 shrink-0" />
                  <div><p className="text-sm text-red-300 font-bold mb-1">Prediction Error</p><p className="text-sm text-red-400/80">{error}</p></div>
                </motion.div>
              )}

              <div className="bg-[#121A2F]/50 border border-[#00D1FF]/30 rounded-xl p-5 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-[#00D1FF] mt-0.5 shrink-0" />
                <p className="text-sm text-slate-300 leading-relaxed">
                  Predictions are generated by a trained Random Forest model on 2,000 historical loan records. This is a soft check and does not impact any official credit score.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 pt-4">
                <button type="submit" disabled={isAnalyzing}
                  className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] text-white text-base font-bold shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(0,209,255,0.6)] transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:scale-100 flex items-center justify-center">
                  {isAnalyzing ? (<><Activity className="w-5 h-5 mr-2 animate-pulse" /> Processing...</>) : "Analyze Loan Approval"}
                </button>
                <button type="reset" disabled={isAnalyzing}
                  onClick={() => setLoanForm({ Age: "", Income: "", Credit_Score: "", Loan_Amount: "", Loan_Term: "", Employment_Status: "" })}
                  className="flex-1 py-4 rounded-xl bg-[#0B1020] border border-white/10 hover:border-[#FF4FD8]/50 text-white text-base font-bold hover:shadow-[0_0_20px_rgba(255,79,216,0.2)] transition-all disabled:opacity-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 mr-2 text-[#FF4FD8]" /> Clear & Reset
                </button>
              </div>
            </form>
          )}

          {/* ===== CREDIT SCORE FORM ===== */}
          {activeTab === "credit" && (
            <form onSubmit={handleCreditSubmit} className="space-y-10 relative z-10">
              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2 rounded-lg bg-[#FF4FD8]/10 border border-[#FF4FD8]/20 text-[#FF4FD8]"><DollarSign className="w-5 h-5" /></div>
                  Financial Profile
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Annual Income ($)</label>
                    <input required type="number" placeholder="e.g. 85000" value={creditForm.INCOME} onChange={(e) => updateCreditField("INCOME", e.target.value)} className={pinkInput} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Total Savings ($)</label>
                    <input required type="number" placeholder="e.g. 50000" value={creditForm.SAVINGS} onChange={(e) => updateCreditField("SAVINGS", e.target.value)} className={pinkInput} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Total Debt ($)</label>
                    <input required type="number" placeholder="e.g. 120000" value={creditForm.DEBT} onChange={(e) => updateCreditField("DEBT", e.target.value)} className={pinkInput} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Annual Expenditure ($)</label>
                    <input required type="number" placeholder="e.g. 60000" value={creditForm.T_EXPENDITURE_12} onChange={(e) => updateCreditField("T_EXPENDITURE_12", e.target.value)} className={pinkInput} />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2 rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED]"><Wallet className="w-5 h-5" /></div>
                  Financial Categories
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Gambling Activity</label>
                    <select value={creditForm.CAT_GAMBLING} onChange={(e) => updateCreditField("CAT_GAMBLING", e.target.value)} className={selectClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237")}>
                      <option value="No">No Gambling</option>
                      <option value="Low">Low</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Has Credit Card</label>
                    <select value={creditForm.CAT_CREDIT_CARD} onChange={(e) => updateCreditField("CAT_CREDIT_CARD", e.target.value)} className={selectClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237")}>
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Has Mortgage</label>
                    <select value={creditForm.CAT_MORTGAGE} onChange={(e) => updateCreditField("CAT_MORTGAGE", e.target.value)} className={selectClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237")}>
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Has Savings Account</label>
                    <select value={creditForm.CAT_SAVINGS_ACCOUNT} onChange={(e) => updateCreditField("CAT_SAVINGS_ACCOUNT", e.target.value)} className={selectClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237")}>
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Has Dependents</label>
                    <select value={creditForm.CAT_DEPENDENTS} onChange={(e) => updateCreditField("CAT_DEPENDENTS", e.target.value)} className={selectClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237")}>
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Has Existing Debt</label>
                    <select value={creditForm.CAT_DEBT} onChange={(e) => updateCreditField("CAT_DEBT", e.target.value)} className={selectClass.replace("#00D1FF", "#7C3AED").replace("0,209,255", "124,58,237")}>
                      <option value="0">No</option>
                      <option value="1">Yes</option>
                    </select>
                  </div>
                </div>
              </div>

              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-red-400 mt-0.5 shrink-0" />
                  <div><p className="text-sm text-red-300 font-bold mb-1">Prediction Error</p><p className="text-sm text-red-400/80">{error}</p></div>
                </motion.div>
              )}

              <div className="bg-[#121A2F]/50 border border-[#FF4FD8]/30 rounded-xl p-5 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-[#FF4FD8] mt-0.5 shrink-0" />
                <p className="text-sm text-slate-300 leading-relaxed">
                  This uses the credit_score.csv dataset (1,000 profiles) to predict your credit score and default risk using Random Forest models.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 pt-4">
                <button type="submit" disabled={isAnalyzing}
                  className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#FF4FD8] to-[#7C3AED] text-white text-base font-bold shadow-[0_0_20px_rgba(255,79,216,0.4)] hover:shadow-[0_0_30px_rgba(255,79,216,0.6)] transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:scale-100 flex items-center justify-center">
                  {isAnalyzing ? (<><Activity className="w-5 h-5 mr-2 animate-pulse" /> Processing...</>) : "Predict Credit Score"}
                </button>
                <button type="reset" disabled={isAnalyzing}
                  onClick={() => setCreditForm({ INCOME: "", SAVINGS: "", DEBT: "", T_EXPENDITURE_12: "", CAT_GAMBLING: "No", CAT_DEBT: "0", CAT_CREDIT_CARD: "0", CAT_MORTGAGE: "0", CAT_SAVINGS_ACCOUNT: "0", CAT_DEPENDENTS: "0" })}
                  className="flex-1 py-4 rounded-xl bg-[#0B1020] border border-white/10 hover:border-[#FF4FD8]/50 text-white text-base font-bold hover:shadow-[0_0_20px_rgba(255,79,216,0.2)] transition-all disabled:opacity-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 mr-2 text-[#FF4FD8]" /> Clear & Reset
                </button>
              </div>
            </form>
          )}

          {isAnalyzing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#070B14]/80 backdrop-blur-md z-50 flex flex-col items-center justify-center rounded-[23px]">
              <div className="relative w-32 h-32 mb-8">
                <div className="absolute inset-0 border-4 border-white/5 rounded-full" />
                <div className="absolute inset-0 border-4 border-[#00D1FF] rounded-full border-t-transparent animate-spin" />
                <div className="absolute inset-2 border-4 border-[#7C3AED] rounded-full border-b-transparent animate-[spin_2s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center"><Brain className="w-10 h-10 text-[#FF4FD8] animate-pulse" /></div>
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2">Neural Network Processing</h3>
              <p className="text-[#00D1FF] font-mono text-sm animate-pulse tracking-wider">Sending data to ML model...</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
