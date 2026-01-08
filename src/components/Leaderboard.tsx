import { useState } from 'react';
import { Trophy, TrendingUp, Users, Sparkles, Gift } from 'lucide-react';

type TabType = 'holders' | 'spenders' | 'referrers' | 'lucky';

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState<TabType>('holders');

  const topHolders = [
    { rank: 1, username: 'DeFiDragon', naris: 3, ndhTokens: '50.2K', rewards: 3, badge: '🥇' },
    { rank: 2, username: '0xGuardian', naris: 2, ndhTokens: '32.8K', rewards: 2, badge: '🥈' },
    { rank: 3, username: 'CryptoKat', naris: 2, ndhTokens: '28.1K', rewards: 2, badge: '🥉' },
    { rank: 4, username: 'NariLover', naris: 1, ndhTokens: '15.4K', rewards: 1, badge: '4' },
    { rank: 5, username: 'DragonHodler', naris: 1, ndhTokens: '12.8K', rewards: 1, badge: '5' },
    { rank: 6, username: 'Web3Wizard', naris: 1, ndhTokens: '11.2K', rewards: 1, badge: '6' },
    { rank: 7, username: 'NeonDragon', naris: 1, ndhTokens: '9.7K', rewards: 1, badge: '7' },
    { rank: 8, username: 'TokenMaster', naris: 1, ndhTokens: '8.3K', rewards: 1, badge: '8' },
  ];

  const topSpenders = [
    { rank: 1, username: 'CryptoWhale', volume: '$127.5K', cashback: '$3,825', badge: '🥇', level: 'Diamond' },
    { rank: 2, username: 'DeFiDragon', volume: '$89.2K', cashback: '$2,676', badge: '🥈', level: 'Platinum' },
    { rank: 3, username: 'TradingPro', volume: '$67.8K', cashback: '$2,034', badge: '🥉', level: 'Platinum' },
    { rank: 4, username: '0xGuardian', volume: '$54.3K', cashback: '$1,629', badge: '4', level: 'Gold' },
    { rank: 5, username: 'CryptoKat', volume: '$43.1K', cashback: '$1,293', badge: '5', level: 'Gold' },
    { rank: 6, username: 'Web3Wizard', volume: '$38.9K', cashback: '$1,167', badge: '6', level: 'Gold' },
    { rank: 7, username: 'NariLover', volume: '$29.4K', cashback: '$882', badge: '7', level: 'Silver' },
    { rank: 8, username: 'DragonHodler', volume: '$21.7K', cashback: '$651', badge: '8', level: 'Silver' },
  ];

  const topReferrers = [
    { rank: 1, username: 'AmbassadorOne', referrals: 47, bonus: '$7,050', status: 'Elite Ambassador', badge: '🥇' },
    { rank: 2, username: 'DragonEvangelist', referrals: 32, bonus: '$4,800', status: 'Elite Ambassador', badge: '🥈' },
    { rank: 3, username: 'CryptoInfluencer', referrals: 28, bonus: '$4,200', status: 'Ambassador', badge: '🥉' },
    { rank: 4, username: 'Web3Promoter', referrals: 19, bonus: '$2,850', status: 'Ambassador', badge: '4' },
    { rank: 5, username: 'NariEvangelist', referrals: 15, bonus: '$2,250', status: 'Ambassador', badge: '5' },
    { rank: 6, username: 'DeFiSharer', referrals: 12, bonus: '$1,800', status: 'Ambassador', badge: '6' },
    { rank: 7, username: 'DragonAdvocate', referrals: 9, bonus: '$1,350', status: 'Rising Star', badge: '7' },
    { rank: 8, username: 'CommunityBuilder', referrals: 7, bonus: '$1,050', status: 'Rising Star', badge: '8' },
  ];

  const luckyDragons = [
    { rank: 1, username: 'LuckyDragon777', prize: 'Legendary NFT #1', value: '$15,000', badge: '🍀' },
    { rank: 2, username: 'FortuneHolder', prize: 'Golden Nari Variant', value: '$8,500', badge: '✨' },
    { rank: 3, username: 'RareCollector', prize: '10K NDH Tokens', value: '$5,000', badge: '💎' },
    { rank: 4, username: 'DragonWinner', prize: 'Exclusive Merch Pack', value: '$2,500', badge: '🎁' },
    { rank: 5, username: 'DropMaster', prize: '5K NDH Tokens', value: '$2,500', badge: '🌟' },
    { rank: 6, username: 'GiveawayKing', prize: 'VIP Event Access', value: '$1,500', badge: '🎫' },
    { rank: 7, username: 'PrizeClaimer', prize: 'Custom Card Design', value: '$1,000', badge: '🎨' },
    { rank: 8, username: 'WinnerCircle', prize: '2K NDH Tokens', value: '$1,000', badge: '💰' },
  ];

  const tabs = [
    { id: 'holders' as TabType, label: 'Top Holders', icon: Trophy },
    { id: 'spenders' as TabType, label: 'Top Spenders', icon: TrendingUp },
    { id: 'referrers' as TabType, label: 'Top Referrers', icon: Users },
    { id: 'lucky' as TabType, label: 'Lucky Dragons', icon: Sparkles },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'holders':
        return (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#FFD700]/20">
                  <th className="px-4 py-4 text-left text-gray-400">Rank</th>
                  <th className="px-4 py-4 text-left text-gray-400">Guardian</th>
                  <th className="px-4 py-4 text-left text-gray-400">Naris Owned</th>
                  <th className="px-4 py-4 text-left text-gray-400">NDH Tokens</th>
                  <th className="px-4 py-4 text-left text-gray-400">Rewards</th>
                </tr>
              </thead>
              <tbody>
                {topHolders.map((holder) => (
                  <tr
                    key={holder.rank}
                    className="border-b border-[#FFD700]/10 hover:bg-[#FFD700]/5 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <span className="text-2xl">{holder.badge}</span>
                    </td>
                    <td className="px-4 py-4 text-[#FFD700]">{holder.username}</td>
                    <td className="px-4 py-4 text-white">{holder.naris}</td>
                    <td className="px-4 py-4 text-[#00FFA3]">{holder.ndhTokens}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-1">
                        {Array.from({ length: holder.rewards }).map((_, i) => (
                          <Gift key={i} size={20} className="text-[#FFD700]" />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'spenders':
        return (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#FFD700]/20">
                  <th className="px-4 py-4 text-left text-gray-400">Rank</th>
                  <th className="px-4 py-4 text-left text-gray-400">Guardian</th>
                  <th className="px-4 py-4 text-left text-gray-400">Volume</th>
                  <th className="px-4 py-4 text-left text-gray-400">Cashback</th>
                  <th className="px-4 py-4 text-left text-gray-400">Level</th>
                </tr>
              </thead>
              <tbody>
                {topSpenders.map((spender) => (
                  <tr
                    key={spender.rank}
                    className="border-b border-[#FFD700]/10 hover:bg-[#FFD700]/5 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <span className="text-2xl">{spender.badge}</span>
                    </td>
                    <td className="px-4 py-4 text-[#FFD700]">{spender.username}</td>
                    <td className="px-4 py-4 text-white">{spender.volume}</td>
                    <td className="px-4 py-4 text-[#00FFA3]">{spender.cashback}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          spender.level === 'Diamond'
                            ? 'bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/50'
                            : spender.level === 'Platinum'
                            ? 'bg-[#E5E4E2]/20 text-[#E5E4E2] border border-[#E5E4E2]/50'
                            : spender.level === 'Gold'
                            ? 'bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/50'
                            : 'bg-[#C0C0C0]/20 text-[#C0C0C0] border border-[#C0C0C0]/50'
                        }`}
                      >
                        {spender.level}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'referrers':
        return (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#FFD700]/20">
                  <th className="px-4 py-4 text-left text-gray-400">Rank</th>
                  <th className="px-4 py-4 text-left text-gray-400">Ambassador</th>
                  <th className="px-4 py-4 text-left text-gray-400">Referrals</th>
                  <th className="px-4 py-4 text-left text-gray-400">Bonus Earned</th>
                  <th className="px-4 py-4 text-left text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {topReferrers.map((referrer) => (
                  <tr
                    key={referrer.rank}
                    className="border-b border-[#FFD700]/10 hover:bg-[#FFD700]/5 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <span className="text-2xl">{referrer.badge}</span>
                    </td>
                    <td className="px-4 py-4 text-[#FFD700]">{referrer.username}</td>
                    <td className="px-4 py-4 text-white">{referrer.referrals}</td>
                    <td className="px-4 py-4 text-[#00FFA3]">{referrer.bonus}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          referrer.status === 'Elite Ambassador'
                            ? 'bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/50'
                            : referrer.status === 'Ambassador'
                            ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/50'
                            : 'bg-[#00FFA3]/20 text-[#00FFA3] border border-[#00FFA3]/50'
                        }`}
                      >
                        {referrer.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'lucky':
        return (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#FFD700]/20">
                  <th className="px-4 py-4 text-left text-gray-400">Rank</th>
                  <th className="px-4 py-4 text-left text-gray-400">Lucky Guardian</th>
                  <th className="px-4 py-4 text-left text-gray-400">Prize Won</th>
                  <th className="px-4 py-4 text-left text-gray-400">Value</th>
                </tr>
              </thead>
              <tbody>
                {luckyDragons.map((winner) => (
                  <tr
                    key={winner.rank}
                    className="border-b border-[#FFD700]/10 hover:bg-[#FFD700]/5 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <span className="text-2xl">{winner.badge}</span>
                    </td>
                    <td className="px-4 py-4 text-[#FFD700]">{winner.username}</td>
                    <td className="px-4 py-4 text-white">{winner.prize}</td>
                    <td className="px-4 py-4 text-[#00FFA3]">{winner.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1
            className="text-[64px] leading-none mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Top Guardians
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The most active holders and their rewards
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000]'
                    : 'bg-[#0D0B1A] text-gray-300 border border-[#FFD700]/20 hover:border-[#FFD700]/50'
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl overflow-hidden">
          {renderContent()}
        </div>

        {/* Bottom Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
            <Trophy className="text-[#FFD700] mb-3" size={32} />
            <h3
              className="text-2xl mb-2 text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Compete & Win
            </h3>
            <p className="text-gray-400">
              Top 10 holders each month receive exclusive NFT airdrops and bonus NDH tokens.
            </p>
          </div>

          <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
            <TrendingUp className="text-[#00FFA3] mb-3" size={32} />
            <h3
              className="text-2xl mb-2 text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Earn Cashback
            </h3>
            <p className="text-gray-400">
              Use your Metal Card to climb the spenders leaderboard. Up to 3% cashback on every purchase.
            </p>
          </div>

          <div className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6">
            <Users className="text-[#D4AF37] mb-3" size={32} />
            <h3
              className="text-2xl mb-2 text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Grow the Pack
            </h3>
            <p className="text-gray-400">
              Become an Ambassador and earn 15% commission on every referral sale. Elite rewards await.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
