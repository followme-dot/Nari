import { motion } from 'motion/react';
import { useCart } from '../CartContext';
import { Plus, Minus, Trash2, ShoppingBag, Gift, Tag, ArrowRight, Package, Shield, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';

export default function CartImproved() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'WELCOME10') {
      setDiscount(totalPrice * 0.1);
      toast.success('Código aplicado', {
        description: '10% de descuento añadido',
      });
    } else if (promoCode.toUpperCase() === 'EARLY50') {
      setDiscount(50);
      toast.success('Código aplicado', {
        description: '$50 de descuento añadido',
      });
    } else {
      toast.error('Código inválido', {
        description: 'Este código no existe o ha expirado',
      });
    }
  };

  const subtotal = totalPrice;
  const shipping = subtotal >= 200 ? 0 : 0; // Envío gratis para pedidos con Nari
  const finalTotal = subtotal + shipping - discount;

  // Sugerencias de productos complementarios
  const suggestions = [
    {
      id: 'metal-card',
      name: 'Metal Card',
      price: 150,
      image: '💳',
      description: 'Personalizable con grabado láser',
    },
    {
      id: 'bundle',
      name: 'Bundle (Ahorra $50)',
      price: 399,
      image: '📦',
      description: 'Nari + Metal Card + Extras',
    },
    {
      id: 'case',
      name: 'Funda Protectora Nari',
      price: 29,
      image: '🛡️',
      description: 'Premium con interior acolchado',
    },
  ];

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#000000] text-white pt-24 pb-20 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-24 h-24 rounded-full bg-[#FFD700]/10 flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={48} className="text-[#FFD700]" />
            </div>
            <h1
              className="text-5xl mb-4 text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Tu Carrito está Vacío
            </h1>
            <p className="text-gray-400 mb-8">
              Añade Nari a tu carrito y comienza tu viaje como guardián
            </p>
            <Link
              to="/nari"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
            >
              Explorar Productos
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1
              className="text-5xl text-[#FFD700] mb-2"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              🛒 Tu Carrito
            </h1>
            <p className="text-gray-400">
              {items.length} {items.length === 1 ? 'producto' : 'productos'} en tu carrito
            </p>
          </div>
          <Link
            to="/nari"
            className="text-[#FFD700] hover:text-[#D4AF37] flex items-center gap-2"
          >
            ← Seguir comprando
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Products */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl overflow-hidden">
              {/* Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-[#FFD700]/10 text-gray-400 text-sm">
                <div className="col-span-6">PRODUCTO</div>
                <div className="col-span-2 text-center">PRECIO</div>
                <div className="col-span-2 text-center">CANTIDAD</div>
                <div className="col-span-2 text-right">TOTAL</div>
              </div>

              {/* Items */}
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 border-b border-[#FFD700]/10 last:border-0"
                >
                  {/* Product Info */}
                  <div className="md:col-span-6 flex gap-4">
                    <div className="w-24 h-24 flex-shrink-0 bg-[#000000] rounded-lg flex items-center justify-center">
                      <Package size={40} className="text-[#FFD700]" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-1">{item.name}</h3>
                      <p className="text-gray-400 text-sm mb-2">Edición Limitada</p>
                      <div className="flex items-center gap-2 text-xs text-[#00FFA3]">
                        <Shield size={14} />
                        <span>Garantía 2 años</span>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2 flex items-center justify-start md:justify-center">
                    <div>
                      <p className="text-gray-400 text-sm md:hidden mb-1">Precio:</p>
                      <p className="text-white text-lg">${item.price.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="md:col-span-2 flex items-center justify-start md:justify-center">
                    <div>
                      <p className="text-gray-400 text-sm md:hidden mb-2">Cantidad:</p>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-[#FFD700]/10 border border-[#FFD700]/20 hover:bg-[#FFD700]/20 transition-all flex items-center justify-center"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} className="text-[#FFD700]" />
                        </button>
                        <span className="text-white w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-[#FFD700]/10 border border-[#FFD700]/20 hover:bg-[#FFD700]/20 transition-all flex items-center justify-center"
                        >
                          <Plus size={16} className="text-[#FFD700]" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Total & Remove */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4">
                    <div className="text-right">
                      <p className="text-gray-400 text-sm md:hidden mb-1">Total:</p>
                      <p className="text-[#FFD700] text-xl">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 hover:bg-[#FF3B30]/10 rounded-lg transition-colors group"
                    >
                      <Trash2 size={20} className="text-gray-400 group-hover:text-[#FF3B30]" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Complementary Products */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h3
                className="text-2xl mb-4 text-[#FFD700] flex items-center gap-2"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                <Gift size={24} />
                Complementa tu Pedido
              </h3>

              <div className="grid md:grid-cols-3 gap-4">
                {suggestions.map((product) => (
                  <div
                    key={product.id}
                    className="bg-[#000000] border border-[#FFD700]/20 rounded-lg p-4 hover:border-[#FFD700]/50 transition-all"
                  >
                    <div className="text-4xl mb-3 text-center">{product.image}</div>
                    <h4 className="text-white mb-1">{product.name}</h4>
                    <p className="text-gray-400 text-xs mb-3">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#FFD700]">${product.price}</span>
                      <button className="px-3 py-1 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded text-sm hover:bg-[#FFD700]/20 transition-all">
                        + Añadir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Code */}
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
              <h3
                className="text-2xl mb-4 text-[#FFD700] flex items-center gap-2"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                <Tag size={24} />
                Código de Descuento
              </h3>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="WELCOME10"
                  className="flex-1 px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700]/50 focus:outline-none text-white"
                />
                <button
                  onClick={handleApplyPromo}
                  className="px-6 py-3 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all"
                >
                  Aplicar
                </button>
              </div>

              {discount > 0 && (
                <div className="mt-3 p-3 bg-[#00FFA3]/10 border border-[#00FFA3]/20 rounded-lg flex items-center justify-between">
                  <span className="text-[#00FFA3] text-sm">
                    ✓ Código aplicado: -{discount > 1 ? `$${discount}` : `${discount * 100}%`}
                  </span>
                  <button
                    onClick={() => {
                      setDiscount(0);
                      setPromoCode('');
                    }}
                    className="text-gray-400 hover:text-[#FF3B30]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 sticky top-24">
              <h3
                className="text-2xl mb-6 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Resumen del Pedido
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal:</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Envío:</span>
                  <span className="text-[#00FFA3]">
                    {shipping === 0 ? 'Gratis ✓' : `$${shipping}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#00FFA3]">
                    <span>Descuento:</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-[#FFD700]/20 pt-3 flex justify-between">
                  <span className="text-xl text-white">TOTAL:</span>
                  <span className="text-xl text-[#FFD700]">
                    ${finalTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {subtotal >= 200 && (
                <div className="mb-6 p-3 bg-[#00FFA3]/10 border border-[#00FFA3]/20 rounded-lg">
                  <p className="text-[#00FFA3] text-sm">
                    🎉 ¡Has desbloqueado envío gratis!
                  </p>
                </div>
              )}

              <Link
                to="/checkout"
                className="w-full px-6 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 mb-4"
              >
                Proceder al Checkout
                <ArrowRight size={20} />
              </Link>

              <div className="space-y-2 text-sm text-gray-400 mb-6">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-[#00FFA3]" />
                  <span>Envío gratis en pedidos +$200</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw size={16} className="text-[#00FFA3]" />
                  <span>Devolución en 30 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-[#00FFA3]" />
                  <span>Garantía de 2 años</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package size={16} className="text-[#00FFA3]" />
                  <span>Soporte 24/7</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#FFD700]/10">
                <p className="text-gray-400 text-sm mb-3">Pagos seguros con:</p>
                <div className="flex flex-wrap gap-2">
                  {['💳', '🪙', '🔐', '✓'].map((icon, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 bg-[#000000] border border-[#FFD700]/20 rounded text-lg"
                    >
                      {icon}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
