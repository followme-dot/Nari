import { Link } from 'react-router-dom';
import { Twitter, MessageCircle, Instagram, Youtube, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-[#FFD700]/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Logo & Tagline */}
        <div className="text-center mb-12">
          <div className="text-3xl mb-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            <span className="text-[#FFD700]">NARDIHA</span>
            <span className="text-[#D4AF37] opacity-60 text-lg ml-2">Genesis Realms</span>
          </div>
          <p className="text-[#B8B5C6] text-lg">
            Web3 Finance with Soul
          </p>
        </div>

        {/* 4 Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* PRODUCTS */}
          <div>
            <h3
              className="text-[#FFD700] mb-4 text-lg"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Products
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/card" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Metal Card
                </Link>
              </li>
              <li>
                <Link to="/nari" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Nari
                </Link>
              </li>
              <li>
                <Link to="/card" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Bundle
                </Link>
              </li>
              <li>
                <Link to="/tech-specs" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Compare
                </Link>
              </li>
            </ul>
          </div>

          {/* COMMUNITY */}
          <div>
            <h3
              className="text-[#FFD700] mb-4 text-lg"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Community
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://discord.gg/nardiha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors"
                >
                  Discord
                </a>
              </li>
              <li>
                <Link to="/gallery" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/ambassadors" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Ambassadors
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3
              className="text-[#FFD700] mb-4 text-lg"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Company
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h3
              className="text-[#FFD700] mb-4 text-lg"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="text-[#B8B5C6] hover:text-[#FFD700] transition-colors">
                  KYC
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center gap-4 mb-8">
          <a
            href="https://twitter.com/nardiha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#FFD700]/10 hover:bg-[#FFD700]/20 transition-colors"
          >
            <Twitter size={20} className="text-[#FFD700]" />
          </a>
          <a
            href="https://discord.gg/nardiha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#FFD700]/10 hover:bg-[#FFD700]/20 transition-colors"
          >
            <MessageCircle size={20} className="text-[#FFD700]" />
          </a>
          <a
            href="https://instagram.com/nardiha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#FFD700]/10 hover:bg-[#FFD700]/20 transition-colors"
          >
            <Instagram size={20} className="text-[#FFD700]" />
          </a>
          <a
            href="https://youtube.com/@nardiha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#FFD700]/10 hover:bg-[#FFD700]/20 transition-colors"
          >
            <Youtube size={20} className="text-[#FFD700]" />
          </a>
          <a
            href="https://t.me/nardiha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#FFD700]/10 hover:bg-[#FFD700]/20 transition-colors"
          >
            <Send size={20} className="text-[#FFD700]" />
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#FFD700]/10 pt-8 text-center text-[#B8B5C6] text-sm">
          <p>&copy; 2025 Nardiha Genesis Realms. All rights reserved.</p>
          <p className="mt-2">
            Nari is not meant for collecting PII or securing sensitive data.
          </p>
        </div>
      </div>
    </footer>
  );
}
