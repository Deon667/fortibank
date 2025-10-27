// FortiBank - Luxurious Homepage + Full Verification, Admin Controls & Card Materials
// Now includes: admin dashboard and controls, FortiCard material mapping (Silver, Gold, Platinum, Black/Gold), and UI actions for issuing cards and managing users.
// IMPORTANT: This code is a UI prototype only. In a real production system, DO NOT allow a single person unchecked control over customer funds.
// Implement separation of duties, multi-signature custody, auditable logs, legal agreements, and regulatory compliance. Consult counsel.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COUNTRY_CODES = [
  '+1', '+7', '+20', '+27', '+30', '+31', '+32', '+33', '+34', '+39', '+44', '+49', '+52', '+55', '+60', '+61', '+62', '+63', '+64', '+65', '+81', '+82', '+84', '+86', '+90', '+91', '+92', '+94', '+98', '+212', '+213', '+216', '+218', '+220', '+221', '+222', '+223', '+224', '+225', '+226', '+227', '+228', '+229', '+230', '+231', '+232', '+233', '+234', '+235', '+236', '+237', '+238', '+239', '+240', '+241', '+242', '+243', '+244', '+245', '+246', '+248', '+249', '+250', '+251', '+252', '+253', '+254', '+255', '+256', '+257', '+258', '+260', '+261', '+262', '+263', '+264', '+265', '+266', '+267', '+268', '+269', '+290', '+291', '+297', '+298', '+299'
];

// Card materials mapped to account tiers
const CARD_MATERIALS = {
  regular: { material: 'Silver', description: 'Brushed silver metal with embossed FortiBank logo', color: 'bg-slate-400/30' },
  vip: { material: 'Gold', description: 'Gold-plated card with premium engraving', color: 'bg-yellow-400/20' },
  vvip: { material: 'Platinum', description: 'Platinum metal with matte finish', color: 'bg-slate-200/10' },
  premium: { material: 'Black Gold', description: 'Ultra-premium black metal with gold inlay and custom engraving', color: 'bg-gradient-to-r from-yellow-600 to-gray-900/10' }
};

export default function FortiBankHome() {
  // `user` object can include role: 'user' | 'admin'
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [accountType, setAccountType] = useState(null);

  function handleCreateAccount(payload) {
    const created = {
      id: 'u_' + Math.random().toString(36).slice(2, 9),
      ...payload,
      role: 'user',
      verified: true,
      balance: 0,
      createdAt: new Date().toISOString(),
    };
    setUser(created);
    setShowSignup(false);
  }

  function loginAsAdmin() {
    // Demo admin user
    setUser({ id: 'admin_01', email: 'admin@fortibank.test', role: 'admin', balance: 0, createdAt: new Date().toISOString() });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-slate-100 font-inter antialiased">
      <Header onSignup={() => setShowSignup(true)} onAdminLogin={loginAsAdmin} user={user} onLogout={() => { setUser(null); setAccountType(null); }} />
      <main className="max-w-7xl mx-auto px-6 py-12">
        {!user ? (
          <LuxLanding onSignup={() => setShowSignup(true)} />
        ) : user.role === 'admin' ? (
          <AdminDashboard onImpersonate={u => setUser(u)} />
        ) : !accountType ? (
          <AccountSelection onSelect={setAccountType} />
        ) : (
          <Dashboard user={user} accountType={accountType} />
        )}

        {showSignup && <AnimatedSignupModal onClose={() => setShowSignup(false)} onCreate={handleCreateAccount} />}
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Header ---------- */
function Header({ onSignup, onAdminLogin, user, onLogout }) {
  return (
    <header className="flex items-center justify-between py-6 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-lg shadow-lg">FB</div>
        <div>
          <div className="font-bold text-xl tracking-wide">FortiBank</div>
          <div className="text-xs text-slate-400">Luxury Banking for Traders</div>
        </div>
      </div>

      <nav className="flex gap-4 items-center">
        {!user ? (
          <>
            <button onClick={onAdminLogin} className="bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded-lg text-sm">Admin</button>
            <button onClick={onSignup} className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 text-white px-5 py-2 rounded-xl text-sm shadow-md">Sign Up</button>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-200">{user.email}</div>
            <button onClick={onLogout} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm">Logout</button>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ---------- Landing ---------- */
function LuxLanding({ onSignup }) {
  return (
    <section className="text-center py-24">
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">Your Fortified Gateway to Crypto Wealth</h1>
      <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">FortiBank merges trading precision, digital banking, and wealth elegance into one luxury-grade crypto banking experience.</p>
      <div className="mt-10">
        <button onClick={onSignup} className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl font-semibold shadow-xl hover:scale-105 transition-transform">Create Account</button>
      </div>
    </section>
  );
}

/* ---------- Animated Signup Modal (unchanged) ---------- */
function AnimatedSignupModal({ onClose, onCreate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ firstName: '', middleName: '', lastName: '', dob: '', email: '', emailCode: '', countryCode: '+1', phone: '', phoneCode: '', cryptoAddress: '' });
  const [emailSent, setEmailSent] = useState(false);
  const [phoneSent, setPhoneSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  function sendEmailCode() { if (form.email) setEmailSent(true); }
  function sendPhoneCode() { if (form.phone) setPhoneSent(true); }
  function verifyEmailCode() { if (form.emailCode === '123456') setEmailVerified(true); }
  function verifyPhoneCode() { if (form.phoneCode === '123456') setPhoneVerified(true); }

  const progressPercent = (step / 3) * 100;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 backdrop-blur-sm">
      <motion.div layout className="bg-gradient-to-br from-gray-900 to-slate-900 p-8 rounded-3xl w-full max-w-md border border-slate-700 shadow-2xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs mb-1 text-gray-400">
            <span>Step {step} of 3</span>
            {step === 1 && <span>Personal Info</span>}
            {step === 2 && <span>Verification</span>}
            {step === 3 && <span>Wallet</span>}
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div className="h-2 bg-gradient-to-r from-indigo-600 to-blue-700" animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.5 }} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
              <h2 className="text-2xl font-semibold mb-4 text-center">Personal Information</h2>
              <div className="flex gap-2 mb-3">
                <input value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} placeholder="First name" className="w-1/3 p-3 rounded-lg bg-slate-800" />
                <input value={form.middleName} onChange={e => setForm({ ...form, middleName: e.target.value })} placeholder="Middle name" className="w-1/3 p-3 rounded-lg bg-slate-800" />
                <input value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} placeholder="Last name" className="w-1/3 p-3 rounded-lg bg-slate-800" />
              </div>
              <input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} className="w-full p-3 rounded-lg bg-slate-800 mb-3" />
              <button onClick={next} className="w-full bg-gradient-to-r from-indigo-600 to-blue-700 px-4 py-2 rounded-lg hover:scale-105 transition-transform">Next</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
              <h2 className="text-2xl font-semibold mb-4 text-center">Verify Your Details</h2>

              {/* Email Verification */}
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="w-full p-3 rounded-lg bg-slate-800 mb-3" />
              {!emailSent ? (
                <button onClick={sendEmailCode} className="bg-blue-700 w-full px-4 py-2 rounded-lg mb-3">Send Email Code</button>
              ) : !emailVerified ? (
                <>
                  <input value={form.emailCode} onChange={e => setForm({ ...form, emailCode: e.target.value })} placeholder="Enter 6-digit email code" className="w-full p-3 rounded-lg bg-slate-800 mb-3" />
                  <button onClick={verifyEmailCode} className="bg-blue-700 w-full px-4 py-2 rounded-lg mb-3">Verify Email</button>
We truncated content due to size — continuing update...
