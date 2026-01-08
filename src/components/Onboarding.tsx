import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [selectedCryptos, setSelectedCryptos] = useState<string[]>([]);
  const [selectedGoal, setSelectedGoal] = useState('');
  const [notifications, setNotifications] = useState({
    market: true,
    price: true,
    cashback: true,
    events: true,
    newsletter: false,
  });
  const navigate = useNavigate();

  const cryptos = [
    { id: 'btc', name: 'Bitcoin', symbol: '₿' },
    { id: 'eth', name: 'Ethereum', symbol: 'Ξ' },
    { id: 'usdc', name: 'USDC', symbol: '💧' },
    { id: 'sol', name: 'Solana', symbol: '◎' },
    { id: 'usdt', name: 'USDT', symbol: '₮' },
    { id: 'matic', name: 'Polygon', symbol: '⬡' },
    { id: 'bnb', name: 'BNB', symbol: '⬡' },
    { id: 'ada', name: 'Cardano', symbol: '₳' },
  ];

  const goals = [
    { id: 'spend', label: 'Gastar mis cripto fácilmente', icon: '💳' },
    { id: 'cashback', label: 'Ganar cashback en tokens', icon: '💰' },
    { id: 'collect', label: 'Coleccionar Nari (NFT + físico)', icon: '🐉' },
    { id: 'community', label: 'Unirme a la comunidad Web3', icon: '👥' },
    { id: 'all', label: 'Todo lo anterior', icon: '✨' },
  ];

  const toggleCrypto = (cryptoId: string) => {
    setSelectedCryptos(prev =>
      prev.includes(cryptoId)
        ? prev.filter(id => id !== cryptoId)
        : [...prev, cryptoId]
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  const handleFinish = () => {
    toast.success('¡Configuración completada!', {
      description: 'Bienvenido a Nardiha',
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all ${
                  i <= step ? 'bg-[#FFD700]' : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm">
            Paso {step} de 3
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8">
          {/* Step 1: Crypto Preferences */}
          {step === 1 && (
            <div>
              <h2
                className="text-4xl mb-4 text-[#FFD700] text-center"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                ¿Qué criptos te interesan?
              </h2>
              <p className="text-gray-400 text-center mb-8">
                Selecciona tus favoritas para personalizar tu experiencia
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {cryptos.map((crypto) => (
                  <button
                    key={crypto.id}
                    onClick={() => toggleCrypto(crypto.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedCryptos.includes(crypto.id)
                        ? 'border-[#FFD700] bg-[#FFD700]/10'
                        : 'border-[#FFD700]/20 bg-[#000000] hover:border-[#FFD700]/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{crypto.symbol}</div>
                    <div className="text-sm text-gray-300">{crypto.name}</div>
                    {selectedCryptos.includes(crypto.id) && (
                      <Check className="text-[#FFD700] mx-auto mt-2" size={20} />
                    )}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-gray-400 mb-2 text-sm">
                  ¿Otra cripto?
                </label>
                <input
                  type="text"
                  placeholder="Escribe el nombre..."
                  className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                />
              </div>
            </div>
          )}

          {/* Step 2: Goal Selection */}
          {step === 2 && (
            <div>
              <h2
                className="text-4xl mb-4 text-[#FFD700] text-center"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                ¿Qué buscas en Nardiha?
              </h2>
              <p className="text-gray-400 text-center mb-8">
                Cuéntanos tu objetivo principal
              </p>

              <div className="space-y-4">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center gap-4 ${
                      selectedGoal === goal.id
                        ? 'border-[#FFD700] bg-[#FFD700]/10'
                        : 'border-[#FFD700]/20 bg-[#000000] hover:border-[#FFD700]/50'
                    }`}
                  >
                    <span className="text-3xl">{goal.icon}</span>
                    <span className="text-gray-300 flex-1">{goal.label}</span>
                    {selectedGoal === goal.id && (
                      <div className="w-6 h-6 rounded-full bg-[#FFD700] flex items-center justify-center">
                        <Check size={16} className="text-[#000000]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Notifications */}
          {step === 3 && (
            <div>
              <h2
                className="text-4xl mb-4 text-[#FFD700] text-center"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                ¿Qué quieres que Nari te avise?
              </h2>
              <p className="text-gray-400 text-center mb-8">
                Puedes cambiar esto en ajustes cuando quieras
              </p>

              <div className="space-y-4">
                <label className="flex items-start gap-3 p-4 rounded-xl bg-[#000000] border border-[#FFD700]/20 cursor-pointer hover:border-[#FFD700]/50 transition-all">
                  <input
                    type="checkbox"
                    checked={notifications.market}
                    onChange={(e) =>
                      setNotifications({ ...notifications, market: e.target.checked })
                    }
                    className="w-5 h-5 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                  />
                  <div className="flex-1">
                    <div className="text-white mb-1">📈 Movimientos importantes del mercado</div>
                    <div className="text-gray-500 text-sm">
                      Cuando hay cambios significativos en tus criptos favoritas
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl bg-[#000000] border border-[#FFD700]/20 cursor-pointer hover:border-[#FFD700]/50 transition-all">
                  <input
                    type="checkbox"
                    checked={notifications.price}
                    onChange={(e) =>
                      setNotifications({ ...notifications, price: e.target.checked })
                    }
                    className="w-5 h-5 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                  />
                  <div className="flex-1">
                    <div className="text-white mb-1">🎯 Alertas de precio personalizadas</div>
                    <div className="text-gray-500 text-sm">
                      Configura alertas cuando alcancen tus objetivos
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl bg-[#000000] border border-[#FFD700]/20 cursor-pointer hover:border-[#FFD700]/50 transition-all">
                  <input
                    type="checkbox"
                    checked={notifications.cashback}
                    onChange={(e) =>
                      setNotifications({ ...notifications, cashback: e.target.checked })
                    }
                    className="w-5 h-5 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                  />
                  <div className="flex-1">
                    <div className="text-white mb-1">💰 Cashback ganado</div>
                    <div className="text-gray-500 text-sm">
                      Cada vez que ganes rewards con tu Metal Card
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl bg-[#000000] border border-[#FFD700]/20 cursor-pointer hover:border-[#FFD700]/50 transition-all">
                  <input
                    type="checkbox"
                    checked={notifications.events}
                    onChange={(e) =>
                      setNotifications({ ...notifications, events: e.target.checked })
                    }
                    className="w-5 h-5 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                  />
                  <div className="flex-1">
                    <div className="text-white mb-1">🎁 Nuevos drops y eventos</div>
                    <div className="text-gray-500 text-sm">
                      Series limitadas, meetups y lanzamientos exclusivos
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl bg-[#000000] border border-[#FFD700]/20 cursor-pointer hover:border-[#FFD700]/50 transition-all">
                  <input
                    type="checkbox"
                    checked={notifications.newsletter}
                    onChange={(e) =>
                      setNotifications({ ...notifications, newsletter: e.target.checked })
                    }
                    className="w-5 h-5 mt-0.5 rounded border-[#FFD700]/20 bg-[#000000] checked:bg-[#FFD700]"
                  />
                  <div className="flex-1">
                    <div className="text-white mb-1">📧 Newsletter semanal</div>
                    <div className="text-gray-500 text-sm">
                      Resumen de mercado, tips y historias de la comunidad
                    </div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-8 border-t border-[#FFD700]/10">
            <button
              onClick={step === 1 ? handleSkip : handleBack}
              className="px-6 py-3 text-gray-400 hover:text-[#FFD700] transition-colors flex items-center gap-2"
            >
              {step === 1 ? (
                'Omitir'
              ) : (
                <>
                  <ChevronLeft size={20} />
                  Atrás
                </>
              )}
            </button>

            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i === step ? 'bg-[#FFD700]' : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
            >
              {step === 3 ? (
                <>
                  Finalizar
                  <Check size={20} />
                </>
              ) : (
                <>
                  Siguiente
                  <ChevronRight size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
