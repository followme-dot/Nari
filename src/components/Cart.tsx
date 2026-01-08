import { motion } from 'motion/react';
import { useCart } from '../CartContext';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="pt-24 pb-20 min-h-[70vh] flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-24 h-24 rounded-full bg-[#FFD700]/10 flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={48} className="text-[#FFD700]" />
            </div>
            <h1
              className="mb-4"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(32px, 5vw, 48px)',
              }}
            >
              Your Cart is Empty
            </h1>
            <p className="text-[#B8B5C6] mb-8">
              Add Nari to your cart and begin your guardian journey
            </p>
            <Link
              to="/product"
              className="inline-block px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#0D0B1A] rounded-lg hover:scale-105 transition-transform"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1
            className="mb-2"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(32px, 5vw, 48px)',
            }}
          >
            Your Cart
          </h1>
          <p className="text-[#B8B5C6]">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1C1C1E] rounded-2xl p-6 border border-[#FFD700]/10"
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">{item.name}</h3>
                    <p className="text-[#B8B5C6] text-sm mb-4">
                      Genesis Edition • Limited Availability
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-[#FFD700]/10 hover:bg-[#FFD700]/20 flex items-center justify-center transition-colors"
                        >
                          <Minus size={16} className="text-[#FFD700]" />
                        </button>
                        <span className="text-lg w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-[#FFD700]/10 hover:bg-[#FFD700]/20 flex items-center justify-center transition-colors"
                        >
                          <Plus size={16} className="text-[#FFD700]" />
                        </button>
                      </div>

                      {/* Price & Remove */}
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-[#FFD700] text-2xl">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <div className="text-[#B8B5C6] text-sm">
                            ${item.price} each
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 rounded-lg hover:bg-[#FF3B30]/10 transition-colors"
                        >
                          <Trash2 size={20} className="text-[#FF3B30]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] rounded-2xl p-6 border border-[#FFD700]/10 sticky top-24"
            >
              <h2
                className="mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: '28px',
                }}
              >
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-[#B8B5C6]">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#B8B5C6]">
                  <span>Shipping</span>
                  <span className="text-[#00FFA3]">FREE</span>
                </div>
                <div className="flex justify-between text-[#B8B5C6]">
                  <span>Tax</span>
                  <span>${(totalPrice * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-[#FFD700]/20 pt-4">
                  <div className="flex justify-between text-xl">
                    <span>Total</span>
                    <span className="text-[#FFD700]">
                      ${(totalPrice * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full px-6 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#0D0B1A] rounded-lg hover:scale-[1.02] transition-transform mb-4"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/product"
                className="block text-center text-[#FFD700] hover:underline"
              >
                Continue Shopping
              </Link>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-[#FFD700]/10 space-y-3">
                <div className="flex items-center gap-3 text-sm text-[#B8B5C6]">
                  <div className="w-2 h-2 rounded-full bg-[#00FFA3]"></div>
                  <span>Free worldwide shipping</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#B8B5C6]">
                  <div className="w-2 h-2 rounded-full bg-[#00FFA3]"></div>
                  <span>30-day money-back guarantee</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#B8B5C6]">
                  <div className="w-2 h-2 rounded-full bg-[#00FFA3]"></div>
                  <span>2-year warranty included</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#B8B5C6]">
                  <div className="w-2 h-2 rounded-full bg-[#00FFA3]"></div>
                  <span>Secure encrypted checkout</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
