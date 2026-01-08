import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, ChevronDown, Wallet, User, LogOut, LayoutDashboard, CreditCard, Package, Settings, Gift } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../CartContext';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [communityDropdownOpen, setCommunityDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path: string) => location.pathname === path;

  const handleConnectWallet = () => {
    setWalletConnected(!walletConnected);
    if (!walletConnected) {
      // Simular conexión de wallet
      console.log('Connecting wallet...');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserMenuOpen(false);
    setWalletConnected(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#000000]/95 backdrop-blur-lg border-b border-[#FFD700]/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl tracking-wider" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="text-[#FFD700]">NARDIHA</span>
              <span className="text-[#D4AF37] opacity-60 text-sm ml-2">Genesis Realms</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {/* Home */}
            <Link
              to="/"
              className={`transition-colors ${
                isActive('/')
                  ? 'text-[#FFD700]'
                  : 'text-gray-300 hover:text-[#FFD700]'
              }`}
            >
              Home
            </Link>

            {/* Products Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setProductsDropdownOpen(true)}
                onMouseLeave={() => setProductsDropdownOpen(false)}
                className={`flex items-center gap-1 transition-colors ${
                  isActive('/card') || isActive('/nari') || isActive('/product') || isActive('/tech-specs') || isActive('/features')
                    ? 'text-[#FFD700]'
                    : 'text-gray-300 hover:text-[#FFD700]'
                }`}
              >
                Products
                <ChevronDown size={16} className={`transition-transform ${productsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {productsDropdownOpen && (
                <div
                  onMouseEnter={() => setProductsDropdownOpen(true)}
                  onMouseLeave={() => setProductsDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 w-48 bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg shadow-lg overflow-hidden"
                >
                  <Link
                    to="/card"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setProductsDropdownOpen(false)}
                  >
                    Metal Card
                  </Link>
                  <Link
                    to="/nari"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setProductsDropdownOpen(false)}
                  >
                    Nari Guardian
                  </Link>
                  <Link
                    to="/tech-specs"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setProductsDropdownOpen(false)}
                  >
                    Tech Specs
                  </Link>
                  <Link
                    to="/features"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setProductsDropdownOpen(false)}
                  >
                    Features
                  </Link>
                </div>
              )}
            </div>

            {/* Nari */}
            <Link
              to="/nari"
              className={`transition-colors ${
                isActive('/nari')
                  ? 'text-[#FFD700]'
                  : 'text-gray-300 hover:text-[#FFD700]'
              }`}
            >
              Nari
            </Link>

            {/* Community Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setCommunityDropdownOpen(true)}
                onMouseLeave={() => setCommunityDropdownOpen(false)}
                className={`flex items-center gap-1 transition-colors ${
                  isActive('/community') || isActive('/gallery') || isActive('/leaderboard') || isActive('/events') || isActive('/ambassadors')
                    ? 'text-[#FFD700]'
                    : 'text-gray-300 hover:text-[#FFD700]'
                }`}
              >
                Community
                <ChevronDown size={16} className={`transition-transform ${communityDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {communityDropdownOpen && (
                <div
                  onMouseEnter={() => setCommunityDropdownOpen(true)}
                  onMouseLeave={() => setCommunityDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 w-56 bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg shadow-lg overflow-hidden"
                >
                  <a
                    href="https://discord.gg/nardiha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                  >
                    Discord ↗
                  </a>
                  <Link
                    to="/gallery"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setCommunityDropdownOpen(false)}
                  >
                    Holders Gallery
                  </Link>
                  <Link
                    to="/leaderboard"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setCommunityDropdownOpen(false)}
                  >
                    Leaderboard
                  </Link>
                  <Link
                    to="/events"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setCommunityDropdownOpen(false)}
                  >
                    Events
                  </Link>
                  <Link
                    to="/ambassadors"
                    className="block px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                    onClick={() => setCommunityDropdownOpen(false)}
                  >
                    Ambassador Program
                  </Link>
                </div>
              )}
            </div>

            {/* About */}
            <Link
              to="/about"
              className={`transition-colors ${
                isActive('/about')
                  ? 'text-[#FFD700]'
                  : 'text-gray-300 hover:text-[#FFD700]'
              }`}
            >
              About
            </Link>

            {/* Divider */}
            <div className="w-px h-6 bg-[#FFD700]/20"></div>

            {/* Connect Wallet Button */}
            <button
              onClick={handleConnectWallet}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                walletConnected
                  ? 'bg-[#00FFA3]/20 text-[#00FFA3] border border-[#00FFA3]/50'
                  : 'bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] hover:scale-105'
              }`}
            >
              <Wallet size={18} />
              {walletConnected ? '0x7a9f...3d2c' : 'Connect Wallet'}
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 hover:text-[#FFD700] transition-colors"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FFD700] text-[#000000] rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="p-2 rounded-full bg-[#FFD700]/20 hover:bg-[#FFD700]/30 transition-colors"
                >
                  <User size={20} className="text-[#FFD700]" />
                </button>
                
                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-[#0D0B1A] border border-[#FFD700]/20 rounded-lg shadow-lg overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#FFD700]/10">
                      <p className="text-sm text-gray-400">Signed in as</p>
                      <p className="text-white">user@nardiha.io</p>
                    </div>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                    <Link
                      to="/card"
                      className="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <CreditCard size={16} />
                      Mis Tarjetas
                    </Link>
                    <Link
                      to="/nari"
                      className="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Package size={16} />
                      Mis Naris
                    </Link>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Package size={16} />
                      Mis Pedidos
                    </Link>
                    <Link
                      to="/ambassadors"
                      className="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Gift size={16} />
                      Referidos
                    </Link>
                    <button
                      className="flex items-center gap-2 w-full text-left px-4 py-3 text-gray-300 hover:bg-[#FFD700]/10 hover:text-[#FFD700] transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Settings size={16} />
                      Ajustes
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-gray-300 hover:bg-[#FF3B30]/10 hover:text-[#FF3B30] transition-colors flex items-center gap-2 border-t border-[#FFD700]/10"
                    >
                      <LogOut size={16} />
                      Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 border border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors"
              >
                Sign In
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Home
            </Link>
            <Link
              to="/card"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Metal Card
            </Link>
            <Link
              to="/nari"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Nari Guardian
            </Link>
            <Link
              to="/features"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Features
            </Link>
            <Link
              to="/tech-specs"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Tech Specs
            </Link>
            <Link
              to="/gallery"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Holders Gallery
            </Link>
            <Link
              to="/leaderboard"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Leaderboard
            </Link>
            <Link
              to="/events"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Events
            </Link>
            <Link
              to="/ambassadors"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              Ambassador Program
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-[#FFD700] transition-colors"
            >
              About
            </Link>
            
            <div className="border-t border-[#FFD700]/10 pt-4 space-y-3">
              <button
                onClick={handleConnectWallet}
                className={`w-full px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 ${
                  walletConnected
                    ? 'bg-[#00FFA3]/20 text-[#00FFA3] border border-[#00FFA3]/50'
                    : 'bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000]'
                }`}
              >
                <Wallet size={18} />
                {walletConnected ? 'Connected' : 'Connect Wallet'}
              </button>
              
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 border border-[#FF3B30] text-[#FF3B30] rounded-lg hover:bg-[#FF3B30]/10 transition-colors"
                >
                  Cerrar Sesión
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full px-4 py-2 border border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors text-center block"
                >
                  Sign In
                </Link>
              )}
              
              <Link
                to="/cart"
                onClick={() => setIsMenuOpen(false)}
                className="w-full px-4 py-2 bg-[#0D0B1A] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors flex items-center justify-center gap-2"
              >
                Cart
                {totalItems > 0 && (
                  <span className="bg-[#FFD700] text-[#000000] rounded-full px-2 py-0.5 text-xs">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
