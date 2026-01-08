import { motion } from 'motion/react';
import { Target, Users, Zap, Shield, Globe, Heart } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'Pushing the boundaries of Web3 technology to create magical experiences.',
      color: '#FFD700',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Built by the community, for the community. Your voice shapes our future.',
      color: '#00FFA3',
    },
    {
      icon: Zap,
      title: 'Fast & Reliable',
      description: 'Real-time market data and instant notifications you can trust.',
      color: '#5E5CE6',
    },
    {
      icon: Shield,
      title: 'Security First',
      description: 'Your data and assets are protected with enterprise-grade security.',
      color: '#FF3B30',
    },
  ];

  const team = [
    { role: 'CEO & Founder', name: 'Alex Chen', avatar: '👨‍💼' },
    { role: 'CTO', name: 'Sarah Kim', avatar: '👩‍💻' },
    { role: 'Head of Design', name: 'Marcus Rodriguez', avatar: '👨‍🎨' },
    { role: 'Community Lead', name: 'Emma Thompson', avatar: '👩‍🚀' },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1
            className="mb-6"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 6vw, 64px)',
              textShadow: '2px 2px 4px rgba(255, 215, 0, 0.3)',
            }}
          >
            Building the Future of Web3
          </h1>
          <p className="text-[#B8B5C6] text-lg max-w-3xl mx-auto">
            Nardiha Genesis Realms is on a mission to make cryptocurrency more human, 
            more tangible, and more magical through innovative physical-digital experiences.
          </p>
        </motion.div>

        {/* Story Section */}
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
                Our Story
              </h2>
              <div className="space-y-4 text-[#B8B5C6]">
                <p>
                  Founded in 2024, Nardiha Genesis Realms emerged from a simple observation: 
                  the crypto world was too cold, too digital, too disconnected from human emotion.
                </p>
                <p>
                  We asked ourselves: what if your portfolio had a guardian? What if market 
                  movements felt less like numbers and more like a journey? What if Web3 
                  could be beautiful, tangible, and emotionally intelligent?
                </p>
                <p>
                  The answer was Nari—a mystical dragon companion that bridges the physical 
                  and digital worlds, turning cold data into warm companionship.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] rounded-3xl blur-[100px] opacity-20"></div>
              <div className="relative bg-gradient-to-br from-[#1C1C1E] to-[#0D0B1A] rounded-3xl p-12 border border-[#FFD700]/20">
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-[#FFD700] text-4xl mb-2">5K+</div>
                    <div className="text-[#B8B5C6]">Guardians Sold</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#FFD700] text-4xl mb-2">150+</div>
                    <div className="text-[#B8B5C6]">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#FFD700] text-4xl mb-2">24/7</div>
                    <div className="text-[#B8B5C6]">Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#FFD700] text-4xl mb-2">99.9%</div>
                    <div className="text-[#B8B5C6]">Uptime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2
            className="text-center mb-12"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(28px, 5vw, 42px)',
            }}
          >
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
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
                  style={{ backgroundColor: `${value.color}20` }}
                >
                  <value.icon size={24} style={{ color: value.color }} />
                </div>
                <h3 className="text-lg mb-3">{value.title}</h3>
                <p className="text-[#B8B5C6] text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2
            className="text-center mb-12"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(28px, 5vw, 42px)',
            }}
          >
            Meet the Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-b from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 text-center hover:border-[#FFD700]/30 transition-all"
              >
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-lg mb-2">{member.name}</h3>
                <p className="text-[#B8B5C6] text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1C1C1E] to-[#0D0B1A] rounded-3xl p-12 border border-[#FFD700]/10"
        >
          <div className="max-w-3xl mx-auto text-center">
            <Globe className="w-16 h-16 text-[#FFD700] mx-auto mb-6" />
            <h2
              className="mb-6"
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(28px, 5vw, 42px)',
              }}
            >
              Our Mission
            </h2>
            <p className="text-[#B8B5C6] text-lg mb-6">
              To make Web3 accessible, emotional, and magical for everyone. We believe 
              technology should enhance human connection, not replace it. Through Nari 
              and future innovations, we're building bridges between the digital and 
              physical worlds.
            </p>
            <div className="flex items-center justify-center gap-2 text-[#FFD700]">
              <Heart size={20} />
              <span>Made with love for the crypto community</span>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
