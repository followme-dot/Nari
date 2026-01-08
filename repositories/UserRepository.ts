/**
 * BACKEND - User Repository
 * Handles all user-related data operations
 */

import { InMemoryStore } from './BaseRepository';
import type { User, CreateUserDTO, UpdateUserDTO } from '../models/types';
import { DB_CONFIG } from '../config/database';
import { seedUsers } from '../data/seed';

class UserRepositoryImpl extends InMemoryStore<User> {
  constructor() {
    super(seedUsers);
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    return this.findOneBy(user => user.email.toLowerCase() === email.toLowerCase());
  }

  /**
   * Find user by verification token
   */
  async findByVerificationToken(token: string): Promise<User | null> {
    return this.findOneBy(user => user.verification_token === token);
  }

  /**
   * Find user by reset token
   */
  async findByResetToken(token: string): Promise<User | null> {
    return this.findOneBy(user => user.reset_token === token);
  }

  /**
   * Create new user
   */
  async createUser(data: CreateUserDTO): Promise<User> {
    const user: User = {
      id: this.generateId(),
      email: data.email.toLowerCase(),
      password_hash: data.password, // TODO: Hash with bcrypt in production
      full_name: data.full_name,
      phone: data.phone,
      email_verified: false,
      verification_token: this.generateToken(),
      onboarding_completed: false,
      created_at: new Date(),
      updated_at: new Date(),
    };

    return this.create(user);
  }

  /**
   * Update user
   */
  async updateUser(id: string, data: UpdateUserDTO): Promise<User | null> {
    return this.update(id, {
      ...data,
      updated_at: new Date(),
    });
  }

  /**
   * Verify user email
   */
  async verifyEmail(userId: string): Promise<User | null> {
    return this.update(userId, {
      email_verified: true,
      verification_token: undefined,
      updated_at: new Date(),
    });
  }

  /**
   * Complete onboarding
   */
  async completeOnboarding(userId: string): Promise<User | null> {
    return this.update(userId, {
      onboarding_completed: true,
      updated_at: new Date(),
    });
  }

  /**
   * Set password reset token
   */
  async setResetToken(userId: string, token: string, expiresAt: Date): Promise<User | null> {
    return this.update(userId, {
      reset_token: token,
      reset_token_expires: expiresAt,
      updated_at: new Date(),
    });
  }

  /**
   * Clear reset token
   */
  async clearResetToken(userId: string): Promise<User | null> {
    return this.update(userId, {
      reset_token: undefined,
      reset_token_expires: undefined,
      updated_at: new Date(),
    });
  }

  /**
   * Get verified users count
   */
  async getVerifiedUsersCount(): Promise<number> {
    const verified = await this.findBy(user => user.email_verified);
    return verified.length;
  }

  private generateToken(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }
}

// Export singleton instance
export const UserRepository = new UserRepositoryImpl();
