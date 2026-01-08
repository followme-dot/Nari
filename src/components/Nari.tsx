import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Wifi, 
  Heart, 
  Bell, 
  Zap,
  Shield,
  Gift,
  Award,
  CheckCircle,
  Play,
  ChevronDown,
  Package,
  Star,
  TrendingUp,
  X
} from 'lucide-react';
import nariImage from "@/assets/Nari.png";

import { useCart } from '../CartContext';
import { toast } from 'sonner';

export function Nari() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const { addToCart } = useCart();

  const remainingUnits = 3847;
  const totalUnits = 5000;
  const percentage = (remainingUnits / totalUnits) * 100;

  const handleAddToCart = () => {
    addToCart({
      id: 'nari-guardian',
      name: 'Nari Guardian Dragon',
      price: 2499,
      image: nariImage,
    });
    toast.success('Nari added to cart!');
  };

  const moodStates = [
    { emoji: '📈', color: '#00FFA3', label: 'GREEN', description: 'Bullish' },
    { emoji: '📉', color: '#FF3B30', label: 'RED', description: 'Bearish' },
    { emoji: '💤', color: '#5E5CE6', label: 'BLUE', description: 'Stable' },
    { emoji: '⚡', color: '#FFD700', label: 'GOLD', description: 'Alert' },
  ];

  const messages = [
    "Great day to be a holder. Your scales shine bright.",
    "Dragons know how to wait. Patience, guardian.",
    "New ATH in your portfolio! 🔥",
    "The market is sideways, but you're not. Keep building.",
  ];

  const techSpecs = [
    { label: 'Dimensions', value: '18×12×8 cm' },
    { label: 'Weight (dragon)', value: '150g' },
    { label: 'Base', value: 'Ø 15cm × 2.5cm' },
    { label: 'Connectivity', value: 'WiFi 2.4GHz + BT 5.0' },
    { label: 'Power', value: 'USB-C (5V/2A)' },
    { label: 'LEDs', value: 'RGB Programmable' },
    { label: 'App Compatible', value: 'iOS 14+ / Android 10+' },
    { label: 'Warranty', value: '2 years' },
  ];

  const boxContents = [
    { icon: '🐉', text: 'Nari Dragon (numbered)' },
    { icon: '🧲', text: 'Magnetic levitation base' },
    { icon: '🔌', text: 'Premium USB-C cable (2m, gold braided)' },
    { icon: '🔋', text: 'International power adapter' },
    { icon: '📖', text: 'Illustrated activation manual' },
    { icon: '🎫', text: 'Authenticity card with NFT code' },
    { icon: '✨', text: 'Exclusive sticker pack' },
    { icon: '💬', text: 'Access to holders-only Discord' },
  ];

  const comparison = [
    { feature: 'Physical Levitation', nari: true, common: false, display: false },
    { feature: 'Crypto Connected', nari: true, common: false, display: false },
    { feature: 'Emotional Companion', nari: true, common: false, display: false },
    { feature: 'NFT Collectible', nari: true, common: false, display: false },
    { feature: 'Limited Edition', nari: true, common: false, display: false },
    { feature: 'Price', nari: '$2,499', common: '$20-80', display: '$150-300' },
  ];

  const benefits = [
    { icon: '🏆', text: 'NFT Founder Badge' },
    { icon: '🎁', text: 'Monthly NDH airdrop' },
    { icon: '🎟️', text: 'Priority access to Series 2' },
    { icon: '👥', text: 'Private Discord channel' },
  ];

  const testimonials = [
    {
      title: 'How Nari helped me not sell at the bottom',
      author: 'Alex M.',
      duration: '8:24',
      thumbnail: 'gradient-1',
    },
    {
      title: 'My trading setup improved 100% with Nari',
      author: 'Sarah K.',
      duration: '5:12',
      thumbnail: 'gradient-2',
    },
    {
      title: 'Unboxing + first activation of Nari',
      author: 'Marcus R.',
      duration: '12:05',
      thumbnail: 'gradient-3',
    },
  ];

  const faqs = [
    {
      question: 'Do I need the card to use Nari?',
      answer: 'No! Nari works independently. You can connect it to your portfolio through the Nardiha DApp without having the card. However, the bundle offers better value and exclusive benefits.',
    },
    {
      question: 'Does it work without internet?',
      answer: 'Nari will continue to levitate and display its last known status without internet, but it needs WiFi connection to receive real-time market updates and send notifications.',
    },
    {
      question: 'Can I program my own alerts?',
      answer: 'Absolutely! Through the Nardiha DApp you can customize price alerts, percentage movements, specific tokens to monitor, and even the tone of the motivational messages.',
    },
    {
      question: 'What happens if it falls?',
      answer: 'Nari is designed to be durable, but accidents happen. It has a 2-year warranty that covers manufacturing defects. Accidental damage can be covered with optional insurance ($29/year).',
    },
    {
      question: 'How much electricity does it consume?',
      answer: 'Less than 5W, similar to an LED night light. Running 24/7, it costs approximately $0.50-1.50 per month depending on your electricity rate.',
    },
    {
      question: 'Can I customize the LED color?',
      answer: 'The market-reactive colors (green/red/blue/gold) are preset, but you can adjust brightness and enable "meditation mode" with custom colors when market is closed.',
    },
    {
      question: 'Does it have a warranty?',
      answer: '2-year manufacturer warranty covering defects and malfunctions. Extended 3-year warranty available for $49.',
    },
    {
      question: 'Can I buy more than one?',
      answer: 'Yes! Many guardians buy multiple Naris for different locations or as gifts. Orders of 3+ receive a 10% discount automatically.',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD700] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#5E5CE6] rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 bg-[#FF3B30]/20 border border-[#FF3B30]/50 rounded-full mb-6"
              >
                <span className="text-[#FF3B30]">🔥 Only {remainingUnits.toLocaleString()} units in Series 1</span>
              </motion.div>

              <h1
                className="text-white mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: 'clamp(40px, 8vw, 72px)',
                  lineHeight: '1.1',
                  textShadow: '2px 2px 4px rgba(255, 215, 0, 0.3)',
                }}
              >
                Nari: The Dragon That Protects Your Future
              </h1>

              <p
                className="text-[#B8B5C6] mb-8"
                style={{
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  lineHeight: '1.6',
                }}
              >
                It's not decoration. It's your emotional companion in the chaos of the market.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
                >
                  Adopt Nari - $2,499
                </button>
                <button
                  onClick={() => setShowVideoModal(true)}
                  className="px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Play size={20} />
                  See in Action
                </button>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-[#FFD700] text-2xl mb-1">5,000</div>
                  <div className="text-[#B8B5C6] text-sm">Limited Units</div>
                </div>
                <div className="text-center">
                  <div className="text-[#FFD700] text-2xl mb-1">24/7</div>
                  <div className="text-[#B8B5C6] text-sm">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="text-[#FFD700] text-2xl mb-1">∞</div>
                  <div className="text-[#B8B5C6] text-sm">Levitation</div>
                </div>
              </div>
            </motion.div>

            {/* Right: 3D Product */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] rounded-full blur-[100px] opacity-40 animate-pulse"></div>
                
                {/* Animated Nari */}
                <motion.img
                  animate={{ 
                    y: [0, -20, 0],
                    rotateY: [0, 360],
                  }}
                  transition={{ 
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    rotateY: { duration: 20, repeat: Infinity, ease: "linear" }
                  }}
                  src={nariImage}
                  alt="Nari Dragon Guardian"
                  className="relative z-10 w-full h-auto"
                  style={{ transformStyle: 'preserve-3d' }}
                />

                {/* Floating indicators */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-10 right-10 bg-[#00FFA3] px-4 py-2 rounded-full text-[#000000] shadow-lg shadow-[#00FFA3]/50"
                >
                  <span className="flex items-center gap-2">
                    <TrendingUp size={16} />
                    Live Market
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* A) Product Showcase */}
      <section className="py-20 bg-gradient-to-b from-transparent to-[#1C1C1E]/30">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            Technology That Feels Like Magic
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] text-lg mb-12"
          >
            Real magnetic levitation meets emotional AI
          </motion.p>

          {/* Image Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-square rounded-2xl overflow-hidden border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all group cursor-pointer"
              >
                <img
                  src={nariImage}
                  alt={`Nari view ${i}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white">View {i}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button className="px-6 py-3 bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/20 transition-all">
              View Unboxing Experience
            </button>
          </div>
        </div>
      </section>

      {/* B) How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            Magic Explained
          </motion.h2>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* Connection lines */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FFD700] via-[#5E5CE6] to-[#00FFA3] opacity-30"></div>

              {[
                { step: '1', title: 'Connect to WiFi', desc: 'Setup in 2 minutes', icon: Wifi, color: '#FFD700' },
                { step: '2', title: 'Sync with DApp', desc: 'Link your wallet', icon: Zap, color: '#5E5CE6' },
                { step: '3', title: '24/7 Monitoring', desc: 'Tracks portfolio', icon: Shield, color: '#00FFA3' },
                { step: '4', title: 'Real-Time Alerts', desc: 'Emotional feedback', icon: Bell, color: '#FFD700' },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative z-10 text-center"
                >
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-[#000000] shadow-lg"
                    style={{ backgroundColor: `${step.color}20`, borderColor: step.color }}
                  >
                    <step.icon size={32} style={{ color: step.color }} />
                  </div>
                  <div
                    className="text-4xl mb-2"
                    style={{ 
                      fontFamily: 'Bebas Neue, sans-serif',
                      color: step.color 
                    }}
                  >
                    {step.step}
                  </div>
                  <h3 className="text-xl text-white mb-2">{step.title}</h3>
                  <p className="text-[#B8B5C6] text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C) Features Deep Dive */}
      <section className="py-20 bg-gradient-to-b from-[#1C1C1E]/30 to-transparent">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            Features Deep Dive
          </motion.h2>

          {/* 1. Magnetic Levitation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-6xl mb-4">🧲</div>
                <h3 className="text-4xl mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Real Levitation, No Tricks
                </h3>
                <p className="text-[#B8B5C6] text-lg mb-6">
                  Synchronized electromagnet system. Floats 2.5cm above base. 
                  Perpetual and silent rotation. Consumes less than 5W.
                </p>
                <ul className="space-y-3">
                  {[
                    'Permanent magnetic levitation',
                    '360° smooth rotation',
                    'Auto-stabilization technology',
                    'Silent operation (0dB)',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-[#00FFA3] flex-shrink-0" />
                      <span className="text-[#B8B5C6]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <motion.img
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  src={nariImage}
                  alt="Levitation"
                  className="w-full rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent rounded-2xl"></div>
              </div>
            </div>
          </motion.div>

          {/* 2. Mood Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto mb-20"
          >
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-4xl mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Read the Market at a Glance
              </h3>
              <p className="text-[#B8B5C6] text-lg">
                Nari's eyes change color based on market conditions
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {moodStates.map((mood, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border-2 text-center"
                  style={{ borderColor: mood.color }}
                >
                  <div className="text-5xl mb-3">{mood.emoji}</div>
                  <div 
                    className="text-2xl mb-2"
                    style={{ 
                      fontFamily: 'Bebas Neue, sans-serif',
                      color: mood.color 
                    }}
                  >
                    {mood.label}
                  </div>
                  <div className="text-[#B8B5C6]">{mood.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3. Emotional AI */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto mb-20"
          >
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">❤️</div>
              <h3 className="text-4xl mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Messages When You Need Them Most
              </h3>
              <p className="text-[#B8B5C6] text-lg">
                Personalized motivational messages based on market conditions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-[#FFD700]/10 to-transparent p-6 rounded-2xl border border-[#FFD700]/20 relative"
                >
                  <div className="absolute top-4 left-4 text-3xl">💬</div>
                  <p className="text-white text-lg pl-12">"{message}"</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 4. Smart Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🔔</div>
              <h3 className="text-4xl mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Alerts That Matter
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Customizable price alerts',
                'Major whale movements',
                'Optimal gas fees for transactions',
                'Relevant news for your portfolio',
              ].map((alert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#1C1C1E] to-transparent rounded-xl border border-[#FFD700]/10"
                >
                  <Bell className="text-[#FFD700] flex-shrink-0" size={24} />
                  <span className="text-white">{alert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* D) Tech Specs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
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
                {techSpecs.map((spec, index) => (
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

      {/* E) What's in the Box */}
      <section className="py-20 bg-gradient-to-b from-[#1C1C1E]/30 to-transparent">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            What's in the Box
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] text-lg mb-12"
          >
            Premium unboxing experience worthy of a dragon
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {boxContents.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 text-center hover:border-[#FFD700]/30 transition-all group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <p className="text-[#B8B5C6]">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* F) Limited Edition Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2
              className="mb-4"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(36px, 6vw, 56px)',
              }}
            >
              Series 1: Founders Edition
            </h2>
            <p className="text-[#B8B5C6] text-lg mb-8">
              Only 5,000 Naris will be minted in Series 1. Each one numbered, 
              authenticated on blockchain, and accompanied by an exclusive NFT.
            </p>

            {/* Counter */}
            <div className="bg-gradient-to-br from-[#FFD700]/20 to-transparent p-8 rounded-2xl border-2 border-[#FFD700] mb-8">
              <div className="text-5xl text-[#FFD700] mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Remaining: {remainingUnits.toLocaleString()} / {totalUnits.toLocaleString()}
              </div>
              <div className="w-full bg-[#1C1C1E] rounded-full h-6 mb-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-gradient-to-r from-[#FFD700] to-[#D4AF37] h-full rounded-full"
                ></motion.div>
              </div>
              <div className="text-[#B8B5C6]">{percentage.toFixed(2)}% Available</div>
            </div>

            {/* Benefits */}
            <h3 className="text-2xl text-white mb-6">Exclusive Series 1 Benefits:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-4 rounded-xl border border-[#FFD700]/10"
                >
                  <div className="text-3xl mb-2">{benefit.icon}</div>
                  <p className="text-[#B8B5C6] text-sm">{benefit.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* G) Nari vs Alternatives */}
      <section className="py-20 bg-gradient-to-b from-[#1C1C1E]/30 to-transparent">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            Nari vs Alternatives
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-b from-[#1C1C1E] to-transparent rounded-2xl border border-[#FFD700]/10 overflow-hidden"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#FFD700]/20">
                  <th className="px-6 py-4 text-left text-[#FFD700]">Feature</th>
                  <th className="px-6 py-4 text-center text-[#FFD700]">Nari</th>
                  <th className="px-6 py-4 text-center text-gray-400">Common Figure</th>
                  <th className="px-6 py-4 text-center text-gray-400">Smart Display</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr
                    key={index}
                    className={`border-b border-[#FFD700]/10 ${
                      index % 2 === 0 ? 'bg-transparent' : 'bg-[#FFD700]/5'
                    }`}
                  >
                    <td className="px-6 py-4 text-white">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.nari === 'boolean' ? (
                        row.nari ? (
                          <CheckCircle className="mx-auto text-[#00FFA3]" size={24} />
                        ) : (
                          <X className="mx-auto text-[#FF3B30]" size={24} />
                        )
                      ) : (
                        <span className="text-[#FFD700]">{row.nari}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      {typeof row.common === 'boolean' ? (
                        row.common ? (
                          <CheckCircle className="mx-auto text-[#00FFA3]" size={24} />
                        ) : (
                          <X className="mx-auto text-gray-400" size={24} />
                        )
                      ) : (
                        row.common
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      {typeof row.display === 'boolean' ? (
                        row.display ? (
                          <CheckCircle className="mx-auto text-[#00FFA3]" size={24} />
                        ) : (
                          <X className="mx-auto text-gray-400" size={24} />
                        )
                      ) : (
                        row.display
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* H) User Stories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            Guardian Stories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] text-lg mb-12"
          >
            Real experiences from Nari guardians
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div
                  className="relative aspect-video rounded-2xl overflow-hidden mb-4 border border-[#FFD700]/10 group-hover:border-[#FFD700]/30 transition-all"
                  style={{
                    background: video.thumbnail === 'gradient-1' 
                      ? 'linear-gradient(135deg, #FFD700 0%, #5E5CE6 100%)'
                      : video.thumbnail === 'gradient-2'
                      ? 'linear-gradient(135deg, #00FFA3 0%, #FFD700 100%)'
                      : 'linear-gradient(135deg, #5E5CE6 0%, #FF3B30 100%)'
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="w-16 h-16 rounded-full bg-[#FFD700] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={24} className="text-[#000000] ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 rounded-full text-white text-sm">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-white mb-1 group-hover:text-[#FFD700] transition-colors">
                  {video.title}
                </h3>
                <p className="text-[#B8B5C6] text-sm">by {video.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* I) FAQ */}
      <section className="py-20 bg-gradient-to-b from-[#1C1C1E]/30 to-transparent">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 56px)',
            }}
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent rounded-2xl border border-[#FFD700]/10 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[#FFD700]/5 transition-colors"
                >
                  <span className="text-lg text-white pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={24} className="text-[#FFD700] flex-shrink-0" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: activeFaq === index ? 'auto' : 0,
                    opacity: activeFaq === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 text-[#B8B5C6]">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* J) Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={nariImage}
            alt="Background"
            className="w-full h-full object-cover opacity-10 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2
              className="mb-6"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(36px, 6vw, 64px)',
                textShadow: '2px 2px 4px rgba(255, 215, 0, 0.3)',
              }}
            >
              Dragons Don't Wait
            </h2>
            <p className="text-[#B8B5C6] text-xl mb-8">
              Only {remainingUnits.toLocaleString()} Naris from Series 1 available. Once sold out, 
              they'll only be available on the secondary market.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={handleAddToCart}
                className="px-12 py-5 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-xl"
              >
                Adopt Nari Now - $2,499
              </button>
              <Link
                to="/bundle"
                className="px-12 py-5 bg-transparent border-2 border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors text-xl inline-flex items-center justify-center"
              >
                Add to Wishlist ♡
              </Link>
            </div>

            {/* Payment options */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-[#B8B5C6]">
              <div className="flex items-center gap-2">
                💳 <span>Card</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-[#FFD700]"></div>
              <div className="flex items-center gap-2">
                ₿ <span>Crypto</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-[#FFD700]"></div>
              <div className="flex items-center gap-2">
                💰 <span>Financing (3×$833)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="relative max-w-4xl w-full aspect-video bg-[#1C1C1E] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              <X size={24} className="text-white" />
            </button>
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-[#B8B5C6]">Video player would load here</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
