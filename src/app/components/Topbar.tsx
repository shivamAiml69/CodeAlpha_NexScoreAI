import { Bell, User } from 'lucide-react';

interface TopbarProps {
  title: string;
}

export const Topbar = ({ title }: TopbarProps) => {
  return (
    <div className="h-16 bg-[#060408] border-b border-white/[0.06] flex items-center justify-between px-8">
      <div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="text-xs text-[#94a3b8]">AI-Powered Credit Analysis</p>
      </div>

      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors relative">
          <Bell className="w-5 h-5 text-white/70" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#ef4444] rounded-full"></span>
        </button>
        <button className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#cbd5e1] to-[#f1f5f9] flex items-center justify-center">
          <User className="w-5 h-5 text-[#0d0d11]" />
        </button>
      </div>
    </div>
  );
};
