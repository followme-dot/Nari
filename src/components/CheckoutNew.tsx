import { useState } from 'react';
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ChevronLeft,
  MapPin,
  CreditCard,
  Wallet,
  Check,
  Lock,
  Package,
  Truck,
  QrCode,
  Copy,
  ExternalLink,
} from 'lucide-react';

export default function CheckoutNew() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Processing
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto' | 'other'>('card');
  const [selectedCrypto, setSelectedCrypto] = useState('btc');
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [cryptoPaymentStatus, setCryptoPaymentStatus] = useState<'waiting' | 'detected' | 'confirmed'>('waiting');

  // Form states
  const [shippingData, setShippingData] = useState({
    email: 'usuario@ejemplo.com',
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'España',
    state: 'Madrid',
    phone: '',
    saveAddress: true,
    differentBilling: false,
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    saveCard: true,
    billingAddress: 'same',
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = totalPrice;
  const shipping = shippingMethod === 'standard' ? 0 : shippingMethod === 'express' ? 25 : 45;
  const taxRate = 0.21; // 21% VAT (ejemplo España)
  const taxes = (subtotal + shipping) * taxRate;
  const total = subtotal + shipping + taxes;

  const cryptoRates: Record<string, { symbol: string; rate: number; name: string }> = {
    btc: { symbol: '₿', rate: 0.000025, name: 'Bitcoin' },
    eth: { symbol: 'Ξ', rate: 0.00105, name: 'Ethereum' },
    bnb: { symbol: '⬡', rate: 0.0041, name: 'BNB' },
    sol: { symbol: '◎', rate: 0.0216, name: 'Solana' },
    usdc: { symbol: '💧', rate: 1, name: 'USDC' },
  };

  const cryptoAmount = (total * cryptoRates[selectedCrypto].rate).toFixed(8);
  const cryptoAddress = `${selectedCrypto}1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh`;

  const handleContinueToPayment = () => {
    if (!shippingData.fullName || !shippingData.address || !shippingData.city) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }
    setStep(2);
  };

  const handleProcessPayment = () => {
    if (paymentMethod === 'card') {
      if (!paymentData.cardNumber || !paymentData.cardName || !paymentData.cardExpiry || !paymentData.cardCvv) {
        toast.error('Por favor completa los datos de tu tarjeta');
        return;
      }
    }
    
    setStep(3);
    
    if (paymentMethod === 'crypto') {
      // Simular detección de pago cripto
      setTimeout(() => {
        setCryptoPaymentStatus('detected');
        toast.success('Pago detectado', {
          description: 'Esperando confirmaciones...',
        });
      }, 5000);

      setTimeout(() => {
        setCryptoPaymentStatus('confirmed');
        handleOrderComplete();
      }, 10000);
    } else {
      // Simular procesamiento de pago con tarjeta
      setTimeout(() => {
        handleOrderComplete();
      }, 3000);
    }
  };

  const handleOrderComplete = () => {
    const orderNum = `NAR-2024-${Math.floor(1000 + Math.random() * 9000)}`;
    clearCart();
    navigate('/order-success', { state: { orderNumber: orderNum, total, items } });
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(cryptoAddress);
    toast.success('Dirección copiada');
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (step > 1) setStep(step - 1);
                else navigate('/cart');
              }}
              className="p-2 hover:bg-[#FFD700]/10 rounded-lg transition-colors"
            >
              <ChevronLeft className="text-[#FFD700]" size={24} />
            </button>
            <h1
              className="text-4xl text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Checkout Seguro
            </h1>
          </div>
          <div className="flex items-center gap-2 text-[#00FFA3]">
            <Lock size={20} />
            <span className="text-sm">Pago Encriptado</span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4">
            {[
              { num: 1, label: 'Envío' },
              { num: 2, label: 'Pago' },
              { num: 3, label: 'Confirmar' },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      step >= s.num
                        ? 'bg-[#FFD700] border-[#FFD700] text-[#000000]'
                        : 'bg-[#000000] border-[#FFD700]/30 text-gray-500'
                    }`}
                  >
                    {step > s.num ? <Check size={24} /> : s.num}
                  </div>
                  <span
                    className={`text-sm mt-2 ${
                      step >= s.num ? 'text-[#FFD700]' : 'text-gray-500'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < 2 && (
                  <div
                    className={`w-24 h-1 mx-4 ${
                      step > s.num ? 'bg-[#FFD700]' : 'bg-[#FFD700]/30'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* STEP 1: SHIPPING */}
            {step === 1 && (
              <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="text-[#FFD700]" size={24} />
                  <h2
                    className="text-3xl text-[#FFD700]"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    Dirección de Envío
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">
                      📧 Email
                    </label>
                    <input
                      type="email"
                      value={shippingData.email}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">
                      🏠 Nombre Completo *
                    </label>
                    <input
                      type="text"
                      value={shippingData.fullName}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">
                      📍 Dirección *
                    </label>
                    <input
                      type="text"
                      value={shippingData.address}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, address: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                      placeholder="Calle Mayor 123, 3B"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        🏙️ Ciudad *
                      </label>
                      <input
                        type="text"
                        value={shippingData.city}
                        onChange={(e) =>
                          setShippingData({ ...shippingData, city: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                        placeholder="Madrid"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        📮 Código Postal *
                      </label>
                      <input
                        type="text"
                        value={shippingData.postalCode}
                        onChange={(e) =>
                          setShippingData({ ...shippingData, postalCode: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                        placeholder="28013"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        🌍 País
                      </label>
                      <select
                        value={shippingData.country}
                        onChange={(e) =>
                          setShippingData({ ...shippingData, country: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                      >
                        <option value="España">España</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="France">France</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        🏛️ Estado/Provincia
                      </label>
                      <input
                        type="text"
                        value={shippingData.state}
                        onChange={(e) =>
                          setShippingData({ ...shippingData, state: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                        placeholder="Madrid"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">
                      📱 Teléfono
                    </label>
                    <input
                      type="tel"
                      value={shippingData.phone}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                      placeholder="+34 123 456 789"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shippingData.saveAddress}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, saveAddress: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                    />
                    Guardar para futuros pedidos
                  </label>
                </div>

                {/* Shipping Method */}
                <div className="mt-8 pt-8 border-t border-[#FFD700]/10">
                  <h3
                    className="text-2xl mb-4 text-[#FFD700]"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    Método de Envío
                  </h3>

                  <div className="space-y-3">
                    {[
                      { id: 'standard', label: 'Standard (5-7 días)', price: 'Gratis', icon: '📦' },
                      { id: 'express', label: 'Express (2-3 días)', price: '$25', icon: '⚡' },
                      { id: 'premium', label: 'Premium (1-2 días)', price: '$45', icon: '🚀' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          shippingMethod === method.id
                            ? 'border-[#FFD700] bg-[#FFD700]/10'
                            : 'border-[#FFD700]/20 bg-[#000000] hover:border-[#FFD700]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={shippingMethod === method.id}
                            onChange={(e) => setShippingMethod(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className="text-2xl">{method.icon}</span>
                          <span className="text-white">{method.label}</span>
                        </div>
                        <span className="text-[#FFD700]">{method.price}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleContinueToPayment}
                  className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
                >
                  Continuar al Pago →
                </button>
              </div>
            )}

            {/* STEP 2: PAYMENT */}
            {step === 2 && (
              <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Wallet className="text-[#FFD700]" size={24} />
                  <h2
                    className="text-3xl text-[#FFD700]"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    Método de Pago
                  </h2>
                </div>

                {/* Payment Method Tabs */}
                <div className="flex gap-2 mb-6">
                  {[
                    { id: 'card', label: '💳 Tarjeta', icon: CreditCard },
                    { id: 'crypto', label: '🪙 Cripto', icon: Wallet },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as any)}
                      className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                        paymentMethod === method.id
                          ? 'border-[#FFD700] bg-[#FFD700]/10 text-[#FFD700]'
                          : 'border-[#FFD700]/20 bg-[#000000] text-gray-400 hover:border-[#FFD700]/50'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>

                {/* Card Payment */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        💳 Número de Tarjeta
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={paymentData.cardNumber}
                          onChange={(e) =>
                            setPaymentData({ ...paymentData, cardNumber: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                          Visa/MC/Amex
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        👤 Nombre en la Tarjeta
                      </label>
                      <input
                        type="text"
                        value={paymentData.cardName}
                        onChange={(e) =>
                          setPaymentData({ ...paymentData, cardName: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                        placeholder="JUAN PEREZ"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 mb-2 text-sm">
                          📅 Expiración
                        </label>
                        <input
                          type="text"
                          value={paymentData.cardExpiry}
                          onChange={(e) =>
                            setPaymentData({ ...paymentData, cardExpiry: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 mb-2 text-sm">
                          🔐 CVV
                        </label>
                        <input
                          type="text"
                          value={paymentData.cardCvv}
                          onChange={(e) =>
                            setPaymentData({ ...paymentData, cardCvv: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={paymentData.saveCard}
                        onChange={(e) =>
                          setPaymentData({ ...paymentData, saveCard: e.target.checked })
                        }
                        className="w-4 h-4 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                      />
                      Guardar tarjeta para futuras compras
                    </label>

                    <div className="mt-6 p-4 bg-[#00FFA3]/10 border border-[#00FFA3]/20 rounded-lg flex items-center gap-3">
                      <Lock className="text-[#00FFA3]" size={20} />
                      <p className="text-sm text-gray-300">
                        Pago 100% seguro y encriptado con SSL
                      </p>
                    </div>
                  </div>
                )}

                {/* Crypto Payment */}
                {paymentMethod === 'crypto' && (
                  <div className="space-y-4">
                    <p className="text-gray-400 text-sm">
                      Selecciona tu criptomoneda preferida:
                    </p>

                    <div className="grid grid-cols-5 gap-3">
                      {Object.entries(cryptoRates).map(([key, crypto]) => (
                        <button
                          key={key}
                          onClick={() => setSelectedCrypto(key)}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            selectedCrypto === key
                              ? 'border-[#FFD700] bg-[#FFD700]/10'
                              : 'border-[#FFD700]/20 bg-[#000000] hover:border-[#FFD700]/50'
                          }`}
                        >
                          <div className="text-2xl mb-1">{crypto.symbol}</div>
                          <div className="text-xs text-gray-400">{key.toUpperCase()}</div>
                        </button>
                      ))}
                    </div>

                    <div className="p-6 bg-[#000000] border border-[#FFD700]/20 rounded-xl">
                      <p className="text-gray-400 text-sm mb-2">Monto a pagar:</p>
                      <p className="text-3xl text-[#FFD700] mb-1">
                        {cryptoAmount} {cryptoRates[selectedCrypto].name}
                      </p>
                      <p className="text-gray-500 text-sm">≈ ${total.toFixed(2)} USD</p>
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-2 text-sm">
                        Red:
                      </label>
                      <select className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white">
                        <option>{cryptoRates[selectedCrypto].name} Mainnet</option>
                      </select>
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm mb-2">
                        📋 Envía exactamente esta cantidad a:
                      </p>
                      <div className="p-4 bg-[#000000] border border-[#FFD700]/20 rounded-lg">
                        <p className="text-white break-all mb-3 font-mono text-sm">
                          {cryptoAddress}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={handleCopyAddress}
                            className="flex-1 px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all flex items-center justify-center gap-2"
                          >
                            <Copy size={16} />
                            Copiar
                          </button>
                          <button className="px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all flex items-center gap-2">
                            <QrCode size={16} />
                            QR
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-[#FF3B30]/10 border border-[#FF3B30]/20 rounded-lg">
                      <p className="text-[#FF3B30] text-sm">
                        ⚠️ Envía SOLO {cryptoRates[selectedCrypto].name} a esta dirección. Otras monedas se perderán.
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="px-8 py-4 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-all"
                  >
                    ← Volver
                  </button>
                  <button
                    onClick={handleProcessPayment}
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
                  >
                    Realizar Pedido →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: PROCESSING */}
            {step === 3 && (
              <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8 text-center">
                {paymentMethod === 'crypto' ? (
                  <>
                    <div className="w-20 h-20 mx-auto mb-6 bg-[#FFD700]/20 rounded-full flex items-center justify-center">
                      <Wallet size={40} className="text-[#FFD700]" />
                    </div>

                    {cryptoPaymentStatus === 'waiting' && (
                      <>
                        <h2
                          className="text-3xl mb-4 text-[#FFD700]"
                          style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                        >
                          Esperando Pago
                        </h2>
                        <p className="text-gray-400 mb-6">
                          Esperando confirmación en la blockchain...
                        </p>
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#FFD700]/20 border-t-[#FFD700]"></div>
                      </>
                    )}

                    {cryptoPaymentStatus === 'detected' && (
                      <>
                        <h2
                          className="text-3xl mb-4 text-[#00FFA3]"
                          style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                        >
                          Pago Detectado
                        </h2>
                        <p className="text-gray-400 mb-6">
                          Esperando 1/3 confirmaciones...
                        </p>
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#00FFA3]/20 border-t-[#00FFA3]"></div>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 mx-auto mb-6 bg-[#FFD700]/20 rounded-full flex items-center justify-center">
                      <CreditCard size={40} className="text-[#FFD700]" />
                    </div>
                    <h2
                      className="text-3xl mb-4 text-[#FFD700]"
                      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      Procesando Pago
                    </h2>
                    <p className="text-gray-400 mb-6">
                      Confirmando tu transacción de forma segura...
                    </p>
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#FFD700]/20 border-t-[#FFD700]"></div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 sticky top-24">
              <h3
                className="text-2xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Resumen del Pedido
              </h3>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-[#000000] rounded-lg flex items-center justify-center">
                      <Package className="text-[#FFD700]" size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white mb-1">{item.name}</p>
                      <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-[#FFD700]">${item.price.toLocaleString()}</p>
                  </div>
                ))}
              </div>

              {step >= 1 && shippingData.address && (
                <div className="mb-6 pb-6 border-b border-[#FFD700]/10">
                  <p className="text-gray-400 text-sm mb-2">Envío a:</p>
                  <p className="text-white text-sm">{shippingData.fullName}</p>
                  <p className="text-gray-400 text-sm">{shippingData.address}</p>
                  <p className="text-gray-400 text-sm">
                    {shippingData.city}, {shippingData.postalCode}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#00FFA3]">
                    <Truck size={16} />
                    <span>
                      {shippingMethod === 'standard'
                        ? 'Standard (5-7 días)'
                        : shippingMethod === 'express'
                        ? 'Express (2-3 días)'
                        : 'Premium (1-2 días)'}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal:</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Envío:</span>
                  <span className={shipping === 0 ? 'text-[#00FFA3]' : ''}>
                    {shipping === 0 ? 'Gratis ✓' : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Impuestos (21%):</span>
                  <span>${taxes.toFixed(2)}</span>
                </div>
                <div className="border-t border-[#FFD700]/20 pt-3 flex justify-between">
                  <span className="text-xl text-white">TOTAL:</span>
                  <span className="text-xl text-[#FFD700]">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-[#00FFA3]" />
                  <span>Envío gratis</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-[#00FFA3]" />
                  <span>Devolución en 30 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-[#00FFA3]" />
                  <span>Garantía de 2 años</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-[#00FFA3]" />
                  <span>Soporte 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
