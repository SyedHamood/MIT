import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Check, 
  Trash2, 
  Search, 
  UserPlus, 
  LogOut, 
  ArrowLeft, 
  ChevronDown,
  ChevronUp,
  X,
  Mail,
  Lock,
  Phone,
  AlertCircle,
  RefreshCw,
  Download,
  ExternalLink,
  ShieldCheck,
  Clock,
  Filter,
  KeyRound,
  RotateCw
} from 'lucide-react';

interface PortalViewProps {
  isModal?: boolean;
  onClose?: () => void;
}

export const PortalView: React.FC<PortalViewProps> = ({ isModal = false, onClose }) => {
  const { 
    currentUser, 
    users, 
    enquiries, 
    lastSyncTime,
    isCloudConnected,
    cloudDatabaseId,
    refreshDataFromStorage,
    openPortalInNewTab,
    login, 
    register, 
    pendingVerification,
    requestVerificationCode,
    verifyAndRegister,
    resendVerificationCode,
    cancelVerification,
    logout, 
    toggleEnquiryDone, 
    deleteEnquiry, 
    addEnquiryNote, 
    deleteUser, 
    toggleUserRole 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'enquiries' | 'users'>('enquiries');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'emergency' | 'priority' | 'standard'>('all');
  const [search, setSearch] = useState('');
  const [expandedEnquiryId, setExpandedEnquiryId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState<{ [id: string]: string }>({});
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Authentication states
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regOrg, setRegOrg] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [portalVerificationCode, setPortalVerificationCode] = useState('');
  const [portalResendCooldown, setPortalResendCooldown] = useState(0);

  const [isAddingUser, setIsAddingUser] = useState(false);

  // Timer countdown for resending verification code in portal
  useEffect(() => {
    if (portalResendCooldown <= 0) return;
    const timer = setInterval(() => {
      setPortalResendCooldown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [portalResendCooldown]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    refreshDataFromStorage();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 400);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = login(authEmail, authPassword);
    if (!res.success) {
      setAuthError(res.error || 'Invalid credentials. Please verify your email and password.');
    } else {
      setAuthEmail('');
      setAuthPassword('');
    }
  };

  const handlePortalInitiateRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!regName.trim() || !authEmail.trim() || !authPassword.trim()) {
      setAuthError('Please fill in your Name, Email, and Password.');
      return;
    }
    if (authPassword.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }

    const res = requestVerificationCode({
      name: regName.trim(),
      email: authEmail.trim(),
      password: authPassword,
      organization: regOrg.trim() || 'Client',
    });

    if (!res.success) {
      setAuthError(res.error || 'Failed to initiate verification.');
    } else {
      setPortalVerificationCode('');
      setPortalResendCooldown(45);
    }
  };

  const handlePortalVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!portalVerificationCode.trim() || portalVerificationCode.trim().length !== 6) {
      setAuthError('Please enter the 6-digit confirmation code.');
      return;
    }

    const res = verifyAndRegister(portalVerificationCode.trim());
    if (!res.success) {
      setAuthError(res.error || 'Invalid verification code.');
    } else {
      setRegName('');
      setAuthEmail('');
      setAuthPassword('');
      setRegOrg('');
      setPortalVerificationCode('');
    }
  };

  const handlePortalResendCode = () => {
    if (portalResendCooldown > 0) return;
    setAuthError(null);
    const res = resendVerificationCode();
    if (res.success) {
      setPortalResendCooldown(45);
    } else {
      setAuthError(res.error || 'Failed to resend code.');
    }
  };

  // Direct admin user creation within management portal
  const handleAdminCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!regName.trim() || !authEmail.trim() || !authPassword.trim()) {
      setAuthError('Please fill in Name, Email, and Password.');
      return;
    }
    const res = register({
      name: regName.trim(),
      email: authEmail.trim(),
      password: authPassword,
      organization: regOrg.trim() || 'Client',
      emailVerified: true
    });
    if (!res.success) {
      setAuthError(res.error || 'Failed to create user account.');
    } else {
      setRegName('');
      setAuthEmail('');
      setAuthPassword('');
      setRegOrg('');
      setIsAddingUser(false);
    }
  };

  const handleAddNote = (id: string) => {
    const text = noteInput[id];
    if (!text || !text.trim()) return;
    addEnquiryNote(id, text.trim());
    setNoteInput(prev => ({ ...prev, [id]: '' }));
  };

  // Export Inquiries as CSV
  const handleExportCSV = () => {
    if (enquiries.length === 0) return;
    
    const headers = ['Inquiry ID', 'Date', 'Status', 'Priority', 'Client Name', 'Company', 'Email', 'Phone', 'Service Division', 'Facility Scope', 'Message'];
    const rows = enquiries.map(e => [
      e.id,
      new Date(e.createdAt).toLocaleDateString('en-GB'),
      e.status,
      e.priority,
      `"${e.clientName.replace(/"/g, '""')}"`,
      `"${e.company.replace(/"/g, '""')}"`,
      e.email,
      e.phone,
      `"${e.serviceType.replace(/"/g, '""')}"`,
      `"${(e.projectScope || '').replace(/"/g, '""')}"`,
      `"${e.message.replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MIT_Inquiries_Export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered inquiries logic
  const filteredEnquiries = enquiries.filter(e => {
    const isDone = e.status === 'resolved';
    if (statusFilter === 'pending' && isDone) return false;
    if (statusFilter === 'done' && !isDone) return false;

    if (priorityFilter !== 'all' && e.priority !== priorityFilter) return false;

    if (!search.trim()) return true;
    const query = search.toLowerCase();
    return (
      e.clientName.toLowerCase().includes(query) ||
      e.company.toLowerCase().includes(query) ||
      e.serviceType.toLowerCase().includes(query) ||
      e.id.toLowerCase().includes(query) ||
      e.email.toLowerCase().includes(query) ||
      e.phone.toLowerCase().includes(query)
    );
  });

  const pendingCount = enquiries.filter(e => e.status !== 'resolved').length;
  const doneCount = enquiries.filter(e => e.status === 'resolved').length;
  const emergencyCount = enquiries.filter(e => e.priority === 'emergency' && e.status !== 'resolved').length;

  return (
    <div className={`bg-[#f7f6f2] text-[#141518] ${isModal ? 'h-full flex flex-col' : 'min-h-screen'}`}>
      
      {/* Top Header */}
      <header className="bg-[#141518] text-[#f7f6f2] border-b border-[#2a2c31] sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isModal ? (
              <a 
                href="/" 
                className="inline-flex items-center gap-1.5 text-xs text-[#a3a199] hover:text-[#f7f6f2] transition font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Return to Website</span>
              </a>
            ) : null}

            <div className="font-semibold text-xs sm:text-sm text-[#f7f6f2] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#c2593f]"></span>
              <span>Modern Integrated Trading L.L.C. • Management Portal</span>
              {currentUser && (
                <span className="text-[11px] font-semibold uppercase px-2 py-0.5 bg-[#2a2c31] text-[#c2593f]">
                  Role: {currentUser.role}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Google Cloud Firestore Live Status */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 bg-[#1e2025] border border-[#2e3138] text-[11px] text-[#a3a199]" title={`Cloud Firestore: ${cloudDatabaseId}`}>
              <span className={`w-2 h-2 rounded-full ${isCloudConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              <span className="font-medium text-[#c4c2ba]">Cloud Connected</span>
            </div>

            {/* Live Sync Control */}
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-[#a3a199] hover:text-[#f7f6f2] border border-[#2a2c31] hover:border-[#40434b] transition cursor-pointer"
              title="Force sync records from storage"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-[#c2593f]' : ''}`} />
              <span className="hidden sm:inline">Sync Records</span>
            </button>

            {/* Pop out to new tab if currently in modal */}
            {isModal && (
              <button
                onClick={openPortalInNewTab}
                className="hidden sm:inline-flex items-center gap-1 text-xs text-[#a3a199] hover:text-[#f7f6f2] transition"
                title="Open in standalone tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>New Tab</span>
              </button>
            )}

            {currentUser ? (
              <div className="flex items-center gap-3 text-xs">
                <span className="hidden sm:inline text-[#a3a199] font-medium">
                  {currentUser.name}
                </span>
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-1 text-[#a3a199] hover:text-[#c2593f] transition cursor-pointer font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : null}

            {isModal && onClose && (
              <button
                onClick={onClose}
                className="p-1 text-[#a3a199] hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:px-6 flex-1 w-full overflow-y-auto">
        
        {/* If NOT logged in: Secure Authentication Screen */}
        {!currentUser ? (
          <div className="max-w-md mx-auto my-8 bg-white p-8 border border-[#dedcd3] space-y-6 shadow-sm">
            
            <div className="space-y-1">
              <span className="text-xs uppercase text-[#c2593f] font-semibold block tracking-wider">
                Portal Authentication
              </span>
              <h2 className="font-serif-display text-2xl font-bold text-[#141518]">
                Sign In to View Inquiries
              </h2>
              <p className="text-xs text-[#57595d]">
                Access technical inquiries, manage RFQs, and review service requests.
              </p>
            </div>

            {/* Tab switch */}
            <div className="flex border-b border-[#dedcd3] text-xs">
              <button
                onClick={() => { setAuthMode('login'); setAuthError(null); }}
                className={`flex-1 pb-2.5 text-center cursor-pointer border-b-2 font-bold transition ${
                  authMode === 'login' ? 'border-[#141518] text-[#141518]' : 'border-transparent text-[#78766f] hover:text-[#141518]'
                }`}
              >
                SIGN IN
              </button>
              <button
                onClick={() => { setAuthMode('register'); setAuthError(null); }}
                className={`flex-1 pb-2.5 text-center cursor-pointer border-b-2 font-bold transition ${
                  authMode === 'register' ? 'border-[#141518] text-[#141518]' : 'border-transparent text-[#78766f] hover:text-[#141518]'
                }`}
              >
                REGISTER
              </button>
            </div>

            {authError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLoginSubmit} autoComplete="off" className="space-y-4 text-xs">
                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                    <input
                      type="email"
                      name="portal_login_email_input"
                      required
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      placeholder="name@organization.om"
                      value={authEmail}
                      onChange={e => setAuthEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                    <input
                      type="password"
                      name="portal_login_password_input"
                      required
                      autoComplete="off"
                      placeholder="••••••••"
                      value={authPassword}
                      onChange={e => setAuthPassword(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#141518] hover:bg-[#c2593f] text-[#f7f6f2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer mt-2"
                >
                  Sign In →
                </button>
              </form>
            ) : pendingVerification ? (
              <form onSubmit={handlePortalVerifySubmit} autoComplete="off" className="space-y-4 text-xs">
                {/* Email Dispatch Notice - Secure without displaying the code on screen */}
                <div className="p-4 bg-[#141518] text-[#f7f6f2] border border-[#2a2c31] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-semibold text-[#c2593f] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" />
                      Confirmation Email Dispatched
                    </span>
                    <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Code Sent
                    </span>
                  </div>
                  <p className="text-xs text-[#c4c2ba] leading-relaxed">
                    A 6-digit verification code has been dispatched to <strong className="text-white">{pendingVerification.email}</strong>. Please check your inbox (and spam/junk folder) and enter the code below.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Enter 6-Digit Code <span className="text-[#c2593f]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    autoFocus
                    placeholder="000000"
                    value={portalVerificationCode}
                    onChange={e => {
                      const val = e.target.value.replace(/[^0-9]/g, '');
                      if (val.length <= 6) setPortalVerificationCode(val);
                    }}
                    className="w-full px-3 py-2.5 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none font-mono text-center text-lg tracking-widest font-bold"
                  />
                  <p className="mt-1 text-[11px] text-[#78766f]">
                    Code expires in 10 minutes.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify & Access Portal</span>
                </button>

                <div className="pt-2 flex items-center justify-between text-xs text-[#57595d] border-t border-[#dedcd3]">
                  <button
                    type="button"
                    onClick={() => {
                      cancelVerification();
                      setAuthError(null);
                      setPortalVerificationCode('');
                    }}
                    className="hover:text-[#141518] inline-flex items-center gap-1 transition cursor-pointer font-medium"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Edit Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePortalResendCode}
                    disabled={portalResendCooldown > 0}
                    className={`inline-flex items-center gap-1 transition font-medium ${
                      portalResendCooldown > 0 
                        ? 'text-[#a3a199] cursor-not-allowed' 
                        : 'text-[#c2593f] hover:text-[#141518] cursor-pointer'
                    }`}
                  >
                    <RotateCw className={`w-3.5 h-3.5 ${portalResendCooldown > 0 ? '' : 'text-[#c2593f]'}`} />
                    <span>{portalResendCooldown > 0 ? `Resend in ${portalResendCooldown}s` : 'Resend Code'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handlePortalInitiateRegister} autoComplete="off" className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Full Name <span className="text-[#c2593f]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="off"
                    placeholder="Your Full Name"
                    value={regName}
                    onChange={e => setRegName(e.target.value)}
                    className="w-full px-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Official Email <span className="text-[#c2593f]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    autoComplete="off"
                    placeholder="name@company.om"
                    value={authEmail}
                    onChange={e => setAuthEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Password <span className="text-[#c2593f]">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    autoComplete="off"
                    placeholder="At least 6 characters"
                    value={authPassword}
                    onChange={e => setAuthPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141518] mb-1">
                    Organization / Entity
                  </label>
                  <input
                    type="text"
                    autoComplete="off"
                    placeholder="e.g. Royal Oman Police / Client"
                    value={regOrg}
                    onChange={e => setRegOrg(e.target.value)}
                    className="w-full px-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer mt-2"
                >
                  Continue to Email Verification →
                </button>
              </form>
            )}

          </div>
        ) : (
          /* LOGGED IN DASHBOARD */
          <div className="space-y-6">
            
            {/* Metric Overview Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white border border-[#dedcd3] p-4">
                <div className="text-[11px] text-[#78766f] uppercase font-semibold">Total Inquiries</div>
                <div className="text-2xl font-bold text-[#141518] mt-1">{enquiries.length}</div>
              </div>
              <div className="bg-white border border-[#dedcd3] p-4">
                <div className="text-[11px] text-amber-700 uppercase font-semibold">Pending Action</div>
                <div className="text-2xl font-bold text-amber-700 mt-1">{pendingCount}</div>
              </div>
              <div className="bg-white border border-[#dedcd3] p-4">
                <div className="text-[11px] text-emerald-700 uppercase font-semibold">Resolved / Completed</div>
                <div className="text-2xl font-bold text-emerald-700 mt-1">{doneCount}</div>
              </div>
              <div className="bg-white border border-[#dedcd3] p-4">
                <div className="text-[11px] text-[#c2593f] uppercase font-semibold">Emergency Triage</div>
                <div className="text-2xl font-bold text-[#c2593f] mt-1">{emergencyCount}</div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center justify-between border-b border-[#dedcd3] pb-3">
              <div className="flex items-center gap-6 text-xs font-semibold">
                {/* Inquiries tab */}
                <button
                  onClick={() => setActiveTab('enquiries')}
                  className={`pb-2.5 border-b-2 cursor-pointer transition ${
                    activeTab === 'enquiries'
                      ? 'border-[#141518] text-[#141518]'
                      : 'border-transparent text-[#78766f] hover:text-[#141518]'
                  }`}
                >
                  Inquiries Registry ({enquiries.length})
                </button>

                {/* Users tab - Admin only */}
                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => setActiveTab('users')}
                    className={`pb-2.5 border-b-2 cursor-pointer transition ${
                      activeTab === 'users'
                        ? 'border-[#141518] text-[#141518]'
                        : 'border-transparent text-[#78766f] hover:text-[#141518]'
                    }`}
                  >
                    User Management ({users.length})
                  </button>
                )}
              </div>

              {/* Status and Export controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#141518] bg-white border border-[#dedcd3] hover:border-[#141518] transition cursor-pointer"
                  title="Export inquiries to CSV"
                >
                  <Download className="w-3.5 h-3.5 text-[#57595d]" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* TAB 1: INQUIRIES LIST */}
            {activeTab === 'enquiries' && (
              <div className="space-y-4">
                
                {/* Search & Filter Bar */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3.5 border border-[#dedcd3] text-xs">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-[#78766f] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search by client, entity, service, email, or inquiry ID..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 border border-[#dedcd3] bg-white text-[#141518] text-xs focus:outline-none focus:border-[#141518]"
                    />
                  </div>

                  {/* Status filter */}
                  <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                    <button
                      onClick={() => setStatusFilter('all')}
                      className={`px-3 py-1.5 text-xs font-semibold cursor-pointer transition ${
                        statusFilter === 'all'
                          ? 'bg-[#141518] text-white'
                          : 'bg-[#eceae3] text-[#141518] hover:bg-[#dedcd3]'
                      }`}
                    >
                      All ({enquiries.length})
                    </button>
                    <button
                      onClick={() => setStatusFilter('pending')}
                      className={`px-3 py-1.5 text-xs font-semibold cursor-pointer transition ${
                        statusFilter === 'pending'
                          ? 'bg-[#141518] text-white'
                          : 'bg-[#eceae3] text-[#141518] hover:bg-[#dedcd3]'
                      }`}
                    >
                      Pending ({pendingCount})
                    </button>
                    <button
                      onClick={() => setStatusFilter('done')}
                      className={`px-3 py-1.5 text-xs font-semibold cursor-pointer transition ${
                        statusFilter === 'done'
                          ? 'bg-[#141518] text-white'
                          : 'bg-[#eceae3] text-[#141518] hover:bg-[#dedcd3]'
                      }`}
                    >
                      Done ({doneCount})
                    </button>
                  </div>
                </div>

                {/* Priority quick filter pills */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#78766f] font-medium flex items-center gap-1">
                    <Filter className="w-3 h-3" />
                    <span>Priority:</span>
                  </span>
                  {(['all', 'emergency', 'priority', 'standard'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriorityFilter(p)}
                      className={`px-2.5 py-0.5 text-[11px] font-semibold uppercase transition cursor-pointer border ${
                        priorityFilter === p
                          ? 'bg-[#141518] text-white border-[#141518]'
                          : 'bg-white text-[#57595d] border-[#dedcd3] hover:border-[#141518]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* Inquiries List */}
                {filteredEnquiries.length === 0 ? (
                  <div className="p-10 text-center text-xs text-[#78766f] bg-white border border-[#dedcd3] space-y-2">
                    <p className="font-semibold text-sm text-[#141518]">No inquiries found.</p>
                    <p>No records match your active search or filter criteria. Try clearing search or click "Sync Records" above.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEnquiries.map((enq) => {
                      const isDone = enq.status === 'resolved';
                      const isExpanded = expandedEnquiryId === enq.id;

                      return (
                        <div
                          key={enq.id}
                          className={`bg-white border transition-all ${
                            isDone ? 'border-[#dedcd3] opacity-80' : 'border-[#141518]'
                          }`}
                        >
                          {/* Row Summary */}
                          <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-[#c2593f] bg-[#f7f6f2] px-2 py-0.5 border border-[#dedcd3]">
                                  #{enq.id}
                                </span>
                                <span className="font-bold text-[#141518] text-sm">{enq.clientName}</span>
                                <span className="text-[#57595d] font-medium">• {enq.company}</span>
                                
                                {isDone ? (
                                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                                    Resolved
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                                    Pending
                                  </span>
                                )}

                                {enq.priority === 'emergency' && (
                                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-rose-50 text-rose-800 border border-rose-300">
                                    Emergency Breakdown
                                  </span>
                                )}
                                {enq.priority === 'priority' && (
                                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-amber-50 text-amber-900 border border-amber-300">
                                    High Priority
                                  </span>
                                )}
                              </div>

                              <div className="text-[#57595d] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                                <span><strong>Service:</strong> {enq.serviceType}</span>
                                <span><strong>Scope:</strong> {enq.projectScope || 'N/A'}</span>
                                <span><strong>Date:</strong> {new Date(enq.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                              </div>
                            </div>

                            {/* Easy Actions: 1-Click Mark Done + Contact + Delete */}
                            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                              {/* Contact Shortcut */}
                              <a
                                href={`tel:${enq.phone.replace(/[^0-9+]/g, '')}`}
                                className="p-2 text-[#57595d] hover:text-[#141518] hover:bg-[#eceae3] border border-[#dedcd3] transition"
                                title={`Call ${enq.phone}`}
                              >
                                <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
                              </a>
                              <a
                                href={`mailto:${enq.email}`}
                                className="p-2 text-[#57595d] hover:text-[#141518] hover:bg-[#eceae3] border border-[#dedcd3] transition"
                                title={`Email ${enq.email}`}
                              >
                                <Mail className="w-3.5 h-3.5 text-[#57595d]" />
                              </a>

                              {/* 1-Click Mark Done Toggle */}
                              <button
                                onClick={() => toggleEnquiryDone(enq.id)}
                                className={`px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                                  isDone
                                    ? 'bg-[#eceae3] text-[#141518] hover:bg-[#dedcd3]'
                                    : 'bg-[#141518] hover:bg-[#c2593f] text-white'
                                }`}
                                title={isDone ? 'Mark as pending' : 'Mark as completed'}
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>{isDone ? 'Re-open' : 'Mark Done'}</span>
                              </button>

                              {/* 1-Click Delete */}
                              <button
                                onClick={() => {
                                  if (confirm(`Permanently delete inquiry #${enq.id} from ${enq.clientName}?`)) {
                                    deleteEnquiry(enq.id);
                                  }
                                }}
                                className="p-2 text-[#78766f] hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition cursor-pointer"
                                title="Delete inquiry"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>

                              {/* Details Expand */}
                              <button
                                onClick={() => setExpandedEnquiryId(isExpanded ? null : enq.id)}
                                className="p-2 text-[#78766f] hover:text-[#141518] hover:bg-[#eceae3] border border-[#dedcd3] transition cursor-pointer"
                                title="Toggle details"
                              >
                                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>

                          {/* Expanded Details */}
                          {isExpanded && (
                            <div className="p-4 bg-[#f7f6f2] border-t border-[#dedcd3] space-y-4 text-xs">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-3 border border-[#dedcd3]">
                                <div>
                                  <span className="text-[11px] uppercase font-semibold text-[#78766f] block">Client Contact Details</span>
                                  <div className="mt-1 space-y-0.5 text-xs">
                                    <div><strong>Name:</strong> {enq.clientName}</div>
                                    <div><strong>Company:</strong> {enq.company}</div>
                                    <div><strong>Email:</strong> {enq.email}</div>
                                    <div><strong>Phone:</strong> {enq.phone}</div>
                                  </div>
                                </div>
                                <div>
                                  <span className="text-[11px] uppercase font-semibold text-[#78766f] block">Scope & Classification</span>
                                  <div className="mt-1 space-y-0.5 text-xs">
                                    <div><strong>Division:</strong> {enq.serviceType}</div>
                                    <div><strong>Scope:</strong> {enq.projectScope || 'N/A'}</div>
                                    <div><strong>Priority:</strong> {enq.priority.toUpperCase()}</div>
                                    <div><strong>Status:</strong> {enq.status.toUpperCase()}</div>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <span className="text-[11px] uppercase font-semibold text-[#78766f] block mb-1">
                                  Requirements & Technical Specifications
                                </span>
                                <div className="p-3.5 bg-white border border-[#dedcd3] text-[#141518] leading-relaxed whitespace-pre-wrap">
                                  {enq.message}
                                </div>
                              </div>

                              {/* Activity and staff notes */}
                              {enq.notes && enq.notes.length > 0 && (
                                <div className="space-y-1.5">
                                  <span className="text-[11px] uppercase font-semibold text-[#78766f]">Log Notes & Internal Actions:</span>
                                  <div className="space-y-1">
                                    {enq.notes.map((note, nIdx) => (
                                      <div key={nIdx} className="text-xs text-[#3d4046] pl-2.5 py-1 border-l-2 border-[#c2593f] bg-white">
                                        {note}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Add Note */}
                              <div className="flex gap-2 pt-1">
                                <input
                                  type="text"
                                  placeholder="Add an internal follow-up entry..."
                                  value={noteInput[enq.id] || ''}
                                  onChange={e => setNoteInput({ ...noteInput, [enq.id]: e.target.value })}
                                  onKeyDown={e => {
                                    if (e.key === 'Enter') handleAddNote(enq.id);
                                  }}
                                  className="flex-1 px-3 py-1.5 border border-[#dedcd3] bg-white text-[#141518] text-xs focus:outline-none focus:border-[#141518]"
                                />
                                <button
                                  onClick={() => handleAddNote(enq.id)}
                                  className="px-3.5 py-1.5 bg-[#141518] hover:bg-[#c2593f] text-white text-xs font-semibold cursor-pointer"
                                >
                                  Add Note
                                </button>
                              </div>
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            )}

            {/* TAB 2: USER MANAGEMENT (Admin Only) */}
            {activeTab === 'users' && currentUser.role === 'admin' && (
              <div className="space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 border border-[#dedcd3] text-xs">
                  <div>
                    <h3 className="font-bold text-[#141518] text-sm">User Registry & Permissions</h3>
                    <p className="text-[#57595d] mt-0.5">
                      Grant or revoke administrator privileges, or delete authorized accounts.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsAddingUser(!isAddingUser)}
                    className="px-3.5 py-2 bg-[#141518] hover:bg-[#c2593f] text-white font-semibold text-xs transition cursor-pointer self-start sm:self-auto inline-flex items-center gap-1.5"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{isAddingUser ? 'Cancel' : 'Create User'}</span>
                  </button>
                </div>

                {isAddingUser && (
                  <form onSubmit={handleAdminCreateUser} autoComplete="off" className="bg-white p-4 border border-[#dedcd3] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      placeholder="Full Name"
                      value={regName}
                      onChange={e => setRegName(e.target.value)}
                      className="px-3 py-2 border border-[#dedcd3]"
                    />
                    <input
                      type="email"
                      required
                      autoComplete="off"
                      placeholder="Email Address"
                      value={authEmail}
                      onChange={e => setAuthEmail(e.target.value)}
                      className="px-3 py-2 border border-[#dedcd3]"
                    />
                    <input
                      type="password"
                      required
                      autoComplete="off"
                      placeholder="Password"
                      value={authPassword}
                      onChange={e => setAuthPassword(e.target.value)}
                      className="px-3 py-2 border border-[#dedcd3]"
                    />
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="Organization"
                      value={regOrg}
                      onChange={e => setRegOrg(e.target.value)}
                      className="px-3 py-2 border border-[#dedcd3]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#141518] hover:bg-[#c2593f] text-white font-semibold cursor-pointer"
                    >
                      Save User
                    </button>
                  </form>
                )}

                {/* Users Table */}
                <div className="bg-white border border-[#dedcd3] overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#eceae3] border-b border-[#dedcd3] text-[#57595d] font-semibold uppercase text-[10px]">
                        <th className="py-3 px-4">User</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Organization</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dedcd3]">
                      {users.map(u => {
                        const isSelf = currentUser.id === u.id;
                        const isRootAdmin = u.id === 'usr-admin-1';

                        return (
                          <tr key={u.id} className="hover:bg-[#f7f6f2] transition">
                            <td className="py-3 px-4 font-bold text-[#141518]">
                              {u.name} {isSelf && <span className="text-[10px] text-[#c2593f] font-normal ml-1">(Active)</span>}
                            </td>
                            <td className="py-3 px-4 text-[#57595d]">
                              {u.email}
                            </td>
                            <td className="py-3 px-4 text-[#57595d]">
                              {u.organization || '—'}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-0.5 text-[10px] font-semibold uppercase ${
                                u.role === 'admin'
                                  ? 'bg-[#141518] text-[#f7f6f2]'
                                  : 'bg-[#eceae3] text-[#141518]'
                              }`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right space-x-3">
                              {!isSelf && !isRootAdmin ? (
                                <>
                                  <button
                                    onClick={() => toggleUserRole(u.id)}
                                    className="text-[#141518] hover:text-[#c2593f] font-semibold cursor-pointer"
                                  >
                                    {u.role === 'admin' ? 'Revoke Admin' : 'Grant Admin'}
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm(`Permanently delete account for ${u.name}?`)) {
                                        deleteUser(u.id);
                                      }
                                    }}
                                    className="text-rose-700 hover:text-rose-900 font-semibold cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </>
                              ) : isRootAdmin ? (
                                <span className="text-[#78766f] text-xs italic">Root Admin</span>
                              ) : (
                                <span className="text-[#78766f] text-xs italic">Current</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

          </div>
        )}

      </main>

    </div>
  );
};
