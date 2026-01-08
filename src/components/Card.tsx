import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Upload, 
  Shield, 
  Lock, 
  Bell, 
  CheckCircle, 
  X,
  Zap,
  Globe,
  CreditCard,
  Smartphone,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export function Card() {
  const [selectedMaterial, setSelectedMaterial] = useState<'gold' | 'black' | 'holographic'>('gold');
  const [selectedFinish, setSelectedFinish] = useState<'matte' | 'glossy'>('matte');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);

  // Card designs for carousel
  const cardDesigns = [
    {
      name: 'Golden Dragon',
      material: 'gold',
      image: 'linear-gradient(135deg, #FFD700 0%, #D4AF37 100%)',
      description: 'Premium gold finish with dragon emboss',
    },
    {
      name: 'Shadow Black',
      material: 'black',
      image: 'linear-gradient(135deg, #1C1C1E 0%, #000000 100%)',
      description: 'Stealth matte black design',
    },
    {
      name: 'Holographic Mystic',
      material: 'holographic',
      image: 'linear-gradient(135deg, #FFD700 0%, #5E5CE6 50%, #00FFA3 100%)',
      description: 'Iridescent holographic finish',
    },
    {
      name: 'Neon Genesis',
      material: 'black',
      image: 'linear-gradient(135deg, #000000 0%, #00FFA3 100%)',
      description: 'Black with neon accents',
    },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const nextSlide = () => {
    setCurrentCarouselIndex((prev) => (prev + 1) % cardDesigns.length);
  };

  const prevSlide = () => {
    setCurrentCarouselIndex((prev) => (prev - 1 + cardDesigns.length) % cardDesigns.length);
  };

  const getMaterialGradient = () => {
    switch (selectedMaterial) {
      case 'gold':
        return 'linear-gradient(135deg, #FFD700 0%, #D4AF37 100%)';
      case 'black':
        return 'linear-gradient(135deg, #1C1C1E 0%, #000000 100%)';
      case 'holographic':
        return 'linear-gradient(135deg, #FFD700 0%, #5E5CE6 50%, #00FFA3 100%)';
      default:
        return 'linear-gradient(135deg, #FFD700 0%, #D4AF37 100%)';
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD700] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#5E5CE6] rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-full mb-6"
            >
              <span className="text-[#FFD700]">✨ Customizable Metal Card</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(40px, 8vw, 72px)',
                lineHeight: '1.1',
              }}
              className="text-white mb-6"
            >
              Your Web3 Identity in Premium Metal
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[#B8B5C6] text-xl max-w-2xl mx-auto mb-8"
            >
              Spend crypto anywhere. Earn cashback. Customize with your art.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to="#customizer"
                className="inline-block px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
              >
                Design Your Card Now
              </Link>
            </motion.div>
          </div>

          {/* 3D Card Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative h-[400px] flex items-center justify-center">
              {/* Main card display */}
              <motion.div
                key={currentCarouselIndex}
                initial={{ opacity: 0, rotateY: -90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: 90 }}
                transition={{ duration: 0.6 }}
                className="relative"
                style={{ perspective: '1000px' }}
              >
                <div
                  className="w-[350px] h-[220px] rounded-2xl shadow-2xl relative overflow-hidden"
                  style={{
                    background: cardDesigns[currentCarouselIndex].image,
                    transform: 'rotateX(5deg) rotateY(-5deg)',
                    boxShadow: '0 20px 60px rgba(255, 215, 0, 0.3)',
                  }}
                >
                  {/* Card details */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="text-white/80 text-sm">NARDIHA</div>
                      <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <CreditCard size={24} className="text-white" />
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-white/60 text-xs mb-2">Card Number</div>
                      <div className="text-white text-lg tracking-widest mb-4">
                        •••• •••• •••• 8888
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-white/60 text-xs">Holder</div>
                          <div className="text-white">YOUR NAME</div>
                        </div>
                        <div className="text-white text-xl">🐉</div>
                      </div>
                    </div>
                  </div>

                  {/* Chip */}
                  <div className="absolute top-16 left-6 w-12 h-10 rounded bg-gradient-to-br from-yellow-200 to-yellow-600 opacity-80"></div>
                </div>
              </motion.div>

              {/* Navigation buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FFD700]/20 backdrop-blur-sm border border-[#FFD700]/30 flex items-center justify-center hover:bg-[#FFD700]/30 transition-all"
              >
                <ChevronLeft className="text-[#FFD700]" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FFD700]/20 backdrop-blur-sm border border-[#FFD700]/30 flex items-center justify-center hover:bg-[#FFD700]/30 transition-all"
              >
                <ChevronRight className="text-[#FFD700]" />
              </button>
            </div>

            {/* Card info */}
            <div className="text-center mt-8">
              <h3 className="text-2xl text-white mb-2">{cardDesigns[currentCarouselIndex].name}</h3>
              <p className="text-[#B8B5C6]">{cardDesigns[currentCarouselIndex].description}</p>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {cardDesigns.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentCarouselIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentCarouselIndex
                      ? 'bg-[#FFD700] w-8'
                      : 'bg-[#FFD700]/30'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* A) Customization Section - "Make It Yours" */}
      <section id="customizer" className="py-20 bg-gradient-to-b from-transparent to-[#1C1C1E]/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(36px, 6vw, 56px)',
              }}
              className="text-white mb-4"
            >
              Make It Yours
            </h2>
            <p className="text-[#B8B5C6] text-lg">
              Design a card that represents your unique identity in Web3
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left: Customization Controls */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Upload NFT/Image */}
              <div className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10">
                <h3 className="text-xl text-white mb-4 flex items-center gap-2">
                  <Upload className="text-[#FFD700]" />
                  Upload Your Art
                </h3>
                <p className="text-[#B8B5C6] mb-4 text-sm">
                  Upload your favorite NFT, photo, or custom artwork
                </p>
                <label className="block">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-[#FFD700]/30 rounded-xl p-8 text-center cursor-pointer hover:border-[#FFD700]/60 transition-all">
                    {uploadedImage ? (
                      <div className="relative">
                        <img
                          src={uploadedImage}
                          alt="Uploaded"
                          className="max-h-32 mx-auto rounded"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            setUploadedImage(null);
                          }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto mb-2 text-[#FFD700]" size={32} />
                        <p className="text-[#B8B5C6]">Click to upload or drag & drop</p>
                        <p className="text-[#B8B5C6] text-xs mt-1">PNG, JPG up to 10MB</p>
                      </>
                    )}
                  </div>
                </label>
              </div>

              {/* Material Selector */}
              <div className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10">
                <h3 className="text-xl text-white mb-4">Choose Material</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: 'gold' as const, name: 'Gold', gradient: 'linear-gradient(135deg, #FFD700 0%, #D4AF37 100%)' },
                    { id: 'black' as const, name: 'Black', gradient: 'linear-gradient(135deg, #1C1C1E 0%, #000000 100%)' },
                    { id: 'holographic' as const, name: 'Holographic', gradient: 'linear-gradient(135deg, #FFD700 0%, #5E5CE6 50%, #00FFA3 100%)' },
                  ].map((material) => (
                    <button
                      key={material.id}
                      onClick={() => setSelectedMaterial(material.id)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedMaterial === material.id
                          ? 'border-[#FFD700] scale-105'
                          : 'border-[#FFD700]/10 hover:border-[#FFD700]/30'
                      }`}
                    >
                      <div
                        className="w-full h-16 rounded-lg mb-2"
                        style={{ background: material.gradient }}
                      ></div>
                      <p className="text-white text-sm">{material.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Selector */}
              <div className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10">
                <h3 className="text-xl text-white mb-4">Choose Finish</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'matte' as const, name: 'Matte', description: 'Sophisticated & subtle' },
                    { id: 'glossy' as const, name: 'Glossy', description: 'Shiny & reflective' },
                  ].map((finish) => (
                    <button
                      key={finish.id}
                      onClick={() => setSelectedFinish(finish.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        selectedFinish === finish.id
                          ? 'border-[#FFD700] bg-[#FFD700]/5'
                          : 'border-[#FFD700]/10 hover:border-[#FFD700]/30'
                      }`}
                    >
                      <p className="text-white mb-1">{finish.name}</p>
                      <p className="text-[#B8B5C6] text-xs">{finish.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* AR Preview Button */}
              <button className="w-full px-6 py-4 bg-gradient-to-r from-[#5E5CE6] to-[#00FFA3] text-white rounded-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
                <Smartphone size={20} />
                AR Preview (Mobile)
              </button>
            </motion.div>

            {/* Right: 3D Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="relative" style={{ perspective: '1000px' }}>
                <motion.div
                  animate={{
                    rotateY: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[400px] h-[250px] rounded-2xl shadow-2xl relative overflow-hidden"
                  style={{
                    background: getMaterialGradient(),
                    transform: 'rotateX(5deg)',
                    boxShadow: '0 30px 80px rgba(255, 215, 0, 0.4)',
                    filter: selectedFinish === 'matte' ? 'none' : 'brightness(1.2)',
                  }}
                >
                  {/* Uploaded image overlay */}
                  {uploadedImage && (
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: `url(${uploadedImage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    ></div>
                  )}

                  {/* Card details */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="text-white/90 text-lg tracking-wider">NARDIHA</div>
                      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <CreditCard size={28} className="text-white" />
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-white/60 text-sm mb-2">Card Number</div>
                      <div className="text-white text-xl tracking-widest mb-6">
                        •••• •••• •••• 8888
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-white/60 text-sm">Holder</div>
                          <div className="text-white text-lg">YOUR NAME</div>
                        </div>
                        <div className="text-white text-2xl">🐉</div>
                      </div>
                    </div>
                  </div>

                  {/* Chip */}
                  <div className="absolute top-20 left-8 w-14 h-12 rounded bg-gradient-to-br from-yellow-200 to-yellow-600 opacity-90"></div>
                </motion.div>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 blur-[60px] opacity-40 -z-10"
                  style={{ background: getMaterialGradient() }}
                ></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B) Technical Specifications */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
            className="text-center text-white mb-12"
          >
            Technical Specifications
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-gradient-to-b from-[#1C1C1E] to-transparent rounded-2xl border border-[#FFD700]/10 overflow-hidden"
          >
            <table className="w-full">
              <tbody>
                {[
                  { label: 'Material', value: 'Stainless Steel Premium' },
                  { label: 'Weight', value: '18g premium' },
                  { label: 'Chip', value: 'NFC + EMV Certified' },
                  { label: 'Daily Limit', value: 'Unlimited' },
                  { label: 'Accepted Countries', value: '150+' },
                  { label: 'Cashback', value: 'Up to 3% in NDH' },
                  { label: 'Contactless', value: 'Yes (NFC enabled)' },
                  { label: 'Magnetic Stripe', value: 'Yes (backup)' },
                ].map((spec, index) => (
                  <tr
                    key={index}
                    className={`border-b border-[#FFD700]/10 ${
                      index % 2 === 0 ? 'bg-transparent' : 'bg-[#FFD700]/5'
                    }`}
                  >
                    <td className="px-6 py-4 text-[#FFD700]">{spec.label}</td>
                    <td className="px-6 py-4 text-white text-right">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* C) Security Features - "Maximum Security" */}
      <section className="py-20 bg-gradient-to-b from-[#1C1C1E]/30 to-transparent">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
            className="text-center text-white mb-4"
          >
            Maximum Security
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] text-lg mb-12"
          >
            Your funds protected with bank-level security
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'EMV Certified Chip',
                description: 'Bank-grade encryption for all transactions',
                color: '#00FFA3',
              },
              {
                icon: Zap,
                title: 'Instant Freeze',
                description: 'Lock your card instantly from the app',
                color: '#FFD700',
              },
              {
                icon: Lock,
                title: 'Biometric Auth',
                description: 'Fingerprint or Face ID for app access',
                color: '#5E5CE6',
              },
              {
                icon: Bell,
                title: 'Real-Time Alerts',
                description: 'Instant notifications for every transaction',
                color: '#00FFA3',
              },
              {
                icon: Shield,
                title: 'Fraud Insurance',
                description: '100% protection against unauthorized charges',
                color: '#FFD700',
              },
              {
                icon: Globe,
                title: 'Global Security',
                description: '3D Secure & PCI DSS compliant',
                color: '#5E5CE6',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all group"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon size={28} style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl text-white mb-2">{feature.title}</h3>
                <p className="text-[#B8B5C6]">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* D) Fees & Limits - "Total Transparency" */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
            className="text-center text-white mb-4"
          >
            Total Transparency
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] text-lg mb-12"
          >
            No hidden fees. No surprises. Just clarity.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'No Monthly Fee',
                description: 'For NFT holders',
                icon: CheckCircle,
                highlight: true,
              },
              {
                title: 'No Crypto Exchange Fee',
                description: 'First $1,000/month',
                icon: CheckCircle,
                highlight: true,
              },
              {
                title: 'ATM Withdrawal',
                description: '$2.50 per transaction',
                icon: CheckCircle,
                highlight: false,
              },
              {
                title: 'Card Replacement',
                description: '$15 (lost/stolen)',
                icon: CheckCircle,
                highlight: false,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 rounded-2xl border-2 ${
                  item.highlight
                    ? 'border-[#00FFA3] bg-gradient-to-br from-[#00FFA3]/10 to-transparent'
                    : 'border-[#FFD700]/10 bg-gradient-to-b from-[#1C1C1E] to-transparent'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.highlight ? 'bg-[#00FFA3]/20' : 'bg-[#FFD700]/20'
                    }`}
                  >
                    <item.icon
                      size={24}
                      className={item.highlight ? 'text-[#00FFA3]' : 'text-[#FFD700]'}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-1">{item.title}</h3>
                    <p className="text-[#B8B5C6]">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 max-w-4xl mx-auto bg-gradient-to-br from-[#FFD700]/10 to-transparent p-6 rounded-2xl border border-[#FFD700]/20"
          >
            <p className="text-[#B8B5C6] text-center">
              <strong className="text-[#FFD700]">Pro Tip:</strong> Hold a Nardiha Genesis NFT to unlock zero fees forever 
              and access to exclusive perks like higher cashback rates and priority support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700]/10 to-[#5E5CE6]/10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(36px, 6vw, 64px)',
              }}
              className="text-white mb-6"
            >
              Ready to Design Your Card?
            </h2>
            <p className="text-[#B8B5C6] text-lg mb-8">
              Join thousands of Web3 users spending crypto in the real world
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="#customizer"
                className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform inline-flex items-center justify-center gap-2"
              >
                Start Customizing
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/bundle"
                className="px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors inline-flex items-center justify-center"
              >
                View Bundle with Nari
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
