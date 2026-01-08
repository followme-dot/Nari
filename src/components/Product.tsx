import { motion } from 'motion/react';
import { useState } from 'react';
import { useCart } from '../CartContext';
import { toast } from 'sonner';
import { Check, Shield, Truck, RotateCcw, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import nariImage from "@/assets/Nari.png";


export function Product() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  const productImages = [
    nariImage,
    'https://images.unsplash.com/photo-1572024146343-c637e72f924b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZXZpdGF0aW5nJTIwdGVjaG5vbG9neSUyMG1hZ25ldGljfGVufDF8fHx8MTc2NDI1Mzk0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1618902345200-8c3fe6106608?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc2NDIwNzg2MHww&ixlib=rb-4.1.0&q=80&w=1080',
  ];

  const handleAddToCart = () => {
    addToCart({
      id: 'nari-genesis',
      name: 'Nari - Genesis Dragon Guardian',
      price: 2499,
      image: productImages[0],
    });
    toast.success('Nari added to your cart!', {
      description: 'Your guardian awaits at checkout',
    });
  };

  const handleBuyNow = () => {
    addToCart({
      id: 'nari-genesis',
      name: 'Nari - Genesis Dragon Guardian',
      price: 2499,
      image: productImages[0],
    });
    navigate('/checkout');
  };

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-[#B8B5C6] mb-8">
          <span>Home</span> <span className="mx-2">/</span> <span className="text-[#FFD700]">Product</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Product Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative mb-4"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] rounded-2xl blur-[80px] opacity-20"></div>
              <img
                src={productImages[selectedImage]}
                alt="Nari Dragon Guardian"
                className="relative z-10 w-full h-auto rounded-2xl"
              />
            </motion.div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-[#FFD700]'
                      : 'border-transparent hover:border-[#FFD700]/50'
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Badge */}
              <div className="inline-block px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-full mb-4">
                <span className="text-[#FFD700]">⚡ Limited Genesis Edition</span>
              </div>

              {/* Title */}
              <h1
                className="mb-4"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: 'clamp(32px, 5vw, 48px)',
                  lineHeight: '1.1',
                }}
              >
                Nari - The Dragon Guardian
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="#FFD700" stroke="#FFD700" />
                  ))}
                </div>
                <span className="text-[#B8B5C6]">(2,847 reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-4">
                  <span
                    className="text-[#FFD700]"
                    style={{
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: '48px',
                    }}
                  >
                    $2,499
                  </span>
                  <span className="text-[#B8B5C6] line-through">$3,999</span>
                  <span className="px-3 py-1 bg-[#00FFA3] text-[#0D0B1A] rounded-full">
                    Save 37%
                  </span>
                </div>
                <p className="text-[#B8B5C6] mt-2">
                  🔥 Pre-order now. Ships December 2025
                </p>
              </div>

              {/* Description */}
              <p className="text-[#B8B5C6] mb-6 leading-relaxed">
                Meet Nari, your mystical companion in the Web3 realm. This isn't just a collectible—it's a living guardian that watches over your crypto portfolio with real magnetic levitation, emotion-aware AI, and market-reactive LED eyes.
              </p>

              {/* Key Features */}
              <div className="space-y-3 mb-8">
                {[
                  'Real magnetic levitation technology',
                  'RGB LED eyes react to market conditions',
                  'WiFi/Bluetooth connectivity to Nardiha DApp',
                  'Premium resin with metallic finish',
                  'Rotating base with mirror effect',
                  'Motivational AI companion',
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check size={20} className="text-[#00FFA3] flex-shrink-0" />
                    <span className="text-[#B8B5C6]">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="space-y-4 mb-8">
                <button
                  onClick={handleBuyNow}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#0D0B1A] rounded-lg hover:scale-[1.02] transition-transform"
                >
                  Buy Now
                </button>
                <button
                  onClick={handleAddToCart}
                  className="w-full px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors"
                >
                  Add to Cart
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 p-6 bg-[#1C1C1E] rounded-xl border border-[#FFD700]/10">
                <div className="flex items-center gap-3">
                  <Shield size={24} className="text-[#FFD700]" />
                  <div>
                    <div className="text-sm">2-Year</div>
                    <div className="text-xs text-[#B8B5C6]">Warranty</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Truck size={24} className="text-[#FFD700]" />
                  <div>
                    <div className="text-sm">Free</div>
                    <div className="text-xs text-[#B8B5C6]">Shipping</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw size={24} className="text-[#FFD700]" />
                  <div>
                    <div className="text-sm">30-Day</div>
                    <div className="text-xs text-[#B8B5C6]">Returns</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Check size={24} className="text-[#FFD700]" />
                  <div>
                    <div className="text-sm">Verified</div>
                    <div className="text-xs text-[#B8B5C6]">Authentic</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1C1C1E] rounded-2xl p-8 border border-[#FFD700]/10"
          >
            <h2
              className="mb-6"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: '32px',
              }}
            >
              What's Included
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-[#FFD700] mb-4">In the Box</h3>
                <ul className="space-y-2 text-[#B8B5C6]">
                  <li>• Nari Dragon Figure (15-20cm high)</li>
                  <li>• Magnetic Levitation Base</li>
                  <li>• USB-C Power Cable</li>
                  <li>• Power Adapter (Universal)</li>
                  <li>• Quick Start Guide</li>
                  <li>• Authenticity Certificate</li>
                  <li>• Collector's Edition Box</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-[#FFD700] mb-4">Digital Access</h3>
                <ul className="space-y-2 text-[#B8B5C6]">
                  <li>• Nardiha DApp Integration</li>
                  <li>• Exclusive NFT Companion</li>
                  <li>• Premium Community Access</li>
                  <li>• Lifetime Software Updates</li>
                  <li>• Market Alert System</li>
                  <li>• Personalized AI Messages</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
