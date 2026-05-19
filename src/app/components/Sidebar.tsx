import { motion } from 'motion/react';
import { LayoutDashboard, FileText, Sparkles, Brain } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Sidebar = ({ activePage, setActivePage }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'loan', label: 'Loan Eligibility', icon: FileText },
    { id: 'risk-analysis', label: 'Credit Risk Analysis', icon: Brain },
  ];

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`${collapsed ? 'w-20' : 'w-64'} h-screen bg-[#0d0d11] border-r border-white/[0.06] flex flex-col transition-all duration-300`}
    >
      <div className="p-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#cbd5e1] to-[#f1f5f9] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-[#0d0d11]" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-[#cbd5e1] to-[#f1f5f9] bg-clip-text text-transparent">
                NexScore AI
              </h1>
              <p className="text-xs text-white/40">Credit Intelligence</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive
                  ? 'bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                  : 'text-white/50 hover:bg-white/5 hover:text-white/80'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : ''}`} />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.06]">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full p-4 text-white/40 hover:text-white/60 text-sm text-center"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>
    </motion.div>
  );
};
