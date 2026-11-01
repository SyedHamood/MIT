import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, User as UserIcon, Building, Phone, AlertCircle } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, authModalMode, setAuthModalMode, login, register } = useApp();

  // STRICTLY EMPTY INITIAL VALUES - NO AUTOFILL
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = login(email, password);
    if (!res.success) {
      setError(res.error || 'Invalid credentials. Please verify your email and password.');
    } else {
      setEmail('');
      setPassword('');
      setIsAuthModalOpen(false);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Required fields missing. Please complete Name, Email, and Password.');
      return;
    }
    const res = register({
      name: name.trim(),
      email: email.trim(),
      password,
      organization: organization.trim(),
      phone: phone.trim(),
    });
    if (!res.success) {
      setError(res.error || 'Failed to create user account.');
    } else {
      setName('');
      setEmail('');
      setPassword('');
      setOrganization('');
      setPhone('');
      setIsAuthModalOpen(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-[#141518]/85 backdrop-blur-xs p-4 sm:p-6 flex items-center justify-center min-h-screen"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div 
        className="relative w-full max-w-md my-auto max-h-[85vh] overflow-y-auto overscroll-contain bg-[#f7f6f2] border border-[#dedcd3] p-8 shadow-2xl text-[#141518]"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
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
            {authModalMode === 'login' ? 'Account Sign In' : 'Create System Account'}
          </h3>
          <p className="text-xs text-[#57595d]">
            {authModalMode === 'login'
              ? 'Enter your registered credentials to access your inquiries.'
              : 'Register an account to submit and review technical requests.'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#dedcd3] mb-6 text-xs">
          <button
            type="button"
            onClick={() => { setAuthModalMode('login'); setError(null); }}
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
            onClick={() => { setAuthModalMode('register'); setError(null); }}
            className={`flex-1 pb-2.5 text-center cursor-pointer transition border-b-2 font-bold ${
              authModalMode === 'register'
                ? 'border-[#141518] text-[#141518]'
                : 'border-transparent text-[#78766f] hover:text-[#141518]'
            }`}
          >
            REGISTER
          </button>
        </div>

        {/* Error notification */}
        {error && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Form Body - WITH NO AUTOFILL & STRICT EMPTY VALUES */}
        {authModalMode === 'login' ? (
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
          <form onSubmit={handleRegister} autoComplete="off" className="space-y-3.5 text-xs">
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

            <div>
              <label className="block text-xs font-semibold text-[#141518] mb-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#78766f] absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="tel"
                  autoComplete="off"
                  placeholder="+968 9XXXXXXX"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer mt-3"
            >
              Create Account →
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
