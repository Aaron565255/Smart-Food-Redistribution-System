export type UserRole = 'donor' | 'ngo' | 'volunteer' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  location?: string;
}

export type FoodStatus = 'available' | 'reserved' | 'picked_up' | 'delivered';

export interface FoodItem {
  id: string;
  title: string;
  quantity: string;
  type: 'cooked' | 'raw' | 'packaged';
  expiryTime: string; // ISO string or relative description
  donorName: string;
  location: string;
  distance: number; // km
  status: FoodStatus;
  safetyScore: number; // 0-100
  tags: string[]; // e.g., ["Urgent", "Veg"]
  matchReason?: string; // AI explanation
  imageUrl?: string;
}

export interface StatMetric {
  label: string;
  value: string | number;
  change?: number; // percentage
  icon?: any;
}