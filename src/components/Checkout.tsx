import { motion } from 'motion/react';
import { useState } from 'react';
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
}

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>();

  const onSubmit = async (data: CheckoutForm) => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate order number
    const orderNum = `NARI-${Date.now().toString().slice(-8)}`;
    setOrderNumber(orderNum);
    
    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
    
    toast.success('Order placed successfully!', {
      description: `Order #${orderNum}`,
    });
  };

  if (items.length === 0 && !orderComplete) {
    navigate('/cart');
    return null;
  }

  if (orderComplete) {
    return (
      <div className="pt-24 pb-20 min-h-[70vh] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-24 h-24 rounded-full bg-[#00FFA3]/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-[#00FFA3]" />
            </div>
            <h1
              className="mb-4"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(32px, 5vw, 48px)',
              }}
            >
              Order Confirmed!
            </h1>
            <p className="text-[#B8B5C6] text-lg mb-2">
              Your guardian is on its way
            </p>
            <p className="text-[#FFD700] text-2xl mb-8">
              Order #{orderNumber}
            </p>
            
            <div className="bg-[#1C1C1E] rounded-2xl p-8 border border-[#FFD700]/10 mb-8">
              <p className="text-[#B8B5C6] mb-4">
                You'll receive a confirmation email shortly with tracking information.
              </p>
              <p className="text-[#B8B5C6]">
                Estimated delivery: <span className="text-white">December 2025</span>
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => navigate('/')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#0D0B1A] rounded-lg hover:scale-105 transition-transform"
              >
                Return to Home
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const tax = totalPrice * 0.1;
  const total = totalPrice + tax;

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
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
            Secure Checkout
          </h1>
          <p className="text-[#B8B5C6] flex items-center gap-2">
            <Lock size={16} />
            Your information is encrypted and secure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#1C1C1E] rounded-2xl p-6 border border-[#FFD700]/10"
              >
                <h2 className="text-xl mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#B8B5C6] mb-2">Email</label>
                    <input
                      type="email"
                      {...register('email', { required: 'Email is required' })}
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-[#FF3B30] text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Shipping Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#1C1C1E] rounded-2xl p-6 border border-[#FFD700]/10"
              >
                <h2 className="text-xl mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#B8B5C6] mb-2">First Name</label>
                      <input
                        type="text"
                        {...register('firstName', { required: 'First name is required' })}
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                      />
                      {errors.firstName && (
                        <p className="text-[#FF3B30] text-sm mt-1">{errors.firstName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[#B8B5C6] mb-2">Last Name</label>
                      <input
                        type="text"
                        {...register('lastName', { required: 'Last name is required' })}
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                      />
                      {errors.lastName && (
                        <p className="text-[#FF3B30] text-sm mt-1">{errors.lastName.message}</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[#B8B5C6] mb-2">Address</label>
                    <input
                      type="text"
                      {...register('address', { required: 'Address is required' })}
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="text-[#FF3B30] text-sm mt-1">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#B8B5C6] mb-2">City</label>
                      <input
                        type="text"
                        {...register('city', { required: 'City is required' })}
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                      />
                      {errors.city && (
                        <p className="text-[#FF3B30] text-sm mt-1">{errors.city.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[#B8B5C6] mb-2">Postal Code</label>
                      <input
                        type="text"
                        {...register('postalCode', { required: 'Postal code is required' })}
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                      />
                      {errors.postalCode && (
                        <p className="text-[#FF3B30] text-sm mt-1">{errors.postalCode.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#B8B5C6] mb-2">Country</label>
                    <select
                      {...register('country', { required: 'Country is required' })}
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                    >
                      <option value="">Select a country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="ES">Spain</option>
                      <option value="IT">Italy</option>
                      <option value="JP">Japan</option>
                      <option value="KR">South Korea</option>
                    </select>
                    {errors.country && (
                      <p className="text-[#FF3B30] text-sm mt-1">{errors.country.message}</p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Payment Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-[#1C1C1E] rounded-2xl p-6 border border-[#FFD700]/10"
              >
                <h2 className="text-xl mb-6 flex items-center gap-2">
                  <CreditCard size={24} />
                  Payment Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#B8B5C6] mb-2">Card Number</label>
                    <input
                      type="text"
                      {...register('cardNumber', {
                        required: 'Card number is required',
                        pattern: {
                          value: /^[0-9]{16}$/,
                          message: 'Invalid card number',
                        },
                      })}
                      className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                      placeholder="1234 5678 9012 3456"
                      maxLength={16}
                    />
                    {errors.cardNumber && (
                      <p className="text-[#FF3B30] text-sm mt-1">{errors.cardNumber.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#B8B5C6] mb-2">Expiry Date</label>
                      <input
                        type="text"
                        {...register('cardExpiry', {
                          required: 'Expiry date is required',
                          pattern: {
                            value: /^(0[1-9]|1[0-2])\/([0-9]{2})$/,
                            message: 'Format: MM/YY',
                          },
                        })}
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                      {errors.cardExpiry && (
                        <p className="text-[#FF3B30] text-sm mt-1">{errors.cardExpiry.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[#B8B5C6] mb-2">CVV</label>
                      <input
                        type="text"
                        {...register('cardCvv', {
                          required: 'CVV is required',
                          pattern: {
                            value: /^[0-9]{3,4}$/,
                            message: 'Invalid CVV',
                          },
                        })}
                        className="w-full px-4 py-3 bg-[#000000] border border-[#FFD700]/20 rounded-lg focus:border-[#FFD700] focus:outline-none"
                        placeholder="123"
                        maxLength={4}
                      />
                      {errors.cardCvv && (
                        <p className="text-[#FF3B30] text-sm mt-1">{errors.cardCvv.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#0D0B1A] rounded-lg hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] rounded-2xl p-6 border border-[#FFD700]/10 sticky top-24"
            >
              <h2 className="text-xl mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="text-sm mb-1">{item.name}</div>
                      <div className="text-[#B8B5C6] text-xs">Qty: {item.quantity}</div>
                    </div>
                    <div className="text-[#FFD700]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-[#FFD700]/20">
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
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl pt-3 border-t border-[#FFD700]/20">
                  <span>Total</span>
                  <span className="text-[#FFD700]">${total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
