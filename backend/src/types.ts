export interface Reservation {
  id: string;
  customerName: string;
  weddingDate: string;
  suitType: string;
  size: string;
  phoneNumber: string;
  downPayment: number;
  remainingAmount: number;
  notes?: string;
  shoeSize?: string;
  reminderDays?: number;
  returned?: boolean;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  description: string;
  amount: number;
  date: string;
}

export interface AppSettings {
  defaultReminderDays: number;
}

export interface InventoryItem {
  id: number;
  category: 'suit_types' | 'suit_sizes' | 'shoe_sizes';
  value: string;
  sortOrder: number;
}
