
export enum ServiceCategory {
  DOCUMENT = 'Document & Printing',
  TRAVEL = 'Ticket & Travel',
  GOVERNMENT = 'Government & ID',
  DIGITAL = 'Digital & Online',
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  discountPrice?: number;
  unit: string;
  description: string;
  longDescription: string;
  process: string[];
  documents: string[];
  timeRequired: string;
  icon: string;
  isActive: boolean;
  offerBadge?: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName?: string;
  serviceId: string;
  serviceName: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'In Progress' | 'Completed' | 'Cancelled';
  date: string;
  time: string;
  details: string;
  createdAt: string;
  adminNotes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isBlocked?: boolean;
}

export interface AppSettings {
  cafeName: string;
  announcement: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
  mapEmbedUrl: string;
}
