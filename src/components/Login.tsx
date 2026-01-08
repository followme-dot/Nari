import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Wallet } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast.success('Welcome back!');
    
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  const handleWalletConnect = (walletName: string) => {
    toast.info(`Connecting with ${walletName}...`, {
      description: 'Confirm the request in your wallet',
    });
    
    setTimeout(() => {
      toast.success('Wallet connected!');
      navigate('/dashboard');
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
            Welcome Back
          </h1>
          <p className="text-gray-400">
            Sign in to your Nardiha account
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
          {/* Wallet Connect Section */}
          <div className="mb-6">
            <p className="text-gray-400 text-sm mb-4 text-center">
              Sign in with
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
            <span className="text-gray-500 text-sm">or sign in with email</span>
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
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#FFD700]/20 bg-[#000000] text-[#FFD700] focus:ring-[#FFD700]/50"
                />
                Remember me
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-[#FFD700] hover:text-[#D4AF37]"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform font-semibold"
            >
              Sign In
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-400">Don't have an account? </span>
            <Link
              to="/register"
              className="text-[#FFD700] hover:text-[#D4AF37]"
            >
              Create Account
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
