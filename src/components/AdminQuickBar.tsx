import React from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, LogOut, LayoutDashboard } from 'lucide-react';

export const AdminQuickBar: React.FC = () => {
  const { currentUser, logout, openPortalInNewTab, setIsPortalOpen } = useApp();

  // ONLY show this bar if an ADMIN is logged in
  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  return (
    <aside aria-label="Administrator Session" className="bg-[#141518] text-[#f7f6f2] border-b border-[#2a2c31] text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Administrator Info */}
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 bg-[#c2593f]"></span>
          <span className="text-[#a3a199] uppercase font-semibold text-[11px]">Administrator:</span>
          <span className="font-semibold text-white truncate">{currentUser.name}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsPortalOpen(true)}
            className="inline-flex items-center gap-1 text-xs text-[#a3a199] hover:text-[#f7f6f2] font-semibold transition cursor-pointer"
            title="Open Admin Portal in an overlay"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">In-Page View</span>
          </button>

          <span className="text-[#40434b]">|</span>

          <button
            onClick={openPortalInNewTab}
            className="inline-flex items-center gap-1.5 text-xs text-[#c2593f] hover:text-white font-semibold transition cursor-pointer"
            title="Open Admin Management Portal in a new tab"
          >
            <span>Open Portal (New Tab)</span>
            <ExternalLink className="w-3 h-3" />
          </button>

          <span className="text-[#40434b]">|</span>

          <button
            onClick={logout}
            className="inline-flex items-center gap-1 text-[#a3a199] hover:text-[#c2593f] transition cursor-pointer text-xs font-medium"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

      </div>
    </aside>
  );
};
