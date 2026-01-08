/**
 * BACKEND - Address Repository
 * Handles all address-related data operations
 */

import { InMemoryStore } from './BaseRepository';
import type { Address, CreateAddressDTO } from '../models/types';
import { seedAddresses } from '../data/seed';

class AddressRepositoryImpl extends InMemoryStore<Address> {
  constructor() {
    super(seedAddresses);
  }

  /**
   * Find addresses by user ID
   */
  async findByUserId(userId: string): Promise<Address[]> {
    return this.findBy(address => address.user_id === userId);
  }

  /**
   * Find default address for user
   */
  async findDefaultByUserId(userId: string): Promise<Address | null> {
    return this.findOneBy(address => address.user_id === userId && address.is_default);
  }

  /**
   * Create new address
   */
  async createAddress(data: CreateAddressDTO): Promise<Address> {
    // If this is set as default, remove default from other addresses
    if (data.is_default) {
      const userAddresses = await this.findByUserId(data.user_id);
      for (const addr of userAddresses) {
        if (addr.is_default) {
          await this.update(addr.id, { is_default: false });
        }
      }
    }

    const address: Address = {
      id: this.generateId(),
      user_id: data.user_id,
      type: data.type,
      full_name: data.full_name,
      address_line1: data.address_line1,
      address_line2: data.address_line2,
      city: data.city,
      state: data.state,
      postal_code: data.postal_code,
      country: data.country,
      phone: data.phone,
      is_default: data.is_default || false,
      created_at: new Date(),
      updated_at: new Date(),
    };

    return this.create(address);
  }

  /**
   * Set address as default
   */
  async setAsDefault(addressId: string, userId: string): Promise<Address | null> {
    // Remove default from all user addresses
    const userAddresses = await this.findByUserId(userId);
    for (const addr of userAddresses) {
      if (addr.is_default && addr.id !== addressId) {
        await this.update(addr.id, { is_default: false });
      }
    }

    // Set new default
    return this.update(addressId, {
      is_default: true,
      updated_at: new Date(),
    });
  }

  /**
   * Update address
   */
  async updateAddress(addressId: string, data: Partial<CreateAddressDTO>): Promise<Address | null> {
    return this.update(addressId, {
      ...data,
      updated_at: new Date(),
    });
  }

  /**
   * Delete address
   */
  async deleteAddress(addressId: string): Promise<boolean> {
    const address = await this.findById(addressId);
    if (!address) return false;

    const deleted = await this.delete(addressId);

    // If deleted address was default, set another as default
    if (deleted && address.is_default) {
      const userAddresses = await this.findByUserId(address.user_id);
      if (userAddresses.length > 0) {
        await this.setAsDefault(userAddresses[0].id, address.user_id);
      }
    }

    return deleted;
  }

  /**
   * Get shipping addresses only
   */
  async findShippingAddressesByUserId(userId: string): Promise<Address[]> {
    return this.findBy(address => address.user_id === userId && address.type === 'shipping');
  }

  /**
   * Get billing addresses only
   */
  async findBillingAddressesByUserId(userId: string): Promise<Address[]> {
    return this.findBy(address => address.user_id === userId && address.type === 'billing');
  }
}

// Export singleton instance
export const AddressRepository = new AddressRepositoryImpl();
