// FortiBank React + Tailwind full UI code
// Note: This code provides a front-end user interface only. It does not process real transactions or store money.
// You can upload this to GitHub, then deploy via Vercel.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COUNTRY_CODES = ['+1', '+44', '+254', '+91', '+81', '+61', '+33', '+49', '+55', '+234', '+27'];

export default function FortiBank() {
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [accountType, setAccountType] = useState(null);

  const handleSignup = (data) => {
    setUser(data);
    setShowSignup(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-slate-100">
      <Header user={user} onSignup={() => setShowSignup(true)} onLogout={() => setUser(null)} />

      <main className="max-w-6xl mx-auto px-4 py-12">
        {!user ? (
          <Landing onSignup={() => setShowSignup(true)} />
        ) : !accountType ? (
          <AccountSelection onSelect={setAccountType} />
        ) : (
          <Dashboard user={user} accountType={accountType} />
        )}

        {showSignup && <SignupModal onClose={() => setShowSignup(false)} onCreate={handleSignup} />}
      </main>

      <Footer />
    </div>
  );
}

function Header({ user, onSignup, onLogout }) {
  return (
    <header className="flex items-center justify-between py-6 px-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-lg">FB</div>
        <div>
          <div className="font-bold text-xl tracking-wide">FortiBank</div>
          <div className="text-xs text-slate-400">Luxury Banking for Traders</div>
        </div>
      </div>

      {!user ? (
        <button onClick={onSignup} className="bg-gradient-to-r from-blue-600 to-indigo-700 px-5 py-2 rounded-xl text-sm">Sign Up</button>
      ) : (
        <button onClick={onLogout} className="bg-slate-700 px-4 py-2 rounded-lg text-sm">Logout</button>
      )}
    </header>
  );
}

function Landing({ onSignup }) {
  return (
    <section className="text-center py-24">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">Your Fortified Gateway to Crypto Wealth</h1>
      <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">FortiBank merges trading precision, digital banking, and wealth elegance into one luxury-grade experience.</p>
      <div className="mt-10">
        <button onClick={onSignup} className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl font-semibold shadow-xl hover:scale-105 transition-transform">Create Account</button>
      </div>
    </section>
  );
}

function SignupModal({ onClose, onCreate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ first: '', middle: '', last: '', dob: '', email: '', phone: '', country: '+254', emailCode: '', phoneCode: '' });

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <motion.div layout className="bg-slate-900 rounded-2xl p-8 w-full max-w-md">
        <div className="flex justify-between mb-4 text-slate-400 text-sm">
          <span>Step {step} of 3</span>
          <button onClick={onClose}>×</button>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-xl font-bold mb-4">Personal Information</h2>
              <div className="flex gap-2 mb-3">
                <input placeholder="First" className="w-1/3 p-2 rounded bg-slate-800" onChange={e => setForm({ ...form, first: e.target.value })} />
                <input placeholder="Middle" className="w-1/3 p-2 rounded bg-slate-800" onChange={e => setForm({ ...form, middle: e.target.value })} />
                <input placeholder="Last" className="w-1/3 p-2 rounded bg-slate-800" onChange={e => setForm({ ...form, last: e.target.value })} />
              </div>
              <input type="date" className="w-full p-2 rounded bg-slate-800 mb-4" onChange={e => setForm({ ...form, dob: e.target.value })} />
              <button onClick={next} className="w-full bg-indigo-600 py-2 rounded">Next</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-xl font-bold mb-4">Verify Email & Phone</h2>
              <input placeholder="Email" className="w-full p-2 mb-2 rounded bg-slate-800" onChange={e => setForm({ ...form, email: e.target.value })} />
              <input placeholder="Enter Email Code" className="w-full p-2 mb-4 rounded bg-slate-800" />
              <div className="flex mb-4">
                <select value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} className="p-2 rounded bg-slate-800">
                  {COUNTRY_CODES.map(c => <option key={c}>{c}</option>)}
                </select>
                <input placeholder="Phone" className="flex-1 p-2 rounded bg-slate-800 ml-2" onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <input placeholder="Enter Phone Code" className="w-full p-2 mb-4 rounded bg-slate-800" />
              <div className="flex justify-between">
                <button onClick={prev} className="px-4 py-2 bg-slate-700 rounded">Back</button>
                <button onClick={next} className="px-4 py-2 bg-indigo-600 rounded">Next</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-xl font-bold mb-4">Connect Wallet</h2>
              <input placeholder="Crypto Wallet Address" className="w-full p-2 rounded bg-slate-800 mb-4" />
              <button onClick={() => onCreate(form)} className="w-full bg-green-600 py-2 rounded">Finish</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function AccountSelection({ onSelect }) {
  const accounts = [
    { id: 'regular', name: 'Regular', limit: '$1,000+', material: 'Silver' },
    { id: 'vip', name: 'VIP', limit: '$5,000+', material: 'Gold' },
    { id: 'vvip', name: 'VVIP', limit: '$10,000+', material: 'Platinum' },
    { id: 'premium', name: 'Premium', limit: '$50,000+', material: 'Black Gold' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
      {accounts.map(a => (
        <div key={a.id} className="p-6 bg-slate-800 rounded-2xl text-center border border-slate-700 hover:border-indigo-500 transition cursor-pointer" onClick={() => onSelect(a.id)}>
          <h3 className="text-2xl font-bold mb-2">{a.name}</h3>
          <p className="text-slate-400 mb-2">Deposit: {a.limit}</p>
          <p className="text-sm text-slate-500">Material: {a.material}</p>
        </div>
      ))}
    </div>
  );
}

function Dashboard({ user, accountType }) {
  return (
    <div className="text-center py-24">
      <h2 className="text-3xl font-bold mb-6">Welcome, {user.first || 'User'}</h2>
      <p className="text-lg text-slate-300">Your FortiBank account type: <span className="font-semibold capitalize">{accountType}</span></p>
      <p className="mt-4 text-slate-500">(Dashboard view placeholder — add charts, cards, and balance later)</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="text-center py-6 border-t border-slate-800 text-slate-500 text-sm">© {new Date().getFullYear()} FortiBank. All rights reserved.</footer>
  );
}