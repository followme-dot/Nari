/**
 * BACKEND - Waitlist Repository
 * Handles waitlist data operations
 */

import { InMemoryStore } from './BaseRepository';
import type { Waitlist } from '../models/types';
import { seedWaitlist } from '../data/seed';

class WaitlistRepositoryImpl extends InMemoryStore<Waitlist> {
  constructor() {
    super(seedWaitlist);
  }

  /**
   * Find by email
   */
  async findByEmail(email: string): Promise<Waitlist | null> {
    return this.findOneBy(entry => entry.email.toLowerCase() === email.toLowerCase());
  }

  /**
   * Add to waitlist
   */
  async addToWaitlist(email: string, fullName?: string, country?: string, referralSource?: string): Promise<Waitlist> {
    // Check if already exists
    const existing = await this.findByEmail(email);
    if (existing) {
      return existing;
    }

    const entry: Waitlist = {
      id: this.generateId(),
      email: email.toLowerCase(),
      full_name: fullName,
      country,
      referral_source: referralSource,
      status: 'pending',
      created_at: new Date(),
    };

    return this.create(entry);
  }

  /**
   * Mark as invited
   */
  async markAsInvited(id: string): Promise<Waitlist | null> {
    return this.update(id, {
      status: 'invited',
      invited_at: new Date(),
    });
  }

  /**
   * Mark as registered
   */
  async markAsRegistered(id: string): Promise<Waitlist | null> {
    return this.update(id, {
      status: 'registered',
      registered_at: new Date(),
    });
  }

  /**
   * Get pending entries
   */
  async getPending(): Promise<Waitlist[]> {
    return this.findBy(entry => entry.status === 'pending');
  }

  /**
   * Get by status
   */
  async getByStatus(status: Waitlist['status']): Promise<Waitlist[]> {
    return this.findBy(entry => entry.status === status);
  }

  /**
   * Get waitlist stats
   */
  async getStats(): Promise<{
    total: number;
    pending: number;
    invited: number;
    registered: number;
  }> {
    const all = await this.findAll();
    return {
      total: all.length,
      pending: all.filter(e => e.status === 'pending').length,
      invited: all.filter(e => e.status === 'invited').length,
      registered: all.filter(e => e.status === 'registered').length,
    };
  }

  /**
   * Get entries by country
   */
  async getByCountry(country: string): Promise<Waitlist[]> {
    return this.findBy(entry => entry.country === country);
  }

  /**
   * Get top referral sources
   */
  async getTopReferralSources(limit: number = 5): Promise<{ source: string; count: number }[]> {
    const all = await this.findAll();
    const sources = new Map<string, number>();

    for (const entry of all) {
      if (entry.referral_source) {
        sources.set(entry.referral_source, (sources.get(entry.referral_source) || 0) + 1);
      }
    }

    return Array.from(sources.entries())
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }
}

// Export singleton instance
export const WaitlistRepository = new WaitlistRepositoryImpl();
