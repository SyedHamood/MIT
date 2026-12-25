import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Lock, 
  Mail, 
  User as UserIcon, 
  Building, 
  AlertCircle, 
  ShieldCheck, 
  CheckCircle2, 
  RotateCw, 
  ArrowLeft,
  KeyRound
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    authModalMode, 
    setAuthModalMode, 
    login, 
    pendingVerification,
    requestVerificationCode,
    verifyAndRegister,
    resendVerificationCode,
    cancelVerification
  } = useApp();

  // STRICTLY EMPTY INITIAL VALUES - NO AUTOFILL
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Timer countdown for resending verification code
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  if (!isAuthModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    const res = login(email, password);
    if (!res.success) {
      setError(res.error || 'Invalid credentials. Please verify your email and password.');
    } else {
      setEmail('');
      setPassword('');
      setIsAuthModalOpen(false);
    }
  };

  const handleInitiateRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please complete all required fields: Full Name, Email, and Password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    const res = requestVerificationCode({
      name: name.trim(),
      email: email.trim(),
      password,
      organization: organization.trim(),
    });

    if (!res.success) {
      setError(res.error || 'Unable to initiate verification.');
    } else {
      setVerificationCode('');
      setResendCooldown(45); // 45s cooldown
      setInfoMessage(`A 6-digit confirmation code has been dispatched to ${email.trim()}.`);
    }
  };

  const handleVerifyCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!verificationCode.trim() || verificationCode.trim().length !== 6) {
      setError('Please enter the complete 6-digit verification code.');
      return;
    }

    const res = verifyAndRegister(verificationCode.trim());
    if (!res.success) {
      setError(res.error || 'Invalid verification code.');
    } else {
      setName('');
      setEmail('');
      setPassword('');
      setOrganization('');
      setVerificationCode('');
      setIsAuthModalOpen(false);
    }
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setError(null);
    const res = resendVerificationCode();
    if (res.success) {
      setResendCooldown(45);
      setInfoMessage('A new 6-digit verification code has been dispatched.');
    } else {
      setError(res.error || 'Failed to resend code.');
    }
  };

  const handleBackToDetails = () => {
    cancelVerification();
    setError(null);
    setInfoMessage(null);
    setVerificationCode('');
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-[#141518]/85 backdrop-blur-xs p-4 sm:p-6 flex items-center justify-center min-h-screen"
      onClick={() => {
        setIsAuthModalOpen(false);
        cancelVerification();
      }}
    >
      <div 
        className="relative w-full max-w-md my-auto max-h-[88vh] overflow-y-auto overscroll-contain bg-[#f7f6f2] border border-[#dedcd3] p-8 shadow-2xl text-[#141518]"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            setIsAuthModalOpen(false);
            cancelVerification();
          }}
          className="absolute top-4 right-4 p-2 text-[#57595d] hover:text-[#141518] hover:bg-[#eceae3] transition cursor-pointer"
          aria-label="Close authentication modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 space-y-1">
          <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold block">
            Client & Staff Portal
          </span>
          <h3 className="font-serif-display text-2xl font-bold text-[#141518]">
            {pendingVerification 
              ? 'Email Verification' 
              : authModalMode === 'login' 
                ? 'Account Sign In' 
                : 'Create Verified Account'}
          </h3>
          <p className="text-xs text-[#57595d]">
            {pendingVerification
              ? `Confirming registration for ${pendingVerification.email}`
              : authModalMode === 'login'
                ? 'Enter your registered credentials to access your inquiries.'
                : 'Register an authenticated account with email code confirmation.'}
          </p>
        </div>

        {/* Tabs - Only show when NOT in verification code step */}
        {!pendingVerification && (
          <div className="flex border-b border-[#dedcd3] mb-6 text-xs">
            <button
              type="button"
              onClick={() => { setAuthModalMode('login'); setError(null); setInfoMessage(null); }}
              className={`flex-1 pb-2.5 text-center cursor-pointer transition border-b-2 font-bold ${
                authModalMode === 'login'
                  ? 'border-[#141518] text-[#141518]'
                  : 'border-transparent text-[#78766f] hover:text-[#141518]'
              }`}
            >
              SIGN IN
            </button>
            <button
              type="button"
              onClick={() => { setAuthModalMode('register'); setError(null); setInfoMessage(null); }}
              className={`flex-1 pb-2.5 text-center cursor-pointer transition border-b-2 font-bold ${
                authModalMode === 'register'
                  ? 'border-[#141518] text-[#141518]'
                  : 'border-transparent text-[#78766f] hover:text-[#141518]'
              }`}
            >
              REGISTER
            </button>
          </div>
        )}

        {/* Error notification */}
        {error && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Info notification */}
        {infoMessage && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{infoMessage}</span>
          </div>
        )}

        {/* STEP 2: ACTIVE VERIFICATION CODE ENTRY */}
        {pendingVerification ? (
          <form onSubmit={handleVerifyCodeSubmit} autoComplete="off" className="space-y-4 text-xs">
            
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
                value={verificationCode}
                onChange={e => {
                  const val = e.target.value.replace(/[^0-9]/g, '');
                  if (val.length <= 6) setVerificationCode(val);
                }}
                className="w-full px-3 py-2.5 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none font-mono text-center text-lg tracking-widest font-bold"
              />
              <p className="mt-1 text-[11px] text-[#78766f]">
                Codes remain valid for 10 minutes.
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Verify & Activate Account</span>
            </button>

            <div className="pt-2 flex items-center justify-between text-xs text-[#57595d] border-t border-[#dedcd3]">
              <button
                type="button"
                onClick={handleBackToDetails}
                className="hover:text-[#141518] inline-flex items-center gap-1 transition cursor-pointer font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0}
                className={`inline-flex items-center gap-1 transition font-medium ${
                  resendCooldown > 0 
                    ? 'text-[#a3a199] cursor-not-allowed' 
                    : 'text-[#c2593f] hover:text-[#141518] cursor-pointer'
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${resendCooldown > 0 ? '' : 'text-[#c2593f]'}`} />
                <span>{resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}</span>
              </button>
            </div>

          </form>
        ) : authModalMode === 'login' ? (
          /* STEP 1A: LOGIN FORM */
          <form onSubmit={handleLogin} autoComplete="off" className="space-y-4 text-xs">
            <div>
              <label className="block text-xs font-semibold text-[#141518] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="email"
                  name="user_auth_email_field"
                  required
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  placeholder="name@organization.om"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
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
                  name="user_auth_key_field"
                  required
                  autoComplete="off"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#141518] hover:bg-[#c2593f] text-[#f7f6f2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer mt-3"
            >
              Sign In to Account →
            </button>
          </form>
        ) : (
          /* STEP 1B: REGISTRATION FORM */
          <form onSubmit={handleInitiateRegister} autoComplete="off" className="space-y-3.5 text-xs">
            <div>
              <label className="block text-xs font-semibold text-[#141518] mb-1">
                Full Name <span className="text-[#c2593f]">*</span>
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  autoComplete="off"
                  placeholder="e.g. Salim Al-Harthy"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141518] mb-1">
                Official Email <span className="text-[#c2593f]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  placeholder="name@company.om"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141518] mb-1">
                Password <span className="text-[#c2593f]">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="password"
                  required
                  autoComplete="off"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141518] mb-1">
                Organization / Agency
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. Royal Oman Police / Client"
                  value={organization}
                  onChange={e => setOrganization(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer mt-3 flex items-center justify-center gap-1.5"
            >
              <span>Continue to Email Verification →</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
