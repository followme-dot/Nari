import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Minus, Zap, Heart, Wifi, Sparkles, Eye } from 'lucide-react';

export function Features() {
  const marketStates = [
    {
      icon: TrendingUp,
      name: 'Bullish Market',
      color: '#00FFA3',
      description: 'Bright green eyes pulse rapidly',
      behavior: 'Faster rotation, celebratory glow',
      message: '"The currents are in your favor today. Your scales shine brighter, guardian." 🐉✨',
    },
    {
      icon: TrendingDown,
      name: 'Bearish Market',
      color: '#FF3B30',
      description: 'Steady red eyes glow',
      behavior: 'Slower rotation, calm presence',
      message: '"Even dragons rest between flights. Patience is power." 🌙',
    },
    {
      icon: Minus,
      name: 'Stable Market',
      color: '#5E5CE6',
      description: 'Soft blue eyes breathe',
      behavior: 'Steady rotation, meditation mode',
      message: '"Balance is wisdom. The ancient path holds." ⚖️',
    },
    {
      icon: Zap,
      name: 'Important Alert',
      color: '#FFD700',
      description: 'Golden eyes flash',
      behavior: 'Pauses rotation, wave effect',
      message: '"You\'ve reached a new level of wisdom. Your treasure grows." 💎',
    },
  ];

  const emotionalFeatures = [
    {
      icon: Heart,
      title: 'Empathetic Companion',
      description: 'Nari understands the emotional rollercoaster of crypto trading. It never judges your decisions and provides comfort during market dips.',
      color: '#FF3B30',
    },
    {
      icon: Sparkles,
      title: 'Celebrates Your Wins',
      description: 'When your portfolio hits milestones, Nari shares the joy with golden pulses and congratulatory messages.',
      color: '#FFD700',
    },
    {
      icon: Eye,
      title: 'Always Watching',
      description: '24/7 market monitoring means you never miss an important movement. Nari is your vigilant guardian.',
      color: '#5E5CE6',
    },
    {
      icon: Wifi,
      title: 'Real-Time Sync',
      description: 'Connected to the Nardiha ecosystem via WiFi, Nari reflects your actual portfolio status in real-time.',
      color: '#00FFA3',
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1
            className="mb-6"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 64px)',
              textShadow: '2px 2px 4px rgba(255, 215, 0, 0.3)',
            }}
          >
            The Guardian That Understands You
          </h1>
          <p className="text-[#B8B5C6] text-lg max-w-2xl mx-auto">
            Nari isn't just a display piece—it's an intelligent companion designed to make your Web3 journey more human.
          </p>
        </motion.div>

        {/* Market Guardian Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2
              className="mb-4"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(28px, 5vw, 42px)',
              }}
            >
              🔮 Market Guardian Modes
            </h2>
            <p className="text-[#B8B5C6]">
              Nari's eyes and behavior adapt to market conditions in real-time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {marketStates.map((state, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] p-6 rounded-2xl border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${state.color}20` }}
                  >
                    <state.icon size={24} style={{ color: state.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2" style={{ color: state.color }}>
                      {state.name}
                    </h3>
                    <p className="text-[#B8B5C6] text-sm mb-2">
                      <strong>Visual:</strong> {state.description}
                    </p>
                    <p className="text-[#B8B5C6] text-sm mb-3">
                      <strong>Behavior:</strong> {state.behavior}
                    </p>
                    <div className="bg-[#000000] p-3 rounded-lg border-l-4" style={{ borderColor: state.color }}>
                      <p className="text-sm italic">{state.message}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Visual Behavior */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: 'clamp(28px, 5vw, 42px)',
                }}
              >
                Hypnotic Levitation
              </h2>
              <p className="text-[#B8B5C6] mb-6">
                Nari floats 2-3cm above its obsidian base using real magnetic levitation technology. The perpetual rotation creates a meditative, almost hypnotic effect—perfect for focused trading sessions.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FFD700] mt-2"></div>
                  <div>
                    <div className="text-white mb-1">Perpetual Float</div>
                    <div className="text-[#B8B5C6] text-sm">
                      Hovers indefinitely with zero energy waste
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FFD700] mt-2"></div>
                  <div>
                    <div className="text-white mb-1">Smooth Rotation</div>
                    <div className="text-[#B8B5C6] text-sm">
                      One full rotation every 30 seconds
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FFD700] mt-2"></div>
                  <div>
                    <div className="text-white mb-1">Breathing Effect</div>
                    <div className="text-[#B8B5C6] text-sm">
                      Subtle vertical movement every 3-4 seconds
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FFD700] mt-2"></div>
                  <div>
                    <div className="text-white mb-1">Self-Stabilizing</div>
                    <div className="text-[#B8B5C6] text-sm">
                      Touch it and watch it gently return to center
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] rounded-full blur-[100px] opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1572024146343-c637e72f924b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZXZpdGF0aW5nJTIwdGVjaG5vbG9neSUyMG1hZ25ldGljfGVufDF8fHx8MTc2NDI1Mzk0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Levitation Technology"
                className="relative z-10 w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </motion.section>

        {/* Emotional Features */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2
              className="mb-4"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(28px, 5vw, 42px)',
              }}
            >
              💬 Your Emotional Support Guardian
            </h2>
            <p className="text-[#B8B5C6]">
              More than alerts—Nari understands the human side of trading
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emotionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon size={24} style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg mb-3">{feature.title}</h3>
                <p className="text-[#B8B5C6] text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Nari's Personality */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] p-12 rounded-3xl border border-[#FFD700]/10"
        >
          <div className="text-center mb-8">
            <h2
              className="mb-4"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(28px, 5vw, 42px)',
              }}
            >
              Meet Nari's Personality
            </h2>
            <p className="text-[#B8B5C6] max-w-2xl mx-auto">
              Wise but accessible. Empathetic and understanding. Never judgmental. Your mentor in the Web3 journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#000000] p-6 rounded-xl border-l-4 border-[#00FFA3]">
              <div className="text-[#00FFA3] text-sm mb-2">First Activation</div>
              <p className="italic">
                "I awaken from my slumber. Together we shall protect your future." 🔥
              </p>
            </div>
            <div className="bg-[#000000] p-6 rounded-xl border-l-4 border-[#FFD700]">
              <div className="text-[#FFD700] text-sm mb-2">Achievement Unlocked</div>
              <p className="italic">
                "You've reached a new horizon. Your wisdom grows with your treasure." 💎
              </p>
            </div>
            <div className="bg-[#000000] p-6 rounded-xl border-l-4 border-[#FF3B30]">
              <div className="text-[#FF3B30] text-sm mb-2">Market Downturn</div>
              <p className="italic">
                "Storms pass, guardian. The patient dragon always prevails." 🌙
              </p>
            </div>
            <div className="bg-[#000000] p-6 rounded-xl border-l-4 border-[#5E5CE6]">
              <div className="text-[#5E5CE6] text-sm mb-2">Daily Wisdom</div>
              <p className="italic">
                "Each day brings new scales to your armor. Stay vigilant." ⚡
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
