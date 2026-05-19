import { Outlet, Link, useLocation } from "react-router";
import { Activity, Menu, X, User, Search, Bell, Moon, LayoutDashboard, PieChart, FileText, Settings, Brain, CheckCircle, TrendingUp, Home } from "lucide-react";
import { useState, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from "motion/react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SIDEBAR_LINKS = [
  { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: "Credit Analytics", path: "/dashboard", icon: <PieChart className="w-5 h-5" /> },
  { name: "Loan Eligibility", path: "/predict", icon: <CheckCircle className="w-5 h-5" /> },
  { name: "Reports", path: "/result", icon: <FileText className="w-5 h-5" /> },
  { name: "AI Insights", path: "/dashboard", icon: <Brain className="w-5 h-5" /> },
  { name: "Settings", path: "/dashboard", icon: <Settings className="w-5 h-5" /> },
];

const MOBILE_NAV = [
  { name: "Home", path: "/", icon: <Home className="w-5 h-5" /> },
  { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: "Predict", path: "/predict", icon: <TrendingUp className="w-5 h-5" /> },
  { name: "Profile", path: "/dashboard", icon: <User className="w-5 h-5" /> },
];

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.body.style.backgroundColor = "#070B14";
    document.body.style.color = "#ffffff";
    document.body.style.fontFamily = "'Inter', sans-serif";
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsMobileMenuOpen(false); }, [location.pathname]);

  const isAuthPage = location.pathname === "/login";
  const isLandingPage = location.pathname === "/";
  const showSidebar = !isAuthPage && !isLandingPage;

  if (isAuthPage) {
    return (
      <div className="min-h-screen font-sans bg-[#070B14] text-slate-200 selection:bg-[#00D1FF]/30">
        <Outlet />
      </div>
    );
  }

  if (isLandingPage) {
    return (
      <div className="min-h-screen font-sans bg-[#070B14] text-slate-200 selection:bg-[#00D1FF]/30 flex flex-col relative">
        <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#070B14]/80 backdrop-blur-xl">
          <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#00D1FF] to-[#7C3AED] flex items-center justify-center p-[1px] shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                <div className="w-full h-full bg-[#070B14] rounded-[11px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                  <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-[#00D1FF] group-hover:text-white transition-colors" />
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 tracking-tight">
                CrediWise AI
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link to="/dashboard" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Dashboard</Link>
              <Link to="/predict" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Analyze Risk</Link>
              <div className="h-4 w-px bg-white/10" />
              <Link to="/login" className="flex items-center gap-2 text-sm font-medium hover:text-[#00D1FF] transition-colors">
                <User className="w-4 h-4" /> Sign In
              </Link>
              <Link to="/predict" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] text-white text-sm font-semibold hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] transition-all transform hover:scale-105">
                Get Started
              </Link>
            </nav>

            <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Landing Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-white/5 bg-[#0B1020]/95 backdrop-blur-xl overflow-hidden">
                <div className="px-4 py-4 space-y-2">
                  <Link to="/dashboard" className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-white/5">Dashboard</Link>
                  <Link to="/predict" className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-white/5">Analyze Risk</Link>
                  <Link to="/predict" className="block px-4 py-3 rounded-xl text-sm font-bold text-center bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] text-white mt-2">Get Started</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
        <main className="flex-1 flex flex-col relative z-10 pb-20 md:pb-0">
          <Outlet />
        </main>

        {/* Mobile Bottom Nav — Landing */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B1020]/95 backdrop-blur-xl border-t border-white/10 safe-area-bottom">
          <div className="flex items-center justify-around py-2">
            {MOBILE_NAV.map((item, i) => {
              const isActive = location.pathname === item.path;
              return (
                <Link key={i} to={item.path} className="flex flex-col items-center gap-1 py-1 px-3 min-w-[60px]">
                  <div className={cn("transition-colors", isActive ? "text-[#00D1FF]" : "text-slate-500")}>{item.icon}</div>
                  <span className={cn("text-[10px] font-semibold", isActive ? "text-[#00D1FF]" : "text-slate-500")}>{item.name}</span>
                  {isActive && <div className="w-1 h-1 rounded-full bg-[#00D1FF] shadow-[0_0_6px_#00D1FF]" />}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Layout
  return (
    <div className="min-h-screen font-sans bg-[#070B14] text-slate-200 selection:bg-[#00D1FF]/30 flex">
      {/* Sidebar — Desktop */}
      <aside className="w-64 fixed h-full border-r border-white/5 bg-[#0B1020]/95 backdrop-blur-xl hidden lg:flex flex-col z-40">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D1FF] to-[#7C3AED] flex items-center justify-center p-[1px] shadow-[0_0_15px_rgba(124,58,237,0.4)]">
              <div className="w-full h-full bg-[#0B1020] rounded-[7px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                <Activity className="w-5 h-5 text-[#00D1FF] group-hover:text-white transition-colors" />
              </div>
            </div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">CrediWise AI</span>
          </Link>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {SIDEBAR_LINKS.map((link, idx) => (
            <Link key={idx} to={link.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                location.pathname === link.path
                  ? "bg-gradient-to-r from-[#7C3AED]/20 to-transparent text-[#00D1FF] border border-[#7C3AED]/30 shadow-[inset_4px_0_0_0_#00D1FF]"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}>
              <div className={cn("transition-colors", location.pathname === link.path ? "text-[#00D1FF]" : "text-slate-500 group-hover:text-[#7C3AED]")}>
                {link.icon}
              </div>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="bg-gradient-to-br from-[#121A2F] to-[#0B1020] border border-white/5 rounded-2xl p-4 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#7C3AED] blur-[40px] opacity-20" />
            <Brain className="w-8 h-8 mx-auto text-[#FF4FD8] mb-2" />
            <h4 className="text-sm font-semibold text-white mb-1">Upgrade to Pro</h4>
            <p className="text-xs text-slate-400 mb-3">Get advanced AI analytics</p>
            <button className="w-full py-2 bg-gradient-to-r from-[#7C3AED] to-[#FF4FD8] rounded-lg text-white text-xs font-bold shadow-[0_0_15px_rgba(124,58,237,0.4)] hover:shadow-[0_0_20px_rgba(255,79,216,0.6)] transition-all">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col relative min-h-screen">
        {/* Top Header */}
        <header className="h-16 sticky top-0 z-30 border-b border-white/5 bg-[#0B1020]/80 backdrop-blur-xl px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu className="w-5 h-5" />
            </button>
            {/* Mobile logo */}
            <Link to="/" className="lg:hidden flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00D1FF] to-[#7C3AED] flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-bold text-white">CrediWise</span>
            </Link>
            <div className="hidden md:flex items-center bg-[#111827] border border-white/5 rounded-full px-4 py-2 w-80 lg:w-96 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]">
              <Search className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
              <input type="text" placeholder="Search clients, loans..." className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-slate-500" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 sm:p-2.5 rounded-full bg-[#111827] border border-white/5 text-slate-400 hover:text-[#00D1FF] hover:border-[#00D1FF]/30 transition-all">
              <Moon className="w-4 h-4" />
            </button>
            <button className="p-2 sm:p-2.5 rounded-full bg-[#111827] border border-white/5 text-slate-400 hover:text-[#7C3AED] hover:border-[#7C3AED]/30 transition-all relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF4FD8] rounded-full shadow-[0_0_8px_#FF4FD8]" />
            </button>
            <div className="hidden sm:block h-8 w-px bg-white/10 mx-1" />
            <div className="hidden sm:flex items-center gap-3 cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] p-[2px]">
                <div className="w-full h-full rounded-full bg-[#0B1020] flex items-center justify-center"><User className="w-5 h-5 text-slate-300" /></div>
              </div>
              <div>
                <p className="text-sm font-medium text-white leading-tight">Admin User</p>
                <p className="text-[11px] text-slate-500">Risk Manager</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 relative z-10 pb-24 md:pb-8">
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute top-0 left-[20%] w-[40%] h-[40%] rounded-full bg-[#7C3AED]/8 blur-[150px]" />
            <div className="absolute bottom-0 right-[10%] w-[30%] h-[30%] rounded-full bg-[#00D1FF]/8 blur-[150px]" />
          </div>
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-[280px] z-50 bg-[#0B1020] border-r border-white/5 flex flex-col shadow-2xl">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D1FF] to-[#7C3AED] flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">CrediWise AI</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {SIDEBAR_LINKS.map((link, idx) => (
                  <Link key={idx} to={link.path} onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                      location.pathname === link.path
                        ? "bg-[#7C3AED]/15 text-[#00D1FF] border border-[#7C3AED]/20"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    )}>
                    {link.icon}
                    {link.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B1020]/95 backdrop-blur-xl border-t border-white/10">
        <div className="flex items-center justify-around py-2 px-1">
          {MOBILE_NAV.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={i} to={item.path} className="flex flex-col items-center gap-0.5 py-1.5 px-2 min-w-[56px] rounded-xl transition-all active:scale-95">
                <div className={cn("p-1.5 rounded-lg transition-all", isActive ? "text-[#00D1FF] bg-[#00D1FF]/10" : "text-slate-500")}>{item.icon}</div>
                <span className={cn("text-[10px] font-semibold", isActive ? "text-[#00D1FF]" : "text-slate-500")}>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
