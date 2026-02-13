import { FoodItem, User } from './types.ts';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Eco Bakery',
  role: 'donor',
  location: 'Downtown Market',
  avatar: 'https://picsum.photos/seed/user1/100/100'
};

export const MOCK_FOOD_ITEMS: FoodItem[] = [
  {
    id: 'f1',
    title: 'Surplus Sourdough Bread',
    quantity: '15 loaves',
    type: 'cooked',
    expiryTime: '2023-11-25T18:00:00',
    donorName: 'Artisan Bakery',
    location: '123 Main St',
    distance: 1.2,
    status: 'available',
    safetyScore: 95,
    tags: ['Fresh', 'High Priority'],
    matchReason: 'Perfect match: High demand for bread in nearby shelter.',
    imageUrl: 'https://picsum.photos/seed/bread/400/300'
  },
  {
    id: 'f2',
    title: 'Fresh Organic Vegetables',
    quantity: '20 kg',
    type: 'raw',
    expiryTime: '2023-11-26T10:00:00',
    donorName: 'Green Farm Co.',
    location: 'Westside Market',
    distance: 3.5,
    status: 'available',
    safetyScore: 88,
    tags: ['Veg', 'Raw'],
    matchReason: 'Recommended: Contains essential vitamins requested by NGO.',
    imageUrl: 'https://picsum.photos/seed/veg/400/300'
  },
  {
    id: 'f3',
    title: 'Event Catering Leftovers',
    quantity: '50 meals',
    type: 'cooked',
    expiryTime: '2023-11-24T22:00:00',
    donorName: 'Grand Hotel',
    location: 'Convention Center',
    distance: 0.8,
    status: 'reserved',
    safetyScore: 92,
    tags: ['Urgent', 'Ready to Eat'],
    matchReason: 'Urgent: Expires in 4 hours. Nearby volunteer available.',
    imageUrl: 'https://picsum.photos/seed/catering/400/300'
  },
  {
    id: 'f4',
    title: 'Canned Beans & Soups',
    quantity: '30 cans',
    type: 'packaged',
    expiryTime: '2024-05-01T00:00:00',
    donorName: 'Community Pantry',
    location: 'North District',
    distance: 5.1,
    status: 'picked_up',
    safetyScore: 100,
    tags: ['Non-perishable'],
    imageUrl: 'https://picsum.photos/seed/cans/400/300'
  }
];

export const IMPACT_STATS = [
  { label: 'Meals Saved', value: '12,450', change: 12 },
  { label: 'CO2 Reduced (kg)', value: '8,300', change: 8 },
  { label: 'Active NGOs', value: '45', change: 2 },
  { label: 'Volunteers', value: '120', change: 15 },
];