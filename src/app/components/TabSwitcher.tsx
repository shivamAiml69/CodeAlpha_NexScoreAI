import { motion } from 'motion/react';

interface TabSwitcherProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}

export const TabSwitcher = ({ tabs, activeTab, onChange }: TabSwitcherProps) => {
  return (
    <div className="inline-flex bg-white/5 rounded-full p-1 border border-white/10">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className="relative px-6 py-2 rounded-full text-sm font-medium transition-colors"
        >
          {activeTab === tab && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-gradient-to-r from-[#a855f7] to-[#ec4899] rounded-full"
              style={{ boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <span className={`relative z-10 ${activeTab === tab ? 'text-white' : 'text-white/50'}`}>
            {tab}
          </span>
        </button>
      ))}
    </div>
  );
};
