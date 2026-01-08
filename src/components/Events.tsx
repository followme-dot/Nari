import { Calendar, MapPin, Clock, Video, Users, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { toast } from 'sonner';

export default function Events() {
  const handleRSVP = (eventName: string) => {
    toast.success(`RSVP confirmed for ${eventName}!`, {
      description: 'Check your email for event details',
    });
  };

  const upcomingEvents = [
    {
      id: 1,
      title: 'AMA with the Team',
      date: 'December 15, 2025',
      time: '6:00 PM EST',
      type: 'Online',
      platform: 'Discord Stage',
      description: 'Join the founders for a deep dive into the Nardiha roadmap, Q4 milestones, and community questions.',
      spots: 'Unlimited',
      image: 'https://images.unsplash.com/photo-1684498431926-03930820b236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMGNvbmZlcmVuY2V8ZW58MXx8fHwxNzY0MjU4MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      title: 'Nari Series 2 Reveal',
      date: 'December 22, 2025',
      time: '8:00 PM EST',
      type: 'Online',
      platform: 'YouTube Livestream',
      description: 'The moment you\'ve been waiting for - the reveal of Nari Series 2 with exclusive first-look at new colorways and features.',
      spots: 'Unlimited',
      image: 'https://images.unsplash.com/photo-1684498431926-03930820b236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMGNvbmZlcmVuY2V8ZW58MXx8fHwxNzY0MjU4MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'Holders Meetup - Madrid',
      date: 'January 10, 2026',
      time: '7:00 PM CET',
      type: 'In-Person',
      platform: 'WeWork Castellana',
      description: 'An exclusive evening for Nari holders in Madrid. Network, share setups, and connect with fellow guardians.',
      spots: '50 spots remaining',
      image: 'https://images.unsplash.com/photo-1576085898323-218337e3e43c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwbWVldHVwJTIwZXZlbnR8ZW58MXx8fHwxNzY0MjU4MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      holdersOnly: true,
    },
    {
      id: 4,
      title: 'Trading Workshop with Top Traders',
      date: 'January 20, 2026',
      time: '5:00 PM EST',
      type: 'Online',
      platform: 'Zoom + Discord',
      description: 'Learn from professional crypto traders. Strategies, risk management, and how Nari helps maintain emotional discipline.',
      spots: '100 spots available',
      image: 'https://images.unsplash.com/photo-1684498431926-03930820b236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMGNvbmZlcmVuY2V8ZW58MXx8fHwxNzY0MjU4MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const pastEvents = [
    {
      id: 1,
      title: 'Genesis Launch Party',
      date: 'November 1, 2025',
      type: 'Online',
      attendees: 2847,
      recording: 'https://youtube.com',
      highlights: 'First 1,000 Nari guardians revealed, $50K NDH airdrop, exclusive NFT minting.',
    },
    {
      id: 2,
      title: 'NYC Crypto Summit Booth',
      date: 'October 15, 2025',
      type: 'In-Person',
      attendees: 342,
      photos: true,
      highlights: 'Live Nari demonstrations, Metal Card customization station, meet the team.',
    },
    {
      id: 3,
      title: 'Tokenomics Deep Dive',
      date: 'September 28, 2025',
      type: 'Online',
      attendees: 1523,
      recording: 'https://youtube.com',
      highlights: 'NDH token utility explained, staking rewards announced, roadmap Q&A.',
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
            Events with Soul
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Meetups, AMAs, launches, and more from the Nardiha community
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h2
            className="text-4xl mb-8 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Upcoming Events
          </h2>

          <div className="grid gap-8">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl overflow-hidden hover:border-[#FFD700]/40 transition-all"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Image */}
                  <div className="relative aspect-video md:aspect-square">
                    <ImageWithFallback
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    {event.holdersOnly && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-[#FFD700] text-[#000000] rounded-full text-sm">
                        Holders Only
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="md:col-span-2 p-6">
                    <h3
                      className="text-3xl mb-3 text-[#FFD700]"
                      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      {event.title}
                    </h3>

                    <div className="flex flex-wrap gap-4 mb-4 text-gray-300">
                      <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-[#FFD700]" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={18} className="text-[#FFD700]" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        {event.type === 'Online' ? (
                          <Video size={18} className="text-[#FFD700]" />
                        ) : (
                          <MapPin size={18} className="text-[#FFD700]" />
                        )}
                        {event.type} - {event.platform}
                      </div>
                    </div>

                    <p className="text-gray-400 mb-4">{event.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users size={16} />
                        {event.spots}
                      </div>

                      <button
                        onClick={() => handleRSVP(event.title)}
                        className="px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform"
                      >
                        RSVP Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h2
            className="text-4xl mb-8 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Past Events
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <div
                key={event.id}
                className="bg-[#0D0B1A] border border-[#FFD700]/20 rounded-xl p-6 hover:border-[#FFD700]/40 transition-all"
              >
                <h3
                  className="text-2xl mb-2 text-[#FFD700]"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  {event.title}
                </h3>

                <div className="flex items-center gap-4 mb-3 text-gray-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-1">
                    {event.type === 'Online' ? <Video size={14} /> : <MapPin size={14} />}
                    {event.type}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4 text-[#00FFA3]">
                  <Users size={16} />
                  <span>{event.attendees.toLocaleString()} attendees</span>
                </div>

                <p className="text-gray-400 text-sm mb-4">{event.highlights}</p>

                {event.recording && (
                  <a
                    href={event.recording}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#FFD700] hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    <ExternalLink size={16} />
                    Watch Recording
                  </a>
                )}

                {event.photos && (
                  <button className="flex items-center gap-2 text-[#FFD700] hover:text-[#D4AF37] transition-colors text-sm">
                    <ExternalLink size={16} />
                    View Photos
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Calendar CTA */}
        <div className="mt-16 bg-gradient-to-r from-[#FFD700]/10 to-[#D4AF37]/10 border border-[#FFD700]/20 rounded-xl p-8 text-center">
          <Calendar className="text-[#FFD700] mx-auto mb-4" size={48} />
          <h3
            className="text-3xl mb-4 text-[#FFD700]"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Never Miss an Event
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe to our calendar and get notifications for all upcoming Nardiha events, AMAs, and community gatherings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-[#000000] rounded-lg hover:scale-105 transition-transform">
              Add to Google Calendar
            </button>
            <button className="px-8 py-4 bg-[#0D0B1A] text-[#FFD700] border border-[#FFD700]/30 rounded-lg hover:bg-[#FFD700]/10 transition-all">
              Subscribe to iCal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
