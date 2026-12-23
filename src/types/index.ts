export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  displayOrder: number;
  published: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  description: string;
  images: string[];
  coverImage: string;
  materials: string;
  finishing: string;
  colors: string[];
  tags: string[];
  featured: boolean;
  published: boolean;
  customizationOptions?: string;
  theme?: string;
  price?: number;
  priceUnit?: string;
  dimensions?: string;
  minimumOrder?: number;
  createdAt: string;
  updatedAt: string;
}

export interface StudioSettings {
  businessName: string;
  tagline: string;
  shortBio: string;
  whatsAppNumber: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
  landmark: string;
  floor: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  googleMapsUrl: string;
  workingHours: string;
}

export interface QuoteRequest {
  clientName: string;
  clientPhone?: string;
  eventDate?: string;
  guestCount?: string;
  categoriesNeeded: string[];
  specificProject?: string;
  notes?: string;
}

export type ActiveView = 'home' | 'work' | 'collection' | 'categories' | 'about' | 'contact' | 'showroom' | 'admin';
