export type ProductCategory =
  | 'Festivos'
  | 'Latidos en Flor'
  | 'Graduación'
  | 'Set Nupcial "Sí Acepto"'
  | 'Amor Eterno'
  | 'Primavera Para Ti';

export interface ImageFraming {
  zoom: number;
  x: number; // percentage (-50 to 50)
  y: number; // percentage (-50 to 50)
  rotation?: number; // 0, 90, 180, 270
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subEdition?: string; // Versión especial (ej: Cumpleaños, Quinceañero, Ramo de Novia, etc.)
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  imageUrl: string;
  originalImageUrl?: string;
  framing?: ImageFraming;
  tags?: ('Bestseller' | 'Nuevo' | 'Temporada' | 'Exclusivo' | 'Oferta')[];
  careTips?: string[];
  stemCount?: string;
  featured?: boolean;
  occasion?: string;
  pinned?: boolean; // Fijar al inicio de la tienda (arriba de todos)
  displayOrder?: number; // Prioridad numérica manual (1 = primero, 2 = segundo, etc.)
  createdAt?: string; // Fecha ISO de creación para ordenar automáticamente nuevos ingresos
}

export interface CartItem {
  product: Product;
  quantity: number;
  customFraming?: any;
}

export interface DedicationCard {
  enabled: boolean;
  to: string;
  from: string;
  message: string;
}

export type DeliveryType = 'delivery' | 'pickup';

export type OrderStatus =
  | 'En espera de pago'
  | 'Nuevo'
  | 'En preparación'
  | 'En camino'
  | 'Entregado'
  | 'Cancelado';

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  deliveryType: DeliveryType;
  address?: string;
  reference?: string;
  district?: string;
  deliveryDate: string;
  deliveryTimeSlot: string;
  dedicationCard?: DedicationCard;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  notes?: string;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'entrada' | 'salida';
  quantity: number;
  reason: string;
  staffName: string;
  date: string;
}

export interface PromoConfig {
  isEnabled: boolean;
  title: string;
  subtitle: string;
  badge: string;
  driveImageUrl: string;
  ctaText: string;
  categoryRedirect?: string;
}

export type AnnouncementRibbonSpeed = 'slow' | 'normal' | 'fast';

export interface BoutiqueSettings {
  whatsappNumber: string; // e.g. 51987654321
  storeName: string;
  storeAddress: string;
  storeCity: string;
  openingHours: string;
  defaultDeliveryFee: number;
  yapeNumber: string;
  yapeHolder: string;
  bcpAccount?: string;
  interbankAccount?: string;
  announcementRibbonEnabled?: boolean;
  announcementRibbonText?: string;
  announcementRibbonSpeed?: AnnouncementRibbonSpeed;
}

export interface AdminUser {
  username: string;
  email: string;
  name: string;
  role: 'Administrador' | 'Super Admin';
}

export interface AdminSession {
  user: AdminUser;
  token: string;
  loginTime: string;
}

export interface SocialVideoPost {
  id: string;
  platform: 'tiktok' | 'instagram' | 'youtube';
  title: string;
  description: string;
  url: string;
  videoId?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  authorHandle: string;
  authorName?: string;
  likesCount?: string;
  viewsCount?: string;
  commentsCount?: string;
  isActive: boolean;
  isPinned?: boolean;
  order: number;
}

