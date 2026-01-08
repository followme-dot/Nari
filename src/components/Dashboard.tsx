import { Link } from 'react-router-dom';
import { CreditCard, Package, Wallet, TrendingUp, Gift, Users, Settings, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function Dashboard() {
  const userName = 'Guardian'; // En producción vendría del estado de auth

  const handleClaimBonus = () => {
    toast.success('¡Bonus reclamado!', {
      description: '+50 NDH tokens añadidos a tu wallet',
    });
  };

  const handleConnectWallet = () => {
    toast.info('Conectando wallet...', {
      description: 'Confirma la solicitud en tu wallet',
    });
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#FFD700]/10 to-[#D4AF37]/10 border border-[#FFD700]/20 rounded-xl p-8 mb-8">
          <h1
            className="text-5xl mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            ¡Bienvenido, {userName}! 🎉
          </h1>
          <p className="text-gray-300 mb-6">
            Tu cuenta está lista. Aquí puedes gestionar tus productos, ver tu portfolio y mucho más.
          </p>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/card"
              className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 hover:border-[#FFD700]/50 transition-all group"
            >
              <CreditCard className="text-[#FFD700] mb-3" size={32} />
              <h3
                className="text-xl mb-2 text-white group-hover:text-[#FFD700] transition-colors"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Pedir tu Tarjeta
              </h3>
              <p className="text-gray-400 text-sm">
                Diseña tu Metal Card personalizada
              </p>
            </Link>

            <Link
              to="/nari"
              className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 hover:border-[#FFD700]/50 transition-all group"
            >
              <Package className="text-[#FFD700] mb-3" size={32} />
              <h3
                className="text-xl mb-2 text-white group-hover:text-[#FFD700] transition-colors"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Adoptar a Nari
              </h3>
              <p className="text-gray-400 text-sm">
                Tu guardián emocional te espera
              </p>
            </Link>

            <Link
              to="/gallery"
              className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 hover:border-[#FFD700]/50 transition-all group"
            >
              <Users className="text-[#FFD700] mb-3" size={32} />
              <h3
                className="text-xl mb-2 text-white group-hover:text-[#FFD700] transition-colors"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Ver Galería
              </h3>
              <p className="text-gray-400 text-sm">
                Explora setups de otros guardians
              </p>
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Portfolio */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2
                  className="text-3xl text-[#FFD700]"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  Tu Portfolio
                </h2>
                <button
                  onClick={handleConnectWallet}
                  className="px-4 py-2 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-sm"
                >
                  Connect Wallet
                </button>
              </div>

              <div className="text-center py-12">
                <Wallet className="text-gray-600 mx-auto mb-4" size={64} />
                <p className="text-gray-400 mb-4">
                  Conecta tu wallet para ver tu balance y transacciones
                </p>
                <button
                  onClick={handleConnectWallet}
                  className="px-6 py-3 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-all"
                >
                  Conectar Wallet
                </button>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h2
                className="text-3xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Mis Pedidos
              </h2>

              <div className="text-center py-12">
                <Package className="text-gray-600 mx-auto mb-4" size={64} />
                <p className="text-gray-400 mb-4">
                  Aún no tienes pedidos
                </p>
                <Link
                  to="/nari"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
                >
                  Explorar Productos
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>

            {/* Activity */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h2
                className="text-3xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Actividad Reciente
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-[#000000] rounded-lg border border-[#FFD700]/10">
                  <div className="w-10 h-10 rounded-full bg-[#00FFA3]/20 flex items-center justify-center flex-shrink-0">
                    <Gift className="text-[#00FFA3]" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-white mb-1">Bono de bienvenida disponible</p>
                    <p className="text-gray-400 text-sm">50 NDH tokens te esperan</p>
                  </div>
                  <button
                    onClick={handleClaimBonus}
                    className="px-4 py-2 bg-[#00FFA3] text-[#000000] rounded-lg hover:bg-[#00FFA3]/80 transition-colors text-sm"
                  >
                    Reclamar
                  </button>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#000000] rounded-lg border border-[#FFD700]/10">
                  <div className="w-10 h-10 rounded-full bg-[#FFD700]/20 flex items-center justify-center flex-shrink-0">
                    <Users className="text-[#FFD700]" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-white mb-1">Únete a Discord</p>
                    <p className="text-gray-400 text-sm">Conecta con otros guardians</p>
                  </div>
                  <a
                    href="https://discord.gg/nardiha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-all text-sm"
                  >
                    Unirse
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Stats */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h3
                className="text-2xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Tus Stats
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-[#000000] rounded-lg">
                  <span className="text-gray-400">Tier</span>
                  <span className="text-[#FFD700]">Starter</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#000000] rounded-lg">
                  <span className="text-gray-400">NDH Tokens</span>
                  <span className="text-[#00FFA3]">0</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#000000] rounded-lg">
                  <span className="text-gray-400">Cashback</span>
                  <span className="text-white">$0.00</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#000000] rounded-lg">
                  <span className="text-gray-400">Referidos</span>
                  <span className="text-white">0</span>
                </div>
              </div>
            </div>

            {/* Leaderboard Preview */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3
                  className="text-2xl text-[#FFD700]"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  Leaderboard
                </h3>
                <Link
                  to="/leaderboard"
                  className="text-sm text-[#FFD700] hover:text-[#D4AF37]"
                >
                  Ver todo →
                </Link>
              </div>

              <div className="space-y-3">
                {[
                  { rank: '🥇', name: 'DeFiDragon', score: '50.2K' },
                  { rank: '🥈', name: '0xGuardian', score: '32.8K' },
                  { rank: '🥉', name: 'CryptoKat', score: '28.1K' },
                ].map((user, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 bg-[#000000] rounded-lg"
                  >
                    <span className="text-xl">{user.rank}</span>
                    <span className="text-white flex-1">{user.name}</span>
                    <span className="text-[#00FFA3]">{user.score}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h3
                className="text-2xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Enlaces Rápidos
              </h3>

              <div className="space-y-2">
                <Link
                  to="/ambassadors"
                  className="flex items-center gap-3 p-3 hover:bg-[#FFD700]/10 rounded-lg transition-colors group"
                >
                  <TrendingUp className="text-gray-400 group-hover:text-[#FFD700]" size={20} />
                  <span className="text-gray-300 group-hover:text-[#FFD700]">
                    Programa Ambassador
                  </span>
                </Link>

                <Link
                  to="/events"
                  className="flex items-center gap-3 p-3 hover:bg-[#FFD700]/10 rounded-lg transition-colors group"
                >
                  <Gift className="text-gray-400 group-hover:text-[#FFD700]" size={20} />
                  <span className="text-gray-300 group-hover:text-[#FFD700]">
                    Próximos Eventos
                  </span>
                </Link>

                <button className="w-full flex items-center gap-3 p-3 hover:bg-[#FFD700]/10 rounded-lg transition-colors group">
                  <Settings className="text-gray-400 group-hover:text-[#FFD700]" size={20} />
                  <span className="text-gray-300 group-hover:text-[#FFD700]">
                    Configuración
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
