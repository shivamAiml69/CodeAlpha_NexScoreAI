import { CheckCircle2, AlertTriangle, Info, ArrowLeft, Lightbulb, XCircle, BarChart3, TrendingUp, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { Link, useLocation, Navigate } from "react-router";

export function Result() {
  const location = useLocation();
  const prediction = location.state?.prediction;
  const type = location.state?.type || "loan";

  if (!prediction) return <Navigate to="/predict" replace />;

  if (type === "credit") return <CreditResult prediction={prediction} />;
  return <LoanResult prediction={prediction} />;
}

function LoanResult({ prediction }: { prediction: any }) {
  const { approved, approval_probability, confidence, credit_score, risk_level, dti_ratio, recommendations, input_summary } = prediction;
  const maxScore = 850, radius = 80;
  const circumference = 2 * Math.PI * radius;
  const percentage = (credit_score / maxScore) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const scoreLabel = credit_score >= 750 ? "Excellent" : credit_score >= 650 ? "Good" : credit_score >= 550 ? "Fair" : "Poor";
  const riskColor = risk_level === "Low" ? "text-emerald-400" : risk_level === "Medium" ? "text-amber-400" : "text-red-400";
  const riskBarWidth = risk_level === "Low" ? "15%" : risk_level === "Medium" ? "50%" : "85%";
  const riskBarColor = risk_level === "Low" ? "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]" : risk_level === "Medium" ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]" : "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.8)]";

  return (
    <div className="w-full max-w-5xl mx-auto pb-20 relative z-10">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#00D1FF]/10 blur-[150px]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#7C3AED]/10 blur-[150px]" />
      </div>
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <Link to="/predict" className="p-3 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D1FF]/50 text-slate-400 hover:text-[#00D1FF] transition-all shadow-lg"><ArrowLeft className="w-5 h-5" /></Link>
          <div>
            <h1 className="text-3xl font-extrabold text-white mb-1 tracking-tight">Loan Prediction Result</h1>
            <p className="text-[#00D1FF] font-mono text-sm tracking-widest">LOAN APPROVAL MODEL</p>
          </div>
        </div>
        <div className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold shadow-lg ${approved ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
          {approved ? <><CheckCircle2 className="w-4 h-4" /> Approved</> : <><XCircle className="w-4 h-4" /> Rejected</>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1">
          <div className="p-8 rounded-[24px] bg-[#111827]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col items-center text-center relative overflow-hidden h-full">
            <div className="absolute inset-0 bg-gradient-to-b from-[#00D1FF]/5 to-transparent pointer-events-none" />
            <h3 className="text-lg font-bold text-slate-300 mb-8 z-10">Applicant Credit Score</h3>
            <div className="relative w-56 h-56 mb-8 flex items-center justify-center z-10">
              <div className="absolute inset-0 rounded-full bg-[#00D1FF]/5 blur-[20px]" />
              <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                <circle cx="112" cy="112" r={radius} stroke="#1e293b" strokeWidth="14" fill="none" strokeLinecap="round" />
                <motion.circle initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset }} transition={{ duration: 2, ease: "easeOut" }} cx="112" cy="112" r={radius} stroke="url(#gradientScore)" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={circumference} style={{ filter: "drop-shadow(0 0 15px rgba(0, 209, 255, 0.5))" }} />
                <defs><linearGradient id="gradientScore" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#00D1FF" /><stop offset="100%" stopColor="#7C3AED" /></linearGradient></defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }} className="text-6xl font-black text-white">{credit_score}</motion.span>
                <span className="text-xs font-bold text-[#00D1FF] mt-2 uppercase tracking-[0.2em]">{scoreLabel}</span>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-white/5 z-10">
              <div className="bg-[#0B1020] rounded-xl py-3 px-2 border border-white/5 flex flex-col items-center">
                <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-wider font-bold">Status</div>
                <div className={`flex items-center gap-1.5 font-extrabold text-sm ${approved ? "text-emerald-400" : "text-red-400"}`}>
                  {approved ? <><CheckCircle2 className="w-4 h-4" /> Approved</> : <><XCircle className="w-4 h-4" /> Rejected</>}
                </div>
              </div>
              <div className="bg-[#0B1020] rounded-xl py-3 px-2 border border-white/5 flex flex-col items-center">
                <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-wider font-bold">Confidence</div>
                <div className="text-[#FF4FD8] font-extrabold text-sm">{confidence}%</div>
              </div>
            </div>
            <div className="w-full mt-6 pt-6 border-t border-white/5 z-10 text-left space-y-2">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-3">Input Summary</div>
              {[["Age", input_summary.age], ["Income", `$${input_summary.income.toLocaleString()}`], ["Loan", `$${input_summary.loan_amount.toLocaleString()}`], ["Term", `${input_summary.loan_term} months`], ["Employment", input_summary.employment]].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm"><span className="text-slate-500">{k}</span><span className="text-white font-semibold">{v}</span></div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 flex flex-col gap-6">
          <div className="p-8 rounded-[24px] bg-[#111827]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/20"><BarChart3 className="w-5 h-5 text-[#7C3AED]" /></div>
              <h3 className="text-xl font-bold text-white">Financial Health Breakdown</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-[#0B1020] border border-white/5 relative overflow-hidden group hover:border-[#00D1FF]/30 transition-all">
                <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Approval Probability</div>
                <div className="text-3xl font-black text-[#00D1FF] mb-4">{approval_probability}%</div>
                <div className="h-2 w-full bg-[#121A2F] rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${approval_probability}%` }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-[#00D1FF] shadow-[0_0_10px_rgba(0,209,255,0.8)]" />
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B1020] border border-white/5 relative overflow-hidden group hover:border-[#7C3AED]/30 transition-all">
                <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Debt-to-Income</div>
                <div className="text-3xl font-black text-white mb-4">{dti_ratio}%</div>
                <div className="h-2 w-full bg-[#121A2F] rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(dti_ratio, 100)}%` }} transition={{ duration: 1, delay: 0.6 }} className={`h-full ${dti_ratio > 30 ? "bg-amber-400" : "bg-[#7C3AED]"}`} />
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B1020] border border-white/5 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Risk Level</div>
                <div className={`text-3xl font-black mb-4 ${riskColor}`}>{risk_level}</div>
                <div className="h-2 w-full bg-[#121A2F] rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: riskBarWidth }} transition={{ duration: 1, delay: 0.7 }} className={`h-full ${riskBarColor}`} />
                </div>
              </div>
            </div>
          </div>
          <div className="p-8 rounded-[24px] bg-gradient-to-br from-[#121A2F] to-[#0B1020] border border-[#00D1FF]/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex-1 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#7C3AED]/20 blur-[80px]" />
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#00D1FF] to-[#7C3AED]"><Lightbulb className="w-5 h-5 text-white" /></div>
              AI Recommendations
            </h3>
            <div className="space-y-4 relative z-10">
              {recommendations.map((rec: any, idx: number) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + idx * 0.2 }}
                  className={`flex gap-5 p-5 rounded-2xl bg-[#070B14]/50 border border-white/5 ${rec.type === "positive" ? "hover:border-emerald-500/30" : "hover:border-amber-500/30"}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${rec.type === "positive" ? "bg-emerald-500/10 border-emerald-500/20" : "bg-amber-500/10 border-amber-500/20"}`}>
                    {rec.type === "positive" ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  </div>
                  <div><h4 className="text-base font-bold text-white mb-1.5">{rec.title}</h4><p className="text-sm text-slate-400 leading-relaxed">{rec.description}</p></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <ResultFooter />
    </div>
  );
}

function CreditResult({ prediction }: { prediction: any }) {
  const { predicted_credit_score, rating, default_risk, default_probability, confidence, input_credit } = prediction;
  const score = predicted_credit_score || 550;
  const maxScore = 850, radius = 80;
  const circumference = 2 * Math.PI * radius;
  const percentage = (score / maxScore) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const scoreColor = score >= 700 ? "#10B981" : score >= 600 ? "#00D1FF" : score >= 500 ? "#F59E0B" : "#EF4444";

  return (
    <div className="w-full max-w-5xl mx-auto pb-20 relative z-10">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#FF4FD8]/10 blur-[150px]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#7C3AED]/10 blur-[150px]" />
      </div>
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <Link to="/predict" className="p-3 rounded-xl bg-[#111827] border border-white/10 hover:border-[#FF4FD8]/50 text-slate-400 hover:text-[#FF4FD8] transition-all shadow-lg"><ArrowLeft className="w-5 h-5" /></Link>
          <div>
            <h1 className="text-3xl font-extrabold text-white mb-1 tracking-tight">Credit Score Result</h1>
            <p className="text-[#FF4FD8] font-mono text-sm tracking-widest">CREDIT SCORE MODEL</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 relative z-10">
        {/* Score Gauge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="p-8 rounded-[24px] bg-[#111827]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col items-center text-center relative overflow-hidden h-full">
            <div className="absolute inset-0 bg-gradient-to-b from-[#FF4FD8]/5 to-transparent pointer-events-none" />
            <h3 className="text-lg font-bold text-slate-300 mb-8 z-10">Predicted Credit Score</h3>
            <div className="relative w-56 h-56 mb-8 flex items-center justify-center z-10">
              <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                <circle cx="112" cy="112" r={radius} stroke="#1e293b" strokeWidth="14" fill="none" strokeLinecap="round" />
                <motion.circle initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset }} transition={{ duration: 2, ease: "easeOut" }} cx="112" cy="112" r={radius} stroke={scoreColor} strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={circumference} style={{ filter: `drop-shadow(0 0 15px ${scoreColor}80)` }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }} className="text-6xl font-black text-white">{score}</motion.span>
                <span className="text-xs font-bold mt-2 uppercase tracking-[0.2em]" style={{ color: scoreColor }}>{rating}</span>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-white/5 z-10">
              <div className="bg-[#0B1020] rounded-xl py-3 px-2 border border-white/5 flex flex-col items-center">
                <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-wider font-bold">Default Risk</div>
                <div className={`font-extrabold text-sm ${default_risk ? "text-red-400" : "text-emerald-400"}`}>
                  {default_risk ? "High Risk" : "Low Risk"}
                </div>
              </div>
              <div className="bg-[#0B1020] rounded-xl py-3 px-2 border border-white/5 flex flex-col items-center">
                <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-wider font-bold">Confidence</div>
                <div className="text-[#FF4FD8] font-extrabold text-sm">{confidence}%</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Risk Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 flex flex-col gap-6">
          <div className="p-8 rounded-[24px] bg-[#111827]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#FF4FD8]/10 border border-[#FF4FD8]/20"><TrendingUp className="w-5 h-5 text-[#FF4FD8]" /></div>
              <h3 className="text-xl font-bold text-white">Credit Analysis Breakdown</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-[#0B1020] border border-white/5">
                <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Default Probability</div>
                <div className="text-3xl font-black text-white mb-4">{default_probability}%</div>
                <div className="h-2 w-full bg-[#121A2F] rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${default_probability}%` }} transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${default_probability > 50 ? "bg-red-400" : default_probability > 25 ? "bg-amber-400" : "bg-emerald-400"}`} />
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B1020] border border-white/5">
                <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Score Rating</div>
                <div className="text-3xl font-black mb-4" style={{ color: scoreColor }}>{rating}</div>
                <div className="h-2 w-full bg-[#121A2F] rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} transition={{ duration: 1, delay: 0.6 }} className="h-full bg-[#FF4FD8]" />
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B1020] border border-white/5">
                <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Score Range</div>
                <div className="text-3xl font-black text-white mb-4">{score}<span className="text-sm text-slate-500">/850</span></div>
                <div className="flex gap-1 mt-2">
                  {["Poor", "Fair", "Good", "Excellent"].map((label, i) => (
                    <div key={label} className="flex-1 text-center">
                      <div className={`h-2 rounded-full ${i === 0 && score < 500 ? "bg-red-400" : i === 1 && score >= 500 && score < 600 ? "bg-amber-400" : i === 2 && score >= 600 && score < 700 ? "bg-[#00D1FF]" : i === 3 && score >= 700 ? "bg-emerald-400" : "bg-[#121A2F]"}`} />
                      <div className="text-[9px] text-slate-500 mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Input Summary */}
          {input_credit && (
            <div className="p-8 rounded-[24px] bg-gradient-to-br from-[#121A2F] to-[#0B1020] border border-[#FF4FD8]/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FF4FD8]/20 blur-[80px]" />
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
                <div className="p-2 rounded-lg bg-gradient-to-br from-[#FF4FD8] to-[#7C3AED]"><Lightbulb className="w-5 h-5 text-white" /></div>
                AI Insights
              </h3>
              <div className="space-y-4 relative z-10">
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
                  className={`flex gap-5 p-5 rounded-2xl bg-[#070B14]/50 border border-white/5 ${!default_risk ? "hover:border-emerald-500/30" : "hover:border-red-500/30"}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${!default_risk ? "bg-emerald-500/10 border-emerald-500/20" : "bg-red-500/10 border-red-500/20"}`}>
                    {!default_risk ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <ShieldAlert className="w-5 h-5 text-red-400" />}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white mb-1.5">{!default_risk ? "Low Default Risk" : "Elevated Default Risk"}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {!default_risk
                        ? `Your financial profile indicates a ${default_probability}% default probability — well below the risk threshold. Your predicted score of ${score} reflects stable financial health.`
                        : `Your profile shows a ${default_probability}% default probability. Consider reducing debt or increasing savings to improve your credit outlook.`}
                    </p>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0 }}
                  className="flex gap-5 p-5 rounded-2xl bg-[#070B14]/50 border border-white/5 hover:border-[#00D1FF]/30">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border bg-[#00D1FF]/10 border-[#00D1FF]/20">
                    <Info className="w-5 h-5 text-[#00D1FF]" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white mb-1.5">Financial Summary</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Income: ${Number(input_credit.INCOME).toLocaleString()} · Savings: ${Number(input_credit.SAVINGS).toLocaleString()} · Debt: ${Number(input_credit.DEBT).toLocaleString()} · Gambling: {input_credit.CAT_GAMBLING}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
      <ResultFooter />
    </div>
  );
}

function ResultFooter() {
  return (
    <div className="flex flex-col sm:flex-row justify-end gap-4 relative z-10">
      <Link to="/predict" className="px-6 py-3 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D1FF]/50 text-white text-sm font-bold shadow-lg transition-all flex items-center justify-center">
        <Info className="w-4 h-4 mr-2 text-[#00D1FF]" /> Analyze Another
      </Link>
      <Link to="/dashboard" className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] text-white text-sm font-bold shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(0,209,255,0.6)] transition-all transform hover:scale-[1.02] flex items-center justify-center">
        <BarChart3 className="w-4 h-4 mr-2" /> View Dashboard
      </Link>
    </div>
  );
}
