/**
 * BACKEND - User Controller
 * Handles HTTP requests for user operations
 */

import type { ApiResponse, CreateUserDTO, UpdateUserDTO } from '../models/types';
import { UserRepository } from '../repositories';

export class UserController {
  /**
   * GET /api/users
   * Get all users
   */
  static async getAll(): Promise<ApiResponse> {
    try {
      const users = await UserRepository.findAll();
      // Remove sensitive data
      const safeUsers = users.map(u => ({ ...u, password_hash: undefined }));
      return { success: true, data: safeUsers };
    } catch (error) {
      return { success: false, error: 'Failed to fetch users' };
    }
  }

  /**
   * GET /api/users/:id
   * Get user by ID
   */
  static async getById(id: string): Promise<ApiResponse> {
    try {
      const user = await UserRepository.findById(id);
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      // Remove sensitive data
      const safeUser = { ...user, password_hash: undefined };
      return { success: true, data: safeUser };
    } catch (error) {
      return { success: false, error: 'Failed to fetch user' };
    }
  }

  /**
   * GET /api/users/email/:email
   * Get user by email
   */
  static async getByEmail(email: string): Promise<ApiResponse> {
    try {
      const user = await UserRepository.findByEmail(email);
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      // Remove sensitive data
      const safeUser = { ...user, password_hash: undefined };
      return { success: true, data: safeUser };
    } catch (error) {
      return { success: false, error: 'Failed to fetch user' };
    }
  }

  /**
   * POST /api/users
   * Create new user
   */
  static async create(data: CreateUserDTO): Promise<ApiResponse> {
    try {
      // Check if user already exists
      const existing = await UserRepository.findByEmail(data.email);
      if (existing) {
        return { success: false, error: 'User with this email already exists' };
      }

      const user = await UserRepository.createUser(data);
      // Remove sensitive data
      const safeUser = { ...user, password_hash: undefined };
      return { success: true, data: safeUser, message: 'User created successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to create user' };
    }
  }

  /**
   * PATCH /api/users/:id
   * Update user
   */
  static async update(id: string, data: UpdateUserDTO): Promise<ApiResponse> {
    try {
      const user = await UserRepository.updateUser(id, data);
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      // Remove sensitive data
      const safeUser = { ...user, password_hash: undefined };
      return { success: true, data: safeUser, message: 'User updated successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to update user' };
    }
  }

  /**
   * POST /api/users/:id/verify-email
   * Verify user email
   */
  static async verifyEmail(userId: string): Promise<ApiResponse> {
    try {
      const user = await UserRepository.verifyEmail(userId);
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      return { success: true, message: 'Email verified successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to verify email' };
    }
  }

  /**
   * POST /api/users/:id/complete-onboarding
   * Complete user onboarding
   */
  static async completeOnboarding(userId: string): Promise<ApiResponse> {
    try {
      const user = await UserRepository.completeOnboarding(userId);
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      return { success: true, message: 'Onboarding completed successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to complete onboarding' };
    }
  }

  /**
   * DELETE /api/users/:id
   * Delete user
   */
  static async delete(id: string): Promise<ApiResponse> {
    try {
      const deleted = await UserRepository.delete(id);
      if (!deleted) {
        return { success: false, error: 'User not found' };
      }
      return { success: true, message: 'User deleted successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to delete user' };
    }
  }
}
