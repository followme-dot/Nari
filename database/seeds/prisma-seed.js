/**
 * NARDIHA PRISMA SEED
 * -------------------
 * Seed script for Prisma
 * Ejecutar: npx prisma db seed
 */

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo product
  const product = await prisma.product.upsert({
    where: { sku: 'NARI-GUARDIAN-001' },
    update: {},
    create: {
      id: 'a0000000-0000-0000-0000-000000000001',
      sku: 'NARI-GUARDIAN-001',
      name: 'Nari - The Dragon Guardian',
      description: 'Your mystical companion in the Web3 realm. Real magnetic levitation, emotion-aware AI, and market-reactive LED eyes.',
      price: 299.00,
      originalPrice: 449.00,
      currency: 'USD',
      stock: 5000,
      category: 'Web3 Collectibles',
      images: [
        'https://images.unsplash.com/photo-1610926597998-fc7f2c1b89b0',
        'https://images.unsplash.com/photo-1572024146343-c637e72f924b',
        'https://images.unsplash.com/photo-1618902345200-8c3fe6106608',
      ],
      features: [
        'Real magnetic levitation technology',
        'RGB LED eyes react to market conditions',
        'WiFi/Bluetooth connectivity to Nardiha DApp',
        'Premium resin with metallic finish',
        'Rotating base with mirror effect',
        'Motivational AI companion',
      ],
      specifications: {
        dimensions: { height: '15-20cm', baseDiameter: '15cm', weight: '850g' },
        materials: { body: 'High-quality resin', finish: 'Metallic bronze/gold' },
        technology: { levitation: 'Electromagnetic', connectivity: 'WiFi + BT 5.0' },
      },
      isActive: true,
    },
  });
  console.log('✓ Created product:', product.name);

  // Create demo user
  const passwordHash = await bcrypt.hash('NardihaDemo123!', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@nardiha.com' },
    update: {},
    create: {
      id: 'b0000000-0000-0000-0000-000000000001',
      email: 'demo@nardiha.com',
      passwordHash: passwordHash,
      fullName: 'Demo User',
      phone: '+1234567890',
      emailVerified: true,
      onboardingCompleted: true,
      profile: {
        create: {
          cryptoExperience: 'intermediate',
          favoriteCrypto: 'ETH',
          notificationPreferences: { email: true, push: true, market_alerts: true },
        },
      },
      addresses: {
        create: {
          id: 'c0000000-0000-0000-0000-000000000001',
          type: 'shipping',
          fullName: 'Demo User',
          addressLine1: '123 Crypto Street',
          city: 'San Francisco',
          state: 'CA',
          postalCode: '94102',
          country: 'United States',
          phone: '+1234567890',
          isDefault: true,
        },
      },
    },
  });
  console.log('✓ Created user:', user.email);

  // Create waitlist entries
  const waitlistEntries = [
    { email: 'early.adopter@gmail.com', fullName: 'Early Adopter', country: 'United States', referralSource: 'twitter' },
    { email: 'crypto.fan@proton.me', fullName: 'Crypto Fan', country: 'Germany', referralSource: 'discord' },
    { email: 'web3.builder@outlook.com', fullName: 'Web3 Builder', country: 'Japan', referralSource: 'referral' },
  ];

  for (const entry of waitlistEntries) {
    await prisma.waitlist.upsert({
      where: { email: entry.email },
      update: {},
      create: entry,
    });
  }
  console.log('✓ Created waitlist entries');

  // Create demo Nari devices
  const devices = [
    { serialNumber: 'NARI-2024-000001', name: 'Nari Genesis #1' },
    { serialNumber: 'NARI-2024-000002', name: 'Nari Genesis #2' },
    { serialNumber: 'NARI-2024-DEMO01', name: 'Demo Nari Guardian', userId: user.id, status: 'online' },
  ];

  for (const device of devices) {
    await prisma.nariDevice.upsert({
      where: { serialNumber: device.serialNumber },
      update: {},
      create: {
        serialNumber: device.serialNumber,
        name: device.name,
        userId: device.userId || null,
        status: device.status || 'offline',
        registeredAt: device.userId ? new Date() : null,
      },
    });
  }
  console.log('✓ Created Nari devices');

  console.log('');
  console.log('🚀 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
