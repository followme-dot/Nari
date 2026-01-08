import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Shield, Wifi, CreditCard, Zap, Gift, CheckCircle, ArrowRight, Award, Users, DollarSign, Clock } from 'lucide-react';
import nariImage from "@/assets/Nari.png";

import { useState } from 'react';

export function Home() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  // Stats data
  const stats = [
    { icon: Users, value: '150K+', label: 'Active Users' },
    { icon: DollarSign, value: '$45M+', label: 'Processed' },
    { icon: Award, value: '100M+', label: 'Merchants' },
    { icon: Clock, value: '99.9%', label: 'Uptime' },
  ];

  // Crypto supported
  const cryptos = [
    { name: 'BTC', logo: '₿', color: '#F7931A' },
    { name: 'ETH', logo: 'Ξ', color: '#627EEA' },
    { name: 'USDC', logo: '$', color: '#2775CA' },
    { name: 'USDT', logo: '₮', color: '#26A17B' },
    { name: 'BNB', logo: 'B', color: '#F3BA2F' },
    { name: 'SOL', logo: '◎', color: '#14F195' },
    { name: 'MATIC', logo: 'M', color: '#8247E5' },
    { name: 'NDH', logo: '🐉', color: '#FFD700' },
  ];

  // Testimonials
  const testimonials = [
    {
      name: 'Alex Chen',
      role: 'Crypto Trader',
      avatar: '👨‍💼',
      text: 'Best crypto card I\'ve ever used. The token cashback is incredible.',
      rating: 5,
    },
    {
      name: 'Sarah Kim',
      role: 'Digital Nomad',
      avatar: '👩‍💻',
      text: 'Finally I can use my crypto to pay anywhere in the world.',
      rating: 5,
    },
    {
      name: 'Marcus R.',
      role: 'Entrepreneur',
      avatar: '👨‍🚀',
      text: 'Nari is not just functional, it\'s a work of art. I have it on my desk.',
      rating: 5,
    },
  ];

  // FAQ data
  const faqs = [
    {
      question: 'What is the Nardiha Card?',
      answer: 'A premium metal card that allows you to spend your cryptocurrencies at any merchant worldwide that accepts Visa/Mastercard. It connects to your wallet and automatically converts your tokens when you pay.',
    },
    {
      question: 'What is Nari?',
      answer: 'Nari is a levitating oriental dragon with real magnetic technology that acts as your portfolio guardian. Its LED eyes change color based on the crypto market and connects to the Nardiha DApp.',
    },
    {
      question: 'How does cashback work?',
      answer: 'You earn between 1-8% cashback in NDH tokens for every purchase, depending on your membership level. Tokens are automatically deposited into your wallet.',
    },
    {
      question: 'How much does it cost?',
      answer: 'The card has no monthly fees. The Nari Guardian costs $2,499 USD (includes global shipping). Premium memberships offer additional benefits.',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD700] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6B4E71] rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-full mb-6"
              >
                <span className="text-[#FFD700]">✨ Limited Edition • Genesis Collection</span>
              </motion.div>

              <h1
                className="text-white mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: 'clamp(48px, 8vw, 72px)',
                  lineHeight: '1.1',
                  textShadow: '2px 2px 4px rgba(255, 215, 0, 0.3)',
                }}
              >
                Your crypto. Your style. Your guardian.
              </h1>

              <p
                className="text-[#B8B5C6] mb-8 max-w-[520px]"
                style={{
                  fontSize: 'clamp(16px, 2vw, 20px)',
                  lineHeight: '1.6',
                }}
              >
                With the Nardiha Metal Card and Nari, your Web3 dragon, spend your crypto anywhere with magical protection and token cashback.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/product"
                  className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-center"
                >
                  Get Your Guardian - $2,499
                </Link>
                <Link
                  to="/features"
                  className="px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors text-center"
                >
                  Explore Features
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-12">
                <div className="text-center">
                  <div className="text-[#FFD700] text-3xl mb-1">2K+</div>
                  <div className="text-[#B8B5C6] text-sm">Active Guardians</div>
                </div>
                <div className="text-center">
                  <div className="text-[#FFD700] text-3xl mb-1">24/7</div>
                  <div className="text-[#B8B5C6] text-sm">Market Watch</div>
                </div>
                <div className="text-center">
                  <div className="text-[#FFD700] text-3xl mb-1">∞</div>
                  <div className="text-[#B8B5C6] text-sm">Levitation</div>
                </div>
              </div>
            </motion.div>

            {/* Right: Product Image - Card Style */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative">
                {/* Outer glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] rounded-3xl blur-[120px] opacity-40 animate-pulse"></div>
                
                {/* Card container with premium gold border */}
                <div className="relative z-10 bg-gradient-to-br from-[#0A0A0A] via-[#0D0B1A] to-[#000000] rounded-3xl p-1 shadow-2xl">
                  {/* Ultra-thin gold border */}
                  <div className="absolute inset-0 rounded-3xl border border-[#FFD700]/60 shadow-[0_0_30px_rgba(255,215,0,0.3)]"></div>
                  
                  {/* Inner card with dragon */}
                  <div className="relative bg-gradient-to-br from-[#0D0B1A] to-[#000000] rounded-[22px] overflow-hidden">
                    {/* Subtle grid pattern overlay */}
                    <div className="absolute inset-0 opacity-5" style={{
                      backgroundImage: 'linear-gradient(#FFD700 1px, transparent 1px), linear-gradient(90deg, #FFD700 1px, transparent 1px)',
                      backgroundSize: '50px 50px'
                    }}></div>
                    
                    {/* Golden accent corners */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#FFD700]/40 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#FFD700]/40 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#FFD700]/40 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#FFD700]/40 rounded-br-lg"></div>
                    
                    {/* Main dragon image */}
                    <img
                      src={nariImage}
                      alt="Nari - The Mystical Dragon Guardian"
                      className="relative z-10 w-full h-auto"
                      style={{ 
                        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, rgba(0,0,0,0.95) 100%)'
                      }}
                    />
                    
                    {/* Nardiha branding at bottom */}
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                      <div>
                        <div className="text-[#FFD700] text-xs tracking-widest opacity-60">NARDIHA</div>
                        <div className="text-[#D4AF37] text-[10px] tracking-wider opacity-40">GENESIS REALMS</div>
                      </div>
                      <div className="text-[#FFD700] text-2xl opacity-30">🐉</div>
                    </div>
                  </div>
                </div>

                {/* Floating market indicator */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-[#00FFA3] px-4 py-2 rounded-full text-[#000000] shadow-lg shadow-[#00FFA3]/50 z-20"
                >
                  <span className="flex items-center gap-2">
                    <TrendingUp size={16} />
                    Market Up
                  </span>
                </motion.div>
                
                {/* Levitation indicator */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 bg-[#FFD700]/90 px-4 py-2 rounded-full text-[#000000] shadow-lg shadow-[#FFD700]/50 backdrop-blur-sm z-20"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} />
                    Levitating
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#FFD700] rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#FFD700] rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* A) Features Section - "More Than a Card" */}
      <section className="py-20 relative">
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
            More Than a Card
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] mb-16 max-w-2xl mx-auto"
          >
            A complete Web3 experience combining decentralized finance with a personalized physical guardian
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: CreditCard,
                title: 'Premium Metal Card',
                description: 'Customizable metal design with EMV chip and NFC. Accepted at 100M+ merchants worldwide.',
                color: '#FFD700',
              },
              {
                icon: Zap,
                title: 'Instant Conversion',
                description: 'Automatically converts your crypto to fiat when you pay. No friction, no delays.',
                color: '#00FFA3',
              },
              {
                icon: Gift,
                title: 'Token Cashback',
                description: 'Earn up to 8% in NDH tokens on every purchase. Accumulate and stake for more benefits.',
                color: '#5E5CE6',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-8 rounded-2xl border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all group"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon size={32} style={{ color: feature.color }} />
                </div>
                <h3 className="text-2xl mb-3">{feature.title}</h3>
                <p className="text-[#B8B5C6]">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* B) Nari Preview - "Meet Your Guardian" */}
      <section className="py-20 bg-gradient-to-b from-transparent to-[#1C1C1E]/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] rounded-full blur-[100px] opacity-20"></div>
              <img
                src={nariImage}
                alt="Nari Guardian"
                className="relative z-10 w-full h-auto rounded-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: 'clamp(32px, 5vw, 48px)',
                }}
              >
                Meet Your Guardian
              </h2>
              <p className="text-[#B8B5C6] mb-6 text-lg">
                Nari isn't just a decorative object—it's your companion in the Web3 journey. With real magnetic levitation, 
                the dragon floats perpetually above its obsidian base, rotating slowly while watching over your portfolio.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Permanent magnetic levitation with 360° rotation',
                  'RGB LED eyes reflecting market status',
                  'WiFi/Bluetooth connectivity with Nardiha DApp',
                  'Premium resin construction with metallic finish',
                  'Motivational messages and market alerts',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-[#00FFA3] flex-shrink-0 mt-1" />
                    <span className="text-[#B8B5C6]">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/product"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
              >
                View Nari Guardian
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* C) How It Works - "Your Web3 Journey in 3 Steps" */}
      <section className="py-20">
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
            Your Web3 Journey in 3 Steps
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                number: '1',
                title: 'Connect Your Wallet',
                description: 'Securely link your favorite wallet. Compatible with MetaMask, WalletConnect and more.',
                icon: '🔐',
              },
              {
                number: '2',
                title: 'Design Your Card',
                description: 'Customize your metal card with our 3D configurator. Choose colors, engravings and more.',
                icon: '🎨',
              },
              {
                number: '3',
                title: 'Start Earning',
                description: 'Spend your crypto anywhere and receive NDH token cashback automatically.',
                icon: '💰',
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-8 rounded-2xl border border-[#FFD700]/10 text-center relative">
                  {/* Step number badge */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-[#FFD700] to-[#D4AF37] flex items-center justify-center text-[#000000] text-2xl">
                    {step.number}
                  </div>
                  
                  <div className="text-6xl mb-6 mt-4">{step.icon}</div>
                  <h3 className="text-2xl mb-4">{step.title}</h3>
                  <p className="text-[#B8B5C6]">{step.description}</p>
                </div>

                {/* Arrow between steps */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight size={32} className="text-[#FFD700]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* D) Stats Section - "Numbers That Matter" */}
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
            Numbers That Matter
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-transparent p-8 rounded-2xl border border-[#FFD700]/10 text-center group hover:border-[#FFD700]/30 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFD700]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon size={32} className="text-[#FFD700]" />
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-5xl mb-3 text-[#FFD700]"
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    textShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
                  }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-[#B8B5C6]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* F) Crypto Supported - "Your Favorite Tokens" */}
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
            Your Favorite Tokens
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#B8B5C6] mb-16"
          >
            Convert and spend 50+ cryptocurrencies
          </motion.p>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-6 max-w-4xl mx-auto">
            {cryptos.map((crypto, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group cursor-pointer"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl border-2 transition-all group-hover:scale-110 group-hover:shadow-lg"
                  style={{
                    backgroundColor: `${crypto.color}20`,
                    borderColor: crypto.color,
                    boxShadow: `0 0 20px ${crypto.color}30`,
                  }}
                >
                  {crypto.logo}
                </div>
                <div className="text-center text-[#B8B5C6] text-sm mt-2 group-hover:text-white transition-colors">
                  {crypto.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* G) Testimonials */}
      <section className="py-20 bg-gradient-to-b from-transparent to-[#1C1C1E]/30">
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
            What Our Guardians Say
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <div className="text-white">{testimonial.name}</div>
                    <div className="text-[#B8B5C6] text-sm">{testimonial.role}</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#FFD700]">★</span>
                  ))}
                </div>
                <p className="text-[#B8B5C6] italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* H) FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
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
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent rounded-2xl border border-[#FFD700]/10 overflow-hidden"
              >
                <button
                  onClick={() => setActiveQuestion(activeQuestion === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[#FFD700]/5 transition-colors"
                >
                  <span className="text-lg">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: activeQuestion === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight size={24} className="text-[#FFD700] transform rotate-90" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: activeQuestion === index ? 'auto' : 0,
                    opacity: activeQuestion === index ? 1 : 0,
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

      {/* I) Final CTA - "Join the Revolution" */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={nariImage}
            alt="Background"
            className="w-full h-full object-cover opacity-10 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/80 to-transparent"></div>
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
              Join the Web3 Revolution
            </h2>
            <p className="text-[#B8B5C6] text-xl mb-8">
              Thousands of users are already using their crypto to pay in the real world. What are you waiting for?
            </p>
            
            <Link
              to="/product"
              className="inline-block px-12 py-5 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-xl mb-8"
            >
              Design Your Card Now
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-6 text-[#B8B5C6]">
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-[#00FFA3]" />
                <span>No monthly fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-[#00FFA3]" />
                <span>KYC in 5 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-[#00FFA3]" />
                <span>Free global shipping</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
