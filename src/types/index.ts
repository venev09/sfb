import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  icon: LucideIcon;
}

export interface Review {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface Barber {
  id: string;
  name: string;
}

export interface BusinessHour {
  day: string;
  hours: string;
  closed?: boolean;
}

export interface BookingFormData {
  name: string;
  phone: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  notes: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormData, string>>;
