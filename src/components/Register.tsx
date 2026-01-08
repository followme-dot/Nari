import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const navigate = useNavigate();

  const getPasswordStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password);
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!acceptTerms) {
      toast.error('You must accept the terms and conditions');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (passwordStrength < 2) {
      toast.error('Password must be stronger');
      return;
    }

    toast.success('Account created!', {
      description: 'Check your email to verify your account',
    });
    
    setTimeout(() => {
      navigate('/email-verify');
    }, 1500);
  };

  const handleWalletConnect = (walletName: string) => {
    toast.info(`Connecting with ${walletName}...`, {
      description: 'Confirm the request in your wallet',
    });
    
    setTimeout(() => {
      toast.success('Account created!', {
        description: 'Check your email to verify your account',
      });
      navigate('/email-verify');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#000000] pt-20 pb-12 px-4">
      <div className="container mx-auto max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className="text-5xl text-[#FFD700] mb-3"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Join Nardiha
          </h1>
          <p className="text-gray-400">
            Create your account and start your journey
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
          {/* Wallet Connect Section */}
          <div className="mb-6">
            <p className="text-gray-400 text-sm mb-4 text-center">
              Create account with
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleWalletConnect('MetaMask')}
                className="px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-sm flex items-center justify-center gap-2"
              >
                🦊 MetaMask
              </button>
              <button
                onClick={() => handleWalletConnect('Phantom')}
                className="px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-sm flex items-center justify-center gap-2"
              >
                👻 Phantom
              </button>
              <button
                onClick={() => handleWalletConnect('Coinbase')}
                className="px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-sm flex items-center justify-center gap-2"
              >
                🔵 Coinbase
              </button>
              <button
                onClick={() => handleWalletConnect('WalletConnect')}
                className="px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-sm flex items-center justify-center gap-2"
              >
                ⚡ WalletConnect
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[#FFD700]/20"></div>
            <span className="text-gray-500 text-sm">or continue with</span>
            <div className="flex-1 h-px bg-[#FFD700]/20"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-gray-300 mb-2 text-sm">
                📧 Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                placeholder="your@email.com"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-300 mb-2 text-sm">
                🔒 Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white pr-12"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FFD700]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              
              {/* Password Strength */}
              {password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded ${
                          i < passwordStrength ? strengthColors[passwordStrength - 1] : 'bg-gray-700'
                        }`}
                      ></div>
                    ))}
                  </div>
                  {passwordStrength > 0 && (
                    <p className="text-xs text-gray-400">
                      Password strength: {strengthLabels[passwordStrength - 1]}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-300 mb-2 text-sm">
                🔒 Confirm Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                placeholder="••••••••"
                required
              />
              {confirmPassword && password !== confirmPassword && (
                <p className="text-[#FF3B30] text-xs mt-1">
                  Passwords do not match
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <label className="flex items-start gap-2 text-sm text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] text-[#FFD700] focus:ring-[#FFD700]/50"
              />
              <span>
                I accept the{' '}
                <Link to="/terms" className="text-[#FFD700] hover:text-[#D4AF37]">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-[#FFD700] hover:text-[#D4AF37]">
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform font-semibold"
            >
              Create Account
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-400">Already have an account? </span>
            <Link
              to="/login"
              className="text-[#FFD700] hover:text-[#D4AF37]"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-gray-400 hover:text-[#FFD700] text-sm"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
