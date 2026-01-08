import { useState } from 'react';
import { X, Mail, Lock, Eye, EyeOff, Wallet, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';

interface AuthProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onAuthSuccess?: () => void;
}

export function Auth({ isOpen, onClose, initialMode = 'login', onAuthSuccess }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const getPasswordStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password);
  const strengthColors = ['🟥', '🟧', '🟨', '🟩'];
  const strengthLabels = ['Débil', 'Regular', 'Fuerte', 'Muy fuerte'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'register') {
      if (!acceptTerms) {
        toast.error('Debes aceptar los términos y condiciones');
        return;
      }
      if (password !== confirmPassword) {
        toast.error('Las contraseñas no coinciden');
        return;
      }
      if (passwordStrength < 2) {
        toast.error('La contraseña debe ser más fuerte');
        return;
      }

      // Simular registro
      toast.success('¡Cuenta creada!', {
        description: 'Revisa tu email para verificar tu cuenta',
      });
      
      setTimeout(() => {
        navigate('/email-verify');
        onClose();
      }, 1500);
    } else if (mode === 'login') {
      // Simular login
      toast.success('¡Bienvenido de vuelta!');
      onAuthSuccess?.();
      
      setTimeout(() => {
        onClose();
      }, 1000);
    } else if (mode === 'forgot') {
      toast.success('Email enviado', {
        description: 'Revisa tu bandeja de entrada',
      });
      setMode('login');
    }
  };

  const handleWalletConnect = (walletName: string) => {
    toast.info(`Conectando con ${walletName}...`, {
      description: 'Confirma la solicitud en tu wallet',
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl max-w-md w-full my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#FFD700]/10">
          <h2
            className="text-2xl text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            {mode === 'register' && 'Únete a Nardiha'}
            {mode === 'login' && 'Bienvenido de Vuelta'}
            {mode === 'forgot' && 'Recuperar Contraseña'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#FFD700]/10 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          {/* Wallet Connect Section */}
          {mode !== 'forgot' && (
            <>
              <div className="mb-4">
                <p className="text-gray-400 text-xs mb-3 text-center">
                  {mode === 'register' ? 'Crea tu cuenta con' : 'Inicia sesión con'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleWalletConnect('MetaMask')}
                    className="px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    🦊 MetaMask
                  </button>
                  <button
                    onClick={() => handleWalletConnect('Phantom')}
                    className="px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    👻 Phantom
                  </button>
                  <button
                    onClick={() => handleWalletConnect('Coinbase')}
                    className="px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    🔵 Coinbase
                  </button>
                  <button
                    onClick={() => handleWalletConnect('WalletConnect')}
                    className="px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/50 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    ⚡ WalletConnect
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 h-px bg-[#FFD700]/20"></div>
                <span className="text-gray-500 text-xs">
                  {mode === 'register' ? 'o continúa con' : 'o inicia sesión'}
                </span>
                <div className="flex-1 h-px bg-[#FFD700]/20"></div>
              </div>
            </>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Email */}
            <div>
              <label className="block text-gray-300 mb-1 text-xs">
                📧 Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white text-sm"
                placeholder="tu@email.com"
                required
              />
            </div>

            {/* Password */}
            {mode !== 'forgot' && (
              <div>
                <label className="block text-gray-300 mb-1 text-xs">
                  🔒 Contraseña
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white pr-10 text-sm"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FFD700]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Password Strength */}
                {mode === 'register' && password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded ${
                            i < passwordStrength ? 'bg-[#00FFA3]' : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-400">
                      {strengthColors[passwordStrength - 1]} {strengthLabels[passwordStrength - 1]}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Confirm Password */}
            {mode === 'register' && (
              <div>
                <label className="block text-gray-300 mb-1 text-xs">
                  🔒 Confirmar Contraseña
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white text-sm"
                  placeholder="••••••••"
                  required
                />
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-[#FF3B30] text-xs mt-1">
                    Las contraseñas no coinciden
                  </p>
                )}
              </div>
            )}

            {/* Remember Me / Accept Terms */}
            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                  />
                  Recordarme
                </label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-sm text-[#FFD700] hover:text-[#D4AF37]"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            {mode === 'register' && (
              <label className="flex items-start gap-2 text-sm text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                />
                <span>
                  Acepto los{' '}
                  <a href="#" className="text-[#FFD700] hover:underline">
                    términos y condiciones
                  </a>{' '}
                  y la{' '}
                  <a href="#" className="text-[#FFD700] hover:underline">
                    política de privacidad
                  </a>
                </span>
              </label>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-sm font-semibold"
            >
              {mode === 'register' && 'Crear Cuenta'}
              {mode === 'login' && 'Iniciar Sesión'}
              {mode === 'forgot' && 'Enviar Enlace'}
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-4 text-center text-xs">
            {mode === 'register' && (
              <p className="text-gray-400">
                ¿Ya tienes cuenta?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-[#FFD700] hover:underline"
                >
                  Inicia sesión
                </button>
              </p>
            )}
            {mode === 'login' && (
              <p className="text-gray-400">
                ¿No tienes cuenta?{' '}
                <button
                  onClick={() => setMode('register')}
                  className="text-[#FFD700] hover:underline"
                >
                  Regístrate
                </button>
              </p>
            )}
            {mode === 'forgot' && (
              <p className="text-gray-400">
                <button
                  onClick={() => setMode('login')}
                  className="text-[#FFD700] hover:underline"
                >
                  ← Volver al login
                </button>
              </p>
            )}
          </div>

          {/* Forgot Password Help */}
          {mode === 'forgot' && (
            <div className="mt-4 p-3 bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-lg">
              <p className="text-xs text-gray-300">
                Introduce tu email y te enviaremos un enlace para resetear tu contraseña.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
