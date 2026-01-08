/**
 * BACKEND - Data Models for Nardiha Platform
 * These types match the PostgreSQL schema exactly
 */

export interface User {
  id: string;
  email: string;
  password_hash: string;
  full_name: string;
  phone?: string;
  email_verified: boolean;
  verification_token?: string;
  reset_token?: string;
  reset_token_expires?: Date;
  onboarding_completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface UserProfile {
  user_id: string;
  avatar_url?: string;
  crypto_experience: 'beginner' | 'intermediate' | 'advanced';
  favorite_crypto?: string;
  notification_preferences: {
    email: boolean;
    push: boolean;
    market_alerts: boolean;
  };
  created_at: Date;
  updated_at: Date;
}

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total_amount: number;
  currency: string;
  payment_method: 'crypto' | 'card' | 'apple_pay' | 'google_pay';
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  shipping_address_id: string;
  tracking_number?: string;
  shipped_at?: Date;
  delivered_at?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: Date;
}

export interface Address {
  id: string;
  user_id: string;
  type: 'shipping' | 'billing';
  full_name: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
  phone: string;
  is_default: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Payment {
  id: string;
  order_id: string;
  user_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_provider?: string;
  transaction_id?: string;
  crypto_address?: string;
  crypto_amount?: number;
  crypto_currency?: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  metadata?: Record<string, any>;
  created_at: Date;
  updated_at: Date;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  created_at: Date;
  updated_at: Date;
}

export interface Waitlist {
  id: string;
  email: string;
  full_name?: string;
  country?: string;
  referral_source?: string;
  status: 'pending' | 'invited' | 'registered';
  invited_at?: Date;
  registered_at?: Date;
  created_at: Date;
}

export interface Session {
  id: string;
  user_id: string;
  token: string;
  ip_address?: string;
  user_agent?: string;
  expires_at: Date;
  created_at: Date;
}

/**
 * DTOs (Data Transfer Objects)
 */
export interface CreateUserDTO {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
}

export interface UpdateUserDTO {
  full_name?: string;
  phone?: string;
  email_verified?: boolean;
}

export interface CreateOrderDTO {
  user_id: string;
  items: {
    product_id: string;
    product_name: string;
    quantity: number;
    unit_price: number;
  }[];
  shipping_address_id: string;
  payment_method: string;
  total_amount: number;
  currency: string;
}

export interface CreateAddressDTO {
  user_id: string;
  type: 'shipping' | 'billing';
  full_name: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
  phone: string;
  is_default?: boolean;
}

export interface UpdateOrderStatusDTO {
  status: Order['status'];
  tracking_number?: string;
  shipped_at?: Date;
  delivered_at?: Date;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
