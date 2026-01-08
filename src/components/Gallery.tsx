import { useState } from 'react';
import { Heart, Upload, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { toast } from 'sonner';

export default function Gallery() {
  const [likedPhotos, setLikedPhotos] = useState<Set<number>>(new Set());

  const handleLike = (photoId: number) => {
    setLikedPhotos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(photoId)) {
        newSet.delete(photoId);
      } else {
        newSet.add(photoId);
      }
      return newSet;
    });
  };

  const handleUpload = () => {
    toast.info('Upload feature coming soon! Connect your wallet to verify ownership.');
  };

  // Mock gallery data
  const galleryPhotos = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1744627550030-fba19e445d08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGRlc2slMjBkcmFnb258ZW58MXx8fHwxNzY0MjU3OTc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'DeFiDragon',
      serialNumber: '#0042',
      likes: 342,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1610641563856-4ec0223d7084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd29ya3NwYWNlJTIwdGVjaHxlbnwxfHx8fDE3NjQyNTc5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      username: '0xGuardian',
      serialNumber: '#0137',
      likes: 298,
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1708032565079-f43e698f4db9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwZ2FtaW5nJTIwcm9vbXxlbnwxfHx8fDE3NjQyMjYyMTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'CryptoKat',
      serialNumber: '#0089',
      likes: 421,
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1639917714192-557a6143f788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjQyNTc5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'NariLover',
      serialNumber: '#0201',
      likes: 187,
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1744627550030-fba19e445d08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGRlc2slMjBkcmFnb258ZW58MXx8fHwxNzY0MjU3OTc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'DragonHodler',
      serialNumber: '#0314',
      likes: 256,
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1610641563856-4ec0223d7084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd29ya3NwYWNlJTIwdGVjaHxlbnwxfHx8fDE3NjQyNTc5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'Web3Wizard',
      serialNumber: '#0476',
      likes: 512,
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1708032565079-f43e698f4db9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwZ2FtaW5nJTIwcm9vbXxlbnwxfHx8fDE3NjQyMjYyMTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'NeonDragon',
      serialNumber: '#0523',
      likes: 389,
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1639917714192-557a6143f788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjQyNTc5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      username: 'TokenMaster',
      serialNumber: '#0678',
      likes: 234,
    },
  ];

  const featuredSetup = {
    username: 'DeFiDragon',
    serialNumber: '#0042',
    image: 'https://images.unsplash.com/photo-1744627550030-fba19e445d08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGRlc2slMjBkcmFnb258ZW58MXx8fHwxNzY0MjU3OTc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    social: {
      twitter: '@DeFiDragon',
      discord: 'DeFiDragon#1337',
    },
    interview: [
      {
        question: 'Why did you choose Nari?',
        answer: 'As a crypto trader, I needed an emotional guardian. Nari keeps me grounded during volatile markets.',
      },
      {
        question: 'Favorite feature?',
        answer: 'The LED mood system. When Nari glows red, I know to take a breath before making impulsive trades.',
      },
      {
        question: 'Setup philosophy?',
        answer: 'Clean, minimal, focused. Nari is the centerpiece - everything else supports the workflow.',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1
            className="text-[64px] leading-none mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            The Guardian Pack Grows
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Meet the Nari holders and their unique setups
          </p>
        </div>

        {/* Upload CTA */}
        <div className="mb-16 bg-gradient-to-r from-[#FFD700]/10 to-[#D4AF37]/10 border border-[#FFD700]/20 rounded-xl p-8 text-center">
          <h3
            className="text-3xl mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Show Off Your Setup
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Holders, share your Nari setup with the community! Verify ownership by connecting your wallet.
          </p>
          <button
            onClick={handleUpload}
            className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto"
          >
            <Upload size={20} />
            Share My Setup
          </button>
        </div>

        {/* Featured Setup */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <h2
              className="text-4xl text-[#FFD700]"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Setup of the Week
            </h2>
            <span className="px-3 py-1 bg-[#FFD700] text-[#000000] rounded-full text-sm flex items-center gap-1">
              <CheckCircle2 size={16} />
              Featured Guardian
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8 bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl overflow-hidden">
            <div className="relative aspect-[4/3]">
              <ImageWithFallback
                src={featuredSetup.image}
                alt={`${featuredSetup.username}'s setup`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 px-3 py-1 bg-[#000000]/80 backdrop-blur-lg rounded-full text-[#FFD700] border border-[#FFD700]/30">
                {featuredSetup.serialNumber}
              </div>
            </div>

            <div className="p-8">
              <h3
                className="text-3xl mb-2 text-[#FFD700]"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                @{featuredSetup.username}
              </h3>
              <div className="flex gap-4 mb-6 text-gray-400 text-sm">
                <span>🐦 {featuredSetup.social.twitter}</span>
                <span>💬 {featuredSetup.social.discord}</span>
              </div>

              <div className="space-y-6">
                {featuredSetup.interview.map((item, idx) => (
                  <div key={idx}>
                    <p className="text-[#FFD700] mb-2">{item.question}</p>
                    <p className="text-gray-300">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div>
          <h2
            className="text-4xl mb-8 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Community Gallery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group relative bg-[#0D0B1A] border border-[#FFD700]/10 rounded-xl overflow-hidden hover:border-[#FFD700]/30 transition-all"
              >
                <div className="relative aspect-square">
                  <ImageWithFallback
                    src={photo.image}
                    alt={`${photo.username}'s setup`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Serial Number */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-[#000000]/80 backdrop-blur-lg rounded-full text-xs text-[#FFD700] border border-[#FFD700]/30">
                    {photo.serialNumber}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#FFD700]">@{photo.username}</span>
                    <button
                      onClick={() => handleLike(photo.id)}
                      className="flex items-center gap-1 text-gray-400 hover:text-[#FF3B30] transition-colors"
                    >
                      <Heart
                        size={18}
                        className={likedPhotos.has(photo.id) ? 'fill-[#FF3B30] text-[#FF3B30]' : ''}
                      />
                      <span className="text-sm">
                        {photo.likes + (likedPhotos.has(photo.id) ? 1 : 0)}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">
            Join the pack and share your guardian with the world
          </p>
          <button
            onClick={handleUpload}
            className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform inline-flex items-center gap-2"
          >
            <Upload size={20} />
            Upload Your Setup
          </button>
        </div>
      </div>
    </div>
  );
}
