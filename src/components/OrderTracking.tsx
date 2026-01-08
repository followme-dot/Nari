import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle2, MapPin, Calendar, ExternalLink, Bell, ArrowRight, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function OrderTracking() {
  const { orderId } = useParams();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Simulated order data
  const orderData = {
    orderNumber: orderId || 'NAR-2024-3847',
    status: 'in_transit', // confirmed, shipped, in_transit, delivered
    estimatedDelivery: '20 Dic, 2024',
    carrier: 'DHL Express',
    trackingNumber: '1234567890',
    product: {
      name: 'Nari Guardian - Serie 1 #3847',
      edition: 'Edición Fundadores',
      price: 2499,
    },
    timeline: [
      {
        status: 'confirmed',
        title: 'Pedido confirmado',
        description: 'Tu pedido ha sido procesado exitosamente',
        date: '15 Dic, 14:32',
        completed: true,
      },
      {
        status: 'label_created',
        title: 'Etiqueta creada',
        description: 'Preparando tu pedido para envío',
        date: '15 Dic, 16:00',
        completed: true,
      },
      {
        status: 'picked_up',
        title: 'Recogido por transportista',
        description: 'DHL ha recogido tu paquete',
        date: '16 Dic, 09:15',
        completed: true,
      },
      {
        status: 'sorting',
        title: 'En centro de clasificación',
        description: 'Tu paquete está siendo procesado',
        date: '16 Dic, 18:30',
        completed: true,
      },
      {
        status: 'in_transit',
        title: 'En tránsito',
        description: 'Madrid, Centro de distribución',
        date: '17 Dic, 10:42',
        completed: true,
        current: true,
      },
      {
        status: 'out_for_delivery',
        title: 'En reparto',
        description: 'Tu pedido saldrá para entrega',
        date: '20 Dic, --:--',
        completed: false,
      },
      {
        status: 'delivered',
        title: 'Entregado',
        description: 'Tu Nari ha llegado',
        date: '20 Dic, --:--',
        completed: false,
      },
    ],
  };

  const handleEnableNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
    toast.success(
      notificationsEnabled
        ? 'Notificaciones desactivadas'
        : 'Notificaciones activadas',
      {
        description: notificationsEnabled
          ? 'Ya no recibirás actualizaciones'
          : 'Te avisaremos de cada cambio',
      }
    );
  };

  const currentStepIndex = orderData.timeline.findIndex((step) => step.current);
  const progress = ((currentStepIndex + 1) / orderData.timeline.length) * 100;

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-[#FFD700] hover:text-[#D4AF37] mb-4"
          >
            <ChevronLeft size={20} />
            Volver a Pedidos
          </Link>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1
                className="text-5xl text-[#FFD700] mb-2"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Seguimiento de Pedido
              </h1>
              <p className="text-gray-400">#{orderData.orderNumber}</p>
            </div>
            <button
              onClick={handleEnableNotifications}
              className={`px-6 py-3 rounded-lg border-2 transition-all flex items-center gap-2 ${
                notificationsEnabled
                  ? 'border-[#00FFA3] bg-[#00FFA3]/10 text-[#00FFA3]'
                  : 'border-[#FFD700]/30 text-[#FFD700] hover:bg-[#FFD700]/10'
              }`}
            >
              <Bell size={20} />
              {notificationsEnabled ? 'Notificaciones ON' : 'Notificarme'}
            </button>
          </div>
        </div>

        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#FFD700]/10 to-[#00FFA3]/10 border border-[#FFD700]/20 rounded-xl p-8 mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-[#00FFA3]/20 rounded-full flex items-center justify-center">
              <Truck className="text-[#00FFA3]" size={32} />
            </div>
            <div>
              <h2
                className="text-3xl text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Estado Actual: EN TRÁNSITO
              </h2>
              <p className="text-gray-300">Tu Nari está en camino a ti</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="w-full h-3 bg-[#0D0B1A] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#FFD700] to-[#00FFA3]"
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-400">
              <span>Confirmado</span>
              <span>{Math.round(progress)}% completado</span>
              <span>Entregado</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <Calendar size={16} />
                <span className="text-sm">Última Actualización</span>
              </div>
              <p className="text-white text-lg">17 Dic, 10:42</p>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <MapPin size={16} />
                <span className="text-sm">Ubicación Actual</span>
              </div>
              <p className="text-white text-lg">Madrid, España</p>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <Package size={16} />
                <span className="text-sm">Llegada Estimada</span>
              </div>
              <p className="text-[#00FFA3] text-lg">{orderData.estimatedDelivery}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg p-4">
            <div>
              <p className="text-gray-400 text-sm mb-1">Transportista</p>
              <p className="text-white text-lg">{orderData.carrier}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Número de Tracking</p>
              <p className="text-white text-lg">{orderData.trackingNumber}</p>
            </div>
            <a
              href={`https://www.dhl.com/tracking/${orderData.trackingNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all flex items-center gap-2"
            >
              Ver en DHL
              <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8">
              <h2
                className="text-3xl mb-8 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Historial de Envío
              </h2>

              <div className="space-y-6">
                {orderData.timeline.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="flex gap-4">
                      {/* Timeline Line */}
                      {index < orderData.timeline.length - 1 && (
                        <div className="absolute left-4 top-12 w-0.5 h-full bg-[#FFD700]/20" />
                      )}

                      {/* Icon */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                          step.completed
                            ? step.current
                              ? 'bg-[#00FFA3] ring-4 ring-[#00FFA3]/20'
                              : 'bg-[#FFD700]'
                            : 'bg-[#0D0B1A] border-2 border-[#FFD700]/30'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 size={16} className="text-[#000000]" />
                        ) : (
                          <div className="w-2 h-2 bg-gray-600 rounded-full" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-8">
                        <div className="flex items-start justify-between mb-2">
                          <h3
                            className={`text-lg ${
                              step.completed ? 'text-white' : 'text-gray-500'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <span
                            className={`text-sm ${
                              step.completed ? 'text-gray-400' : 'text-gray-600'
                            }`}
                          >
                            {step.date}
                          </span>
                        </div>
                        <p
                          className={`text-sm ${
                            step.completed ? 'text-gray-400' : 'text-gray-600'
                          }`}
                        >
                          {step.description}
                        </p>
                        {step.current && (
                          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[#00FFA3]/20 border border-[#00FFA3]/50 rounded-full text-[#00FFA3] text-sm">
                            <div className="w-2 h-2 bg-[#00FFA3] rounded-full animate-pulse" />
                            En Progreso
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Product Card */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h3
                className="text-2xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Tu Nari
              </h3>

              <div className="bg-[#000000] rounded-lg p-4 mb-6">
                <div className="aspect-square bg-gradient-to-br from-[#FFD700]/20 to-[#00FFA3]/20 rounded-lg flex items-center justify-center mb-4">
                  <Package size={64} className="text-[#FFD700]" />
                </div>
              </div>

              <h4 className="text-white text-lg mb-2">{orderData.product.name}</h4>
              <p className="text-gray-400 text-sm mb-4">{orderData.product.edition}</p>
              <p className="text-[#FFD700] text-2xl mb-6">
                ${orderData.product.price.toLocaleString()}
              </p>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle2 size={16} className="text-[#00FFA3]" />
                  <span>Garantía de 2 años</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle2 size={16} className="text-[#00FFA3]" />
                  <span>Devolución en 30 días</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle2 size={16} className="text-[#00FFA3]" />
                  <span>Soporte 24/7</span>
                </div>
              </div>
            </div>

            {/* Preparation Tips */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h3
                className="text-2xl mb-4 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Prepara la Llegada
              </h3>

              <p className="text-gray-400 text-sm mb-4">
                Mientras esperas, descarga la app Nardiha:
              </p>

              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all flex items-center justify-center gap-2">
                  <span>📱</span>
                  iOS App Store
                </button>
                <button className="w-full px-4 py-3 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all flex items-center justify-center gap-2">
                  <span>🤖</span>
                  Google Play
                </button>
              </div>
            </div>

            {/* Help */}
            <div className="bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-xl p-6">
              <h3 className="text-white mb-2">¿Necesitas ayuda?</h3>
              <p className="text-gray-400 text-sm mb-4">
                Nuestro equipo está aquí para ti
              </p>
              <button className="w-full px-4 py-3 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Contactar Soporte
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
