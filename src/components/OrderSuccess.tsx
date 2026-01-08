import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, Package, Download, Mail, Smartphone, Gift, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const [confettiActive, setConfettiActive] = useState(true);

  const { orderNumber, total, items } = location.state || {
    orderNumber: 'NAR-2024-0000',
    total: 0,
    items: [],
  };

  useEffect(() => {
    if (!location.state) {
      navigate('/');
    }

    // Confetti effect
    setTimeout(() => setConfettiActive(false), 3000);
  }, [location.state, navigate]);

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 rounded-full bg-[#00FFA3]/20 flex items-center justify-center border-4 border-[#00FFA3]">
              <CheckCircle2 size={64} className="text-[#00FFA3]" />
            </div>
            {confettiActive && (
              <div className="absolute inset-0 flex items-center justify-center">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                    animate={{
                      opacity: 0,
                      scale: 0,
                      x: Math.random() * 200 - 100,
                      y: Math.random() * -200,
                    }}
                    transition={{ duration: 2, delay: i * 0.05 }}
                    className="absolute w-2 h-2 rounded-full bg-[#FFD700]"
                  />
                ))}
              </div>
            )}
          </div>

          <h1
            className="text-6xl mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            ¡Pedido Confirmado!
          </h1>

          <p className="text-xl text-gray-300 mb-2">
            Tu dragón guardián está en camino 🐉
          </p>
          <p className="text-[#FFD700] text-2xl mb-8">
            Pedido #{orderNumber}
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8 mb-8"
        >
          <h2
            className="text-3xl mb-6 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Detalles del Pedido
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-gray-400 text-sm mb-1">📦 Número de Pedido</p>
              <p className="text-white text-lg">{orderNumber}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">📅 Fecha</p>
              <p className="text-white text-lg">
                {new Date().toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">💳 Método de Pago</p>
              <p className="text-white text-lg">Visa ****1234</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">📦 Llegada Estimada</p>
              <p className="text-[#00FFA3] text-lg">
                {estimatedDelivery.toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'long',
                })}
              </p>
            </div>
          </div>

          <div className="border-t border-[#FFD700]/10 pt-6">
            {items.map((item: any) => (
              <div key={item.id} className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-[#000000] rounded-lg flex items-center justify-center">
                  <Package className="text-[#FFD700]" size={24} />
                </div>
                <div className="flex-1">
                  <p className="text-white">{item.name}</p>
                  <p className="text-gray-400 text-sm">Cantidad: {item.quantity}</p>
                </div>
                <p className="text-[#FFD700] text-lg">${item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#FFD700]/10 pt-6 space-y-2">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Envío:</span>
              <span className="text-[#00FFA3]">Gratis ✓</span>
            </div>
            <div className="flex justify-between text-xl pt-4 border-t border-[#FFD700]/10">
              <span className="text-white">TOTAL PAGADO:</span>
              <span className="text-[#FFD700]">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button className="flex-1 px-6 py-3 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-all flex items-center justify-center gap-2">
              <Download size={20} />
              Descargar Factura
            </button>
            <button className="flex-1 px-6 py-3 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-all flex items-center justify-center gap-2">
              <Mail size={20} />
              Reenviar Confirmación
            </button>
          </div>
        </motion.div>

        {/* Bonuses Unlocked */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-[#FFD700]/10 to-[#00FFA3]/10 border border-[#FFD700]/20 rounded-xl p-8 mb-8"
        >
          <h2
            className="text-3xl mb-6 text-[#FFD700] text-center"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            🎁 Bonificaciones Desbloqueadas
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#FFD700]/20 rounded-full flex items-center justify-center">
                  <Gift className="text-[#FFD700]" size={20} />
                </div>
                <p className="text-white">+500 NDH Tokens</p>
              </div>
              <p className="text-gray-400 text-sm">
                Añadidos automáticamente a tu wallet
              </p>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#00FFA3]/20 rounded-full flex items-center justify-center">
                  <Package className="text-[#00FFA3]" size={20} />
                </div>
                <p className="text-white">NFT Founder Badge</p>
              </div>
              <p className="text-gray-400 text-sm">
                Acuñado en tu wallet conectada
              </p>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#FFD700]/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-[#FFD700]" size={20} />
                </div>
                <p className="text-white">Tier "Dragon" Activado</p>
              </div>
              <p className="text-gray-400 text-sm">
                3% cashback en todas tus compras
              </p>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#00FFA3]/20 rounded-full flex items-center justify-center">
                  <Users className="text-[#00FFA3]" size={20} />
                </div>
                <p className="text-white">Acceso VIP Discord</p>
              </div>
              <p className="text-gray-400 text-sm">
                Canales exclusivos desbloqueados
              </p>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8 mb-8"
        >
          <h2
            className="text-3xl mb-6 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            📲 Próximos Pasos
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-[#000000] rounded-lg">
              <div className="w-8 h-8 rounded-full bg-[#FFD700] text-[#000000] flex items-center justify-center flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <p className="text-white mb-1">Confirmación enviada por email</p>
                <p className="text-gray-400 text-sm">
                  Revisa tu bandeja de entrada para los detalles completos
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#000000] rounded-lg">
              <div className="w-8 h-8 rounded-full bg-[#FFD700] text-[#000000] flex items-center justify-center flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <p className="text-white mb-1">Recibirás tracking en 24-48h</p>
                <p className="text-gray-400 text-sm">
                  Te notificaremos cuando tu pedido sea enviado
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#000000] rounded-lg">
              <div className="w-8 h-8 rounded-full bg-[#FFD700] text-[#000000] flex items-center justify-center flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <p className="text-white mb-2">Descarga la app para configurar tu Nari</p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all text-sm flex items-center gap-2">
                    <Smartphone size={16} />
                    iOS App
                  </button>
                  <button className="px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all text-sm flex items-center gap-2">
                    <Smartphone size={16} />
                    Android App
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="flex-1 px-8 py-4 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-all text-center"
          >
            ← Volver al Inicio
          </Link>
          <Link
            to={`/order-tracking/${orderNumber}`}
            className="flex-1 px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-center flex items-center justify-center gap-2"
          >
            Ver Seguimiento
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Help Section */}
        <div className="mt-8 p-6 bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-xl text-center">
          <p className="text-gray-300 mb-2">
            ¿Tienes alguna pregunta sobre tu pedido?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:support@nardiha.io"
              className="text-[#FFD700] hover:text-[#D4AF37] text-sm"
            >
              support@nardiha.io
            </a>
            <span className="text-gray-500">•</span>
            <a
              href="https://discord.gg/nardiha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FFD700] hover:text-[#D4AF37] text-sm"
            >
              Discord Support
            </a>
            <span className="text-gray-500">•</span>
            <button className="text-[#FFD700] hover:text-[#D4AF37] text-sm">
              Chat en Vivo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
