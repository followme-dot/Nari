import { motion } from 'motion/react';
import { MessageCircle, Users, Calendar, Trophy, Twitter, Github } from 'lucide-react';

export function Community() {
  const stats = [
    { icon: Users, label: 'Members', value: '12.5K+', color: '#FFD700' },
    { icon: MessageCircle, label: 'Messages Daily', value: '5K+', color: '#00FFA3' },
    { icon: Calendar, label: 'Events/Month', value: '15+', color: '#5E5CE6' },
    { icon: Trophy, label: 'Active Campaigns', value: '8', color: '#FF3B30' },
  ];

  const channels = [
    {
      name: 'Discord',
      description: 'Join our vibrant Discord community for real-time discussions, support, and exclusive updates.',
      icon: MessageCircle,
      members: '10.2K',
      color: '#5E5CE6',
      link: '#',
    },
    {
      name: 'Twitter',
      description: 'Follow us for the latest news, product updates, and community highlights.',
      icon: Twitter,
      members: '8.5K',
      color: '#FFD700',
      link: '#',
    },
    {
      name: 'Forum',
      description: 'Deep dive into technical discussions, feature requests, and community governance.',
      icon: Github,
      members: '3.2K',
      color: '#00FFA3',
      link: '#',
    },
  ];

  const events = [
    {
      title: 'Nari Collectors AMA',
      date: 'Dec 15, 2025',
      time: '6:00 PM UTC',
      type: 'Virtual Event',
      color: '#FFD700',
    },
    {
      title: 'Community Trading Contest',
      date: 'Dec 20-27, 2025',
      time: 'All Week',
      type: 'Competition',
      color: '#00FFA3',
    },
    {
      title: 'Web3 Workshop Series',
      date: 'Every Friday',
      time: '5:00 PM UTC',
      type: 'Educational',
      color: '#5E5CE6',
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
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
            Join the Nardiha Community
          </h1>
          <p className="text-[#B8B5C6] text-lg max-w-2xl mx-auto">
            Connect with fellow guardians, share experiences, and shape the future of Web3 together.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 text-center"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <stat.icon size={24} style={{ color: stat.color }} />
                </div>
                <div className="text-3xl mb-2" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-[#B8B5C6] text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Channels Section */}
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
            Connect With Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {channels.map((channel, index) => (
              <motion.a
                key={index}
                href={channel.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all group"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${channel.color}20` }}
                >
                  <channel.icon size={32} style={{ color: channel.color }} />
                </div>
                <h3 className="text-xl mb-3">{channel.name}</h3>
                <p className="text-[#B8B5C6] text-sm mb-4">{channel.description}</p>
                <div className="flex items-center gap-2">
                  <Users size={16} style={{ color: channel.color }} />
                  <span className="text-sm" style={{ color: channel.color }}>
                    {channel.members} members
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* Upcoming Events */}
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
            Upcoming Events
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all"
              >
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs mb-4"
                  style={{ backgroundColor: `${event.color}20`, color: event.color }}
                >
                  {event.type}
                </div>
                <h3 className="text-xl mb-3">{event.title}</h3>
                <div className="space-y-2 text-[#B8B5C6] text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🕐</span>
                    <span>{event.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1C1C1E] to-[#0D0B1A] rounded-3xl p-12 border border-[#FFD700]/10 text-center"
        >
          <h2
            className="mb-6"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(28px, 5vw, 42px)',
            }}
          >
            Ready to Join?
          </h2>
          <p className="text-[#B8B5C6] text-lg mb-8 max-w-2xl mx-auto">
            Become part of a global community of Web3 enthusiasts, traders, and collectors. 
            Your guardian journey starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
            >
              Join Discord
            </a>
            <a
              href="#"
              className="px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 transition-colors"
            >
              Follow on Twitter
            </a>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
