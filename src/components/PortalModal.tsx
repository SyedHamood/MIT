import React from 'react';
import { useApp } from '../context/AppContext';
import { PortalView } from './PortalView';

export const PortalModal: React.FC = () => {
  const { isPortalOpen, setIsPortalOpen, isStandalonePortal } = useApp();

  // If already running standalone as a full page in this tab, do not render modal
  if (isStandalonePortal || !isPortalOpen) return null;

  const handleClose = () => {
    setIsPortalOpen(false);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto p-3 sm:p-6 flex items-center justify-center bg-[#141518]/85 backdrop-blur-xs min-h-screen"
      onClick={handleClose}
    >
      <div 
        className="w-full max-w-5xl my-auto max-h-[90vh] overflow-y-auto overscroll-contain shadow-2xl border border-[#dedcd3] bg-[#f7f6f2]"
        onClick={e => e.stopPropagation()}
      >
        <PortalView isModal={true} onClose={handleClose} />
      </div>
    </div>
  );
};
