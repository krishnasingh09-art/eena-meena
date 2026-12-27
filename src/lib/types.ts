export type CategorySlug =
  | "necklaces"
  | "earrings"
  | "bangles"
  | "rings"
  | "jewellery-sets"
  | "accessories"
  | "bags"
  | "perfumes"
  | "silver-925"
  | "wedding";

export type StyleTag =
  | "Kundan"
  | "Temple"
  | "American Diamond"
  | "Oxidised"
  | "92.5 Silver";

export type OccasionTag = "Wedding" | "Party" | "Festive" | "Casual";

export interface ProductVariant {
  id: string;
  label: string;
  value: string;
  hex?: string;
  stock: number;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  description: string;
  materialsAndCare: string;
  category: CategorySlug;
  categoryLabel: string;
  images: string[];
  price: number; // INR rupees
  mrp: number; // INR rupees
  costPrice: number; // INR rupees (admin only)
  gstPercent: number;
  hsnCode: string;
  weightG: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  stock: number;
  styleTag: StyleTag;
  occasionTag: OccasionTag;
  isNew?: boolean;
  isBestSeller?: boolean;
  comboEligible?: boolean;
  variants?: ProductVariant[];
  status: "active" | "draft";
}

export interface CartItem {
  productId: string;
  slug: string;
  sku: string;
  name: string;
  image: string;
  price: number;
  mrp: number;
  quantity: number;
  variant?: string;
  isGift?: boolean;
  giftMessage?: string;
}

export interface Coupon {
  code: string;
  type: "percent" | "flat";
  value: number;
  minOrder: number;
  maxDiscount?: number;
  description: string;
  perUserLimit: number;
  totalLimit: number;
  usedCount: number;
  expiresAt: string;
  active: boolean;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  pincode: string;
  city: string;
  state: string;
  addressLine: string;
  landmark?: string;
  isDefault?: boolean;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  sku: string;
  image: string;
  price: number;
  quantity: number;
  variant?: string;
  isGift?: boolean;
  giftMessage?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  channel: "online" | "offline";
  locationName: string;
  status: "Placed" | "Packed" | "Shipped" | "Out for delivery" | "Delivered" | "Cancelled";
  paymentStatus: "paid" | "cod_pending" | "payment_pending" | "refunded";
  paymentMethod: "UPI" | "Card" | "Netbanking" | "COD";
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  gst: number;
  total: number;
  createdAt: string;
  items: OrderItemSnapshot[];
  address: string;
  awb?: string;
}

export interface InventoryLocation {
  id: string;
  name: string;
  type: "warehouse" | "store";
  city: string;
  address: string;
  gstin: string;
  active: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: "admin" | "catalog_manager" | "store_staff";
  action: string;
  entity: string;
  summary: string;
  timestamp: string;
}

export type AdminRole = "admin" | "catalog_manager" | "store_staff";
