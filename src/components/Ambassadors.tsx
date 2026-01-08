import { DollarSign, TrendingUp, Award, Gift, Zap, Users, CheckCircle2, Shield } from 'lucide-react';
import { ImageWithFallback } from "@/components/ImageWithFallback";
import NariImage from "@/assets/Nari.png";

import { toast } from 'sonner';

export default function Ambassadors() {
  const handleApply = () => {
    toast.info('Application form coming soon!', {
      description: 'Connect your wallet to verify holder status',
    });
  };

  const benefits = [
    {
      icon: DollarSign,
      title: '15% Commission',
      description: 'Earn $374.85 per Nari sale ($2,499 × 15%)',
      color: 'text-[#00FFA3]',
    },
    {
      icon: TrendingUp,
      title: 'Milestone Bonuses',
      description: 'Extra $500 at 10 sales, $2,500 at 50, $10,000 at 100',
      color: 'text-[#FFD700]',
    },
    {
      icon: Award,
      title: 'Exclusive Badge',
      description: 'Ambassador role in Discord with special privileges',
      color: 'text-[#D4AF37]',
    },
    {
      icon: Gift,
      title: 'Free Merch',
      description: 'Exclusive Nardiha swag pack for active ambassadors',
      color: 'text-[#FF3B30]',
    },
    {
      icon: Zap,
      title: 'Early Access',
      description: 'First to know about new products and features',
      color: 'text-[#00D4FF]',
    },
    {
      icon: Users,
      title: 'Featured Guardian',
      description: 'Chance to be showcased in our gallery and social media',
      color: 'text-[#9D4EDD]',
    },
  ];

  const steps = [
    {
      number: 1,
      title: 'Apply to the Program',
      description: 'Fill out the application form. Must be a Nari or Card holder.',
    },
    {
      number: 2,
      title: 'Get Your Unique Link',
      description: 'Receive a personalized referral link to track your sales.',
    },
    {
      number: 3,
      title: 'Share & Promote',
      description: 'Share on social media, create content, engage your community.',
    },
    {
      number: 4,
      title: 'Earn Commissions',
      description: 'Get paid 15% for every sale through your link.',
    },
    {
      number: 5,
      title: 'Withdraw Earnings',
      description: 'Cash out in crypto (ETH, USDC) or fiat to your bank.',
    },
  ];

  const topAmbassadors = [
    {
      id: 1,
      username: 'AmbassadorOne',
      avatar: 'https://images.unsplash.com/photo-1758600588319-fa4097ee5208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NjQyNTgxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      sales: 47,
      earnings: '$17,577.95',
      strategy: 'Twitter threads, YouTube reviews, crypto community engagement',
      quote: 'Nardiha changed my trading mindset. Sharing it with others is natural.',
      socials: { twitter: '@AmbassadorOne', youtube: 'AmbassadorOne' },
    },
    {
      id: 2,
      username: 'DragonEvangelist',
      avatar: 'https://images.unsplash.com/photo-1758599543110-f9cf3903a2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN1Y2Nlc3MlMjBtb2Rlcm58ZW58MXx8fHwxNzY0MjU4MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      sales: 32,
      earnings: '$11,995.20',
      strategy: 'Instagram Stories, TikTok unboxings, Discord partnerships',
      quote: 'The product sells itself. I just show people what Nari does.',
      socials: { twitter: '@DragonEvangelist', tiktok: '@DragonEvangelist' },
    },
    {
      id: 3,
      username: 'CryptoInfluencer',
      avatar: 'https://images.unsplash.com/photo-1758600588319-fa4097ee5208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NjQyNTgxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      sales: 28,
      earnings: '$10,495.80',
      strategy: 'Podcasts, blog posts, newsletter features',
      quote: 'Best Web3 product I\'ve promoted. High conversion, happy buyers.',
      socials: { twitter: '@CryptoInfluencer', website: 'cryptoinfluencer.io' },
    },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1
            className="text-[64px] leading-none mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Become a Guardian Ambassador
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Earn crypto by sharing Nardiha with the world
          </p>
          <button
            onClick={handleApply}
            className="px-10 py-5 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-xl"
          >
            Apply Now
          </button>
        </div>

        {/* Benefits Grid */}
        <div className="mb-16">
          <h2
            className="text-4xl mb-8 text-center text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Ambassador Benefits
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 hover:border-[#FFD700]/40 transition-all"
                >
                  <Icon className={`${benefit.color} mb-4`} size={40} />
                  <h3
                    className="text-2xl mb-2 text-[#FFD700]"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2
            className="text-4xl mb-8 text-center text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            How It Works
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-6 bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 hover:border-[#FFD700]/40 transition-all"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-[#FFD700] to-[#D4AF37] flex items-center justify-center text-[#000000] text-xl">
                  {step.number}
                </div>
                <div>
                  <h3
                    className="text-2xl mb-2 text-[#FFD700]"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Earnings Calculator */}
        <div className="mb-16 bg-gradient-to-r from-[#FFD700]/10 to-[#D4AF37]/10 border border-[#FFD700]/20 rounded-xl p-8">
          <h2
            className="text-4xl mb-6 text-center text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Earnings Potential
          </h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#0D0B1A] border border-[#FFD700]/30 rounded-xl p-6 text-center">
              <div className="text-4xl mb-2 text-[#00FFA3]" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                $3,748
              </div>
              <div className="text-gray-400 mb-2">10 Sales/Month</div>
              <div className="text-sm text-[#FFD700]">+ $500 bonus</div>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/30 rounded-xl p-6 text-center">
              <div className="text-4xl mb-2 text-[#00FFA3]" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                $18,742
              </div>
              <div className="text-gray-400 mb-2">50 Sales/Month</div>
              <div className="text-sm text-[#FFD700]">+ $2,500 bonus</div>
            </div>

            <div className="bg-[#0D0B1A] border border-[#FFD700]/30 rounded-xl p-6 text-center">
              <div className="text-4xl mb-2 text-[#00FFA3]" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                $47,485
              </div>
              <div className="text-gray-400 mb-2">100 Sales/Month</div>
              <div className="text-sm text-[#FFD700]">+ $10,000 bonus</div>
            </div>
          </div>

          <p className="text-center text-gray-400 mt-6">
            Based on Nari price of $2,499 with 15% commission
          </p>
        </div>

        {/* Top Ambassadors */}
        <div className="mb-16">
          <h2
            className="text-4xl mb-8 text-center text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Meet Our Top Ambassadors
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {topAmbassadors.map((ambassador) => (
              <div
                key={ambassador.id}
                className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl overflow-hidden hover:border-[#FFD700]/40 transition-all"
              >
                <div className="relative aspect-square">
                  <ImageWithFallback
                    src={ambassador.avatar}
                    alt={ambassador.username}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#FFD700] text-[#000000] rounded-full text-sm flex items-center gap-1">
                    <Award size={16} />
                    Top Ambassador
                  </div>
                </div>

                <div className="p-6">
                  <h3
                    className="text-2xl mb-2 text-[#FFD700]"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {ambassador.username}
                  </h3>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-2xl text-[#00FFA3]">{ambassador.sales}</div>
                      <div className="text-sm text-gray-400">Sales</div>
                    </div>
                    <div>
                      <div className="text-2xl text-[#00FFA3]">{ambassador.earnings}</div>
                      <div className="text-sm text-gray-400">Earned</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-400 mb-1">Strategy:</div>
                    <div className="text-sm text-gray-300">{ambassador.strategy}</div>
                  </div>

                  <div className="mb-4 p-3 bg-[#FFD700]/10 rounded-lg border-l-2 border-[#FFD700]">
                    <p className="text-sm italic text-gray-300">"{ambassador.quote}"</p>
                  </div>

                  <div className="flex gap-2 text-sm text-gray-400">
                    {Object.entries(ambassador.socials).map(([platform, handle]) => (
                      <span key={platform} className="text-[#FFD700]">
                        {handle}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mb-16 max-w-4xl mx-auto">
          <h2
            className="text-4xl mb-8 text-center text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Requirements
          </h2>

          <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[#00FFA3] flex-shrink-0 mt-1" size={24} />
                <div>
                  <div className="text-white mb-1">Be a Nari or Metal Card Holder</div>
                  <div className="text-gray-400 text-sm">
                    You must own at least one Nardiha product to join the program
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[#00FFA3] flex-shrink-0 mt-1" size={24} />
                <div>
                  <div className="text-white mb-1">Active in Community</div>
                  <div className="text-gray-400 text-sm">
                    Verified Discord member with active participation
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[#00FFA3] flex-shrink-0 mt-1" size={24} />
                <div>
                  <div className="text-white mb-1">Social Media Presence</div>
                  <div className="text-gray-400 text-sm">
                    Active on at least one platform (Twitter, YouTube, TikTok, Instagram)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="text-[#FFD700] flex-shrink-0 mt-1" size={24} />
                <div>
                  <div className="text-white mb-1">Genuine Passion for Nardiha</div>
                  <div className="text-gray-400 text-sm">
                    We look for ambassadors who truly believe in our mission and products
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center bg-gradient-to-r from-[#FFD700]/10 to-[#D4AF37]/10 border border-[#FFD700]/20 rounded-xl p-12">
          <h2
            className="text-4xl mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Ready to Join the Pack?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Start earning today by sharing the Nari Guardian with your community
          </p>
          <button
            onClick={handleApply}
            className="px-12 py-5 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform text-xl"
          >
            Apply to Ambassador Program
          </button>
        </div>
      </div>
    </div>
  );
}
