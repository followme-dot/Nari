import { useState } from 'react';
import { Mail, CheckCircle2, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function EmailVerify() {
  const [isVerified, setIsVerified] = useState(false);
  const [email] = useState('usuario@ejemplo.com'); // En producción vendría del estado de auth
  const navigate = useNavigate();

  const handleResend = () => {
    toast.success('Email reenviado', {
      description: 'Revisa tu bandeja de entrada',
    });
  };

  const handleVerify = () => {
    // Simular verificación
    setIsVerified(true);
    toast.success('¡Email verificado!');
  };

  const handleContinue = () => {
    navigate('/onboarding');
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8 text-center">
            {/* Success Animation */}
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto bg-[#00FFA3]/20 rounded-full flex items-center justify-center border-2 border-[#00FFA3]">
                <CheckCircle2 size={48} className="text-[#00FFA3]" />
              </div>
            </div>

            <h1
              className="text-4xl mb-4 text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Email Verificado
            </h1>

            <p className="text-gray-300 mb-8">
              ¡Perfecto! Tu cuenta está activada.
              <br />
              Ahora vamos a personalizar tu experiencia Nardiha.
            </p>

            <button
              onClick={handleContinue}
              className="w-full px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform mb-4"
            >
              Continuar al Onboarding
            </button>

            <button
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-[#FFD700] text-sm"
            >
              o saltarlo por ahora
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8 text-center">
          {/* Mail Icon */}
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto bg-[#FFD700]/20 rounded-full flex items-center justify-center">
              <Mail size={48} className="text-[#FFD700]" />
            </div>
          </div>

          <h1
            className="text-4xl mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Verifica tu Email
          </h1>

          <p className="text-gray-300 mb-2">
            Te hemos enviado un email a:
          </p>

          <p className="text-[#FFD700] text-lg mb-6">{email}</p>

          <p className="text-gray-400 mb-8">
            Haz click en el enlace para activar tu cuenta y empezar tu viaje con Nardiha.
          </p>

          {/* Demo Button - En producción esto vendría del email */}
          <button
            onClick={handleVerify}
            className="w-full px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform mb-4"
          >
            Simular Verificación ✓
          </button>

          <div className="space-y-3">
            <p className="text-gray-500 text-sm">¿No lo recibiste?</p>
            <button
              onClick={handleResend}
              className="flex items-center gap-2 text-[#FFD700] hover:text-[#D4AF37] mx-auto"
            >
              <RefreshCw size={16} />
              Reenviar email
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-[#FFD700]/10">
            <button
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-[#FFD700] text-sm"
            >
              Cambiar email
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-lg">
          <p className="text-sm text-gray-300">
            💡 El enlace de verificación expira en 24 horas. Si no ves el email, revisa tu carpeta de spam.
          </p>
        </div>
      </div>
    </div>
  );
}
