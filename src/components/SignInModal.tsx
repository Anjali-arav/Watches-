import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Mail, Lock, User as UserIcon, Phone, MapPin, Building, Key } from 'lucide-react';
import { motion } from 'motion/react';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose }) => {
  const { login, register } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (isRegistering) {
      if (!name || !email || !password || !phone || !address || !city || !pincode) {
        setErrorMsg('Please fill out all fields to complete your registration.');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password should be at least 6 characters long.');
        return;
      }

      const success = register({
        name,
        email,
        password,
        phone,
        address,
        city,
        pincode
      });

      if (success) {
        resetForm();
        onClose();
      }
    } else {
      if (!email || !password) {
        setErrorMsg('Please enter both email and password.');
        return;
      }
      const success = login(email, password);
      if (success) {
        resetForm();
        onClose();
      }
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setPhone('');
    setAddress('');
    setCity('');
    setPincode('');
    setErrorMsg('');
  };

  return (
    <div id="signin-modal-overlay" className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-neutral-900/80 backdrop-blur-sm animate-fade-in">
      <motion.div
        id="signin-modal-container"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-2xl"
      >
        {/* Metallic Gold Accent bar */}
        <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 w-full" />
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-2">
          <div>
            <h3 className="font-serif text-2xl font-bold tracking-tight text-white">
              {isRegistering ? 'Join Chrono Luxe' : 'Access Your Salon'}
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              {isRegistering ? 'Create an account to start placing luxury orders.' : 'Sign in to access your profile, wishlist, and tracking.'}
            </p>
          </div>
          <button
            id="close-signin-modal"
            onClick={() => { resetForm(); onClose(); }}
            className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-900 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form id="auth-form" onSubmit={handleSubmit} className="p-6 pt-4 space-y-4">
          {errorMsg && (
            <div id="auth-error-banner" className="p-3 text-xs bg-rose-950/50 border border-rose-800 text-rose-200 rounded-md">
              {errorMsg}
            </div>
          )}

          {isRegistering && (
            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
                  <input
                    id="reg-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    placeholder="E.g., +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
              <input
                id="auth-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">Password</label>
              {!isRegistering && (
                <button
                  type="button"
                  onClick={() => {
                    alert('For demo purposes, you can register as a new user, or use seed logins: admin@chronoluxe.com (admin123) / anjaligovindavajhula@gmail.com (password123).');
                  }}
                  className="text-[10px] text-gold-400 hover:underline hover:text-gold-300"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
              <input
                id="auth-password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
              />
            </div>
          </div>

          {isRegistering && (
            <div className="space-y-4">
              {/* Full Address */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
                  <input
                    id="reg-address"
                    type="text"
                    required
                    placeholder="House No, Street, Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
                  />
                </div>
              </div>

              {/* City and Pincode */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">City</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
                    <input
                      id="reg-city"
                      type="text"
                      required
                      placeholder="Bengaluru"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">Pincode</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-2.5 h-4.5 w-4.5 text-neutral-500" />
                    <input
                      id="reg-pincode"
                      type="text"
                      required
                      pattern="[0-9]{6}"
                      placeholder="560001"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-md focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-neutral-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            id="auth-submit-btn"
            type="submit"
            className="w-full mt-2 py-2.5 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black font-semibold text-sm rounded-md transition-all duration-150 tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-neutral-950 shadow-lg shadow-gold-500/10 cursor-pointer"
          >
            {isRegistering ? 'Create Luxury Account' : 'Sign In To Chrono Luxe'}
          </button>

          {/* Toggle Register/Login */}
          <div className="text-center mt-4">
            <span className="text-xs text-neutral-400">
              {isRegistering ? 'Already have an account?' : 'New to Chrono Luxe?'}
            </span>{' '}
            <button
              id="auth-toggle-btn"
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering);
                setErrorMsg('');
              }}
              className="text-xs text-gold-400 font-semibold hover:underline hover:text-gold-300 focus:outline-none"
            >
              {isRegistering ? 'Sign In Here' : 'Create An Account Now'}
            </button>
          </div>
        </form>

        {/* Informative footer */}
        <div className="bg-neutral-900/50 p-4 border-t border-neutral-900 flex justify-between items-center text-[10px] text-neutral-500">
          <span>Secure Encrypted Portal</span>
          <span>© Chrono Luxe Co.</span>
        </div>
      </motion.div>
    </div>
  );
};
