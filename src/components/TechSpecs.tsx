import { motion } from 'motion/react';
import { Cpu, Zap, Wifi, Package, Thermometer, Gauge } from 'lucide-react';

export function TechSpecs() {
  const specifications = [
    {
      category: 'Physical Dimensions',
      icon: Package,
      specs: [
        { label: 'Dragon Height', value: '15-20cm (5.9-7.9 inches)' },
        { label: 'Base Diameter', value: '15cm (5.9 inches)' },
        { label: 'Base Thickness', value: '2-3cm with beveled edges' },
        { label: 'Total Weight', value: '850g (approx.)' },
        { label: 'Levitation Height', value: '2-3cm above base' },
      ],
    },
    {
      category: 'Materials & Build',
      icon: Package,
      specs: [
        { label: 'Dragon Body', value: 'High-quality resin' },
        { label: 'Main Finish', value: 'Aged gold/mystic bronze metallic' },
        { label: 'Accent Colors', value: 'Deep iridescent purple' },
        { label: 'Wing Material', value: 'Translucent holographic effect' },
        { label: 'Base Material', value: 'High-gloss black plastic (mirror finish)' },
        { label: 'Horns & Spines', value: 'Glossy obsidian black' },
      ],
    },
    {
      category: 'Lighting System',
      icon: Zap,
      specs: [
        { label: 'Eye LEDs', value: 'RGB ultra-bright LEDs' },
        { label: 'Base Ring', value: 'RGB ambient LED ring' },
        { label: 'Body Circuits', value: 'Subtle cyberpunk vein-like LEDs' },
        { label: 'Chest Crystal', value: 'Hexagonal pulsing LED' },
        { label: 'Colors Available', value: 'Green, Red, Blue, Gold' },
        { label: 'Pulse Effect', value: '3-second breathing cycle' },
      ],
    },
    {
      category: 'Magnetic Levitation',
      icon: Cpu,
      specs: [
        { label: 'Technology', value: 'Electromagnetic suspension' },
        { label: 'Rotation Speed', value: '1 revolution per 30 seconds' },
        { label: 'Vertical Movement', value: '5mm breathing effect (3-4 sec)' },
        { label: 'Stabilization', value: 'Auto-centering after touch' },
        { label: 'Weight Capacity', value: 'Up to 500g levitated object' },
        { label: 'Power Draw', value: '5W during operation' },
      ],
    },
    {
      category: 'Connectivity',
      icon: Wifi,
      specs: [
        { label: 'WiFi', value: '802.11 b/g/n (2.4GHz)' },
        { label: 'Bluetooth', value: 'Bluetooth 5.0' },
        { label: 'USB', value: 'USB-C power input' },
        { label: 'App Support', value: 'iOS 14+ / Android 10+' },
        { label: 'Cloud Sync', value: 'Real-time market data' },
        { label: 'Updates', value: 'OTA firmware updates' },
      ],
    },
    {
      category: 'Power & Environmental',
      icon: Thermometer,
      specs: [
        { label: 'Input Voltage', value: '5V DC via USB-C' },
        { label: 'Power Adapter', value: 'Universal 100-240V AC' },
        { label: 'Power Consumption', value: '5-8W average' },
        { label: 'Operating Temp', value: '0°C to 40°C' },
        { label: 'Humidity Range', value: '20% to 80% RH' },
        { label: 'Certifications', value: 'CE, FCC, RoHS compliant' },
      ],
    },
  ];

  const colorPalette = {
    dragon: [
      { name: 'Mystic Gold', hex: '#D4AF37' },
      { name: 'Dark Bronze', hex: '#8B6914' },
      { name: 'Deep Purple', hex: '#6B4E71' },
      { name: 'Obsidian Black', hex: '#1C1C1E' },
    ],
    leds: [
      { name: 'Bullish Green', hex: '#00FFA3' },
      { name: 'Bearish Red', hex: '#FF3B30' },
      { name: 'Stable Blue', hex: '#5E5CE6' },
      { name: 'Alert Gold', hex: '#FFD700' },
    ],
    base: [
      { name: 'Mirror Black', hex: '#000000' },
      { name: 'Metallic Gray', hex: '#2C2C2E' },
    ],
  };

  const performance = [
    { icon: Gauge, label: 'Setup Time', value: '< 2 minutes', color: '#00FFA3' },
    { icon: Wifi, label: 'Connection Time', value: '< 30 seconds', color: '#5E5CE6' },
    { icon: Zap, label: 'Response Time', value: '< 1 second', color: '#FFD700' },
    { icon: Cpu, label: 'Uptime', value: '99.9%', color: '#FF3B30' },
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
            Technical Specifications
          </h1>
          <p className="text-[#B8B5C6] text-lg max-w-2xl mx-auto">
            Every detail engineered for the perfect blend of art, technology, and mysticism.
          </p>
        </motion.div>

        {/* Performance Metrics */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {performance.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] p-6 rounded-2xl border border-[#FFD700]/10 text-center"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: `${metric.color}20` }}
                >
                  <metric.icon size={24} style={{ color: metric.color }} />
                </div>
                <div className="text-2xl mb-1" style={{ color: metric.color }}>
                  {metric.value}
                </div>
                <div className="text-[#B8B5C6] text-sm">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Detailed Specifications */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {specifications.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1C1C1E] to-transparent p-6 rounded-2xl border border-[#FFD700]/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#FFD700]/20 flex items-center justify-center">
                    <section.icon size={20} className="text-[#FFD700]" />
                  </div>
                  <h3 className="text-xl">{section.category}</h3>
                </div>
                
                <div className="space-y-3">
                  {section.specs.map((spec, idx) => (
                    <div key={idx} className="flex justify-between items-start gap-4 pb-3 border-b border-[#FFD700]/5 last:border-0">
                      <span className="text-[#B8B5C6] text-sm">{spec.label}</span>
                      <span className="text-white text-sm text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Color Palette */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2
            className="text-center mb-8"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(28px, 5vw, 42px)',
            }}
          >
            Color Palette
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1C1C1E] p-6 rounded-2xl border border-[#FFD700]/10">
              <h3 className="text-[#FFD700] mb-4">Dragon Body</h3>
              <div className="space-y-3">
                {colorPalette.dragon.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg border-2 border-white/20"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div>
                      <div className="text-sm">{color.name}</div>
                      <div className="text-xs text-[#B8B5C6]">{color.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1C1C1E] p-6 rounded-2xl border border-[#FFD700]/10">
              <h3 className="text-[#FFD700] mb-4">LED Elements</h3>
              <div className="space-y-3">
                {colorPalette.leds.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg border-2 border-white/20 shadow-lg"
                      style={{
                        backgroundColor: color.hex,
                        boxShadow: `0 0 20px ${color.hex}80`,
                      }}
                    ></div>
                    <div>
                      <div className="text-sm">{color.name}</div>
                      <div className="text-xs text-[#B8B5C6]">{color.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1C1C1E] p-6 rounded-2xl border border-[#FFD700]/10">
              <h3 className="text-[#FFD700] mb-4">Magnetic Base</h3>
              <div className="space-y-3">
                {colorPalette.base.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg border-2 border-white/20"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div>
                      <div className="text-sm">{color.name}</div>
                      <div className="text-xs text-[#B8B5C6]">{color.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* What's in the Box */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] p-12 rounded-3xl border border-[#FFD700]/10"
        >
          <h2
            className="text-center mb-8"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(28px, 5vw, 42px)',
            }}
          >
            Package Contents
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-[#FFD700] mb-4 text-lg">Physical Items</h3>
              <ul className="space-y-3">
                {[
                  'Nari Dragon Figure with levitation mechanism',
                  'Magnetic Levitation Base Platform',
                  'USB-C Power Cable (2m)',
                  'Universal Power Adapter (100-240V)',
                  'Quick Start Guide & Manual',
                  'Authenticity Certificate with Unique ID',
                  'Premium Collector\'s Edition Box',
                  'Microfiber Cleaning Cloth',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FFD700] mt-2 flex-shrink-0"></div>
                    <span className="text-[#B8B5C6]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[#FFD700] mb-4 text-lg">Digital Access</h3>
              <ul className="space-y-3">
                {[
                  'Nardiha DApp Integration Access',
                  'Exclusive NFT Dragon Companion',
                  'Premium Community Discord Channel',
                  'Lifetime Firmware Updates',
                  'Market Alert System License',
                  'Personalized AI Message Engine',
                  'Priority Customer Support',
                  'Extended 2-Year Warranty',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FFD700] mt-2 flex-shrink-0"></div>
                    <span className="text-[#B8B5C6]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* System Requirements */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2
            className="text-center mb-8"
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(28px, 5vw, 42px)',
            }}
          >
            System Requirements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#1C1C1E] p-6 rounded-2xl border border-[#FFD700]/10">
              <h3 className="text-[#FFD700] mb-4">Mobile App</h3>
              <div className="space-y-2 text-[#B8B5C6]">
                <p>• iOS 14.0 or later</p>
                <p>• Android 10.0 or later</p>
                <p>• Bluetooth 5.0 compatible device</p>
                <p>• Internet connection for market data</p>
              </div>
            </div>

            <div className="bg-[#1C1C1E] p-6 rounded-2xl border border-[#FFD700]/10">
              <h3 className="text-[#FFD700] mb-4">Network Requirements</h3>
              <div className="space-y-2 text-[#B8B5C6]">
                <p>• WiFi 2.4GHz network (802.11 b/g/n)</p>
                <p>• Minimum 1 Mbps internet speed</p>
                <p>• Router with WPA2 or WPA3 security</p>
                <p>• Static IP recommended but not required</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
