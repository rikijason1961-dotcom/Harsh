
import { User, Booking, Service, AppSettings } from '../types';
import { SERVICES as INITIAL_SERVICES } from '../constants';

const USERS_KEY = 'vk_users';
const BOOKINGS_KEY = 'vk_bookings';
const SERVICES_KEY = 'vk_services';
const CURRENT_USER_KEY = 'vk_current_user';
const SETTINGS_KEY = 'vk_settings';

const DEFAULT_SETTINGS: AppSettings = {
  cafeName: 'Vishwakarma Computers',
  announcement: 'Special 20% Discount on Bulk Printouts this festive season!',
  address: 'Tatisilwai Chowk Near BEED Banglo, Po+Ps- Tatisilwai, Ranchi, Jharkhand-835103',
  phone: '7491021576',
  email: 'tatisilwai.cafe@gmail.com',
  workingHours: 'Mon - Sat: 9 AM - 8 PM',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14652.893112108873!2d85.42232335!3d23.3439401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e2424075b9f7%3A0x63d04736f1c79a93!2sTatisilwai%2C%20Jharkhand%20835103!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin'
};

export const getAppSettings = (): AppSettings => {
  const settings = localStorage.getItem(SETTINGS_KEY);
  return settings ? JSON.parse(settings) : DEFAULT_SETTINGS;
};

export const saveAppSettings = (settings: AppSettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const getStoredUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User) => {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const updateUser = (updatedUser: User) => {
  const users = getStoredUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

export const getStoredBookings = (): Booking[] => {
  const bookings = localStorage.getItem(BOOKINGS_KEY);
  return bookings ? JSON.parse(bookings) : [];
};

export const saveBooking = (booking: Booking) => {
  const bookings = getStoredBookings();
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

export const updateBookingStatus = (id: string, status: Booking['status'], adminNotes?: string) => {
  const bookings = getStoredBookings();
  const index = bookings.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings[index].status = status;
    if (adminNotes !== undefined) bookings[index].adminNotes = adminNotes;
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }
};

export const getStoredServices = (): Service[] => {
  const services = localStorage.getItem(SERVICES_KEY);
  if (!services) {
    const mapped = INITIAL_SERVICES.map(s => ({ ...s, isActive: true }));
    localStorage.setItem(SERVICES_KEY, JSON.stringify(mapped));
    return mapped as Service[];
  }
  return JSON.parse(services);
};

export const saveService = (service: Service) => {
  const services = getStoredServices();
  services.push(service);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
};

export const updateService = (updatedService: Service) => {
  const services = getStoredServices();
  const index = services.findIndex(s => s.id === updatedService.id);
  if (index !== -1) {
    services[index] = updatedService;
    localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  }
};

export const deleteService = (id: string) => {
  const services = getStoredServices().filter(s => s.id !== id);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};
