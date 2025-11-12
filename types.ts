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
  isPending?: boolean;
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

export interface Filters {
  dateFrom: string;
  dateTo: string;
  suitTypes: string[];
  paymentStatus: 'all' | 'paid' | 'partial';
}