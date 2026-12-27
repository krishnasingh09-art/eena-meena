import { z } from "zod";

export const IndianPhoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");

export const OtpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Enter the 6-digit OTP");

export const PincodeSchema = z
  .string()
  .trim()
  .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode");

export const AddressSchema = z.object({
  name: z.string().trim().min(2, "Enter recipient name").max(80),
  phone: IndianPhoneSchema,
  pincode: PincodeSchema,
  city: z.string().trim().min(2, "Enter city").max(60),
  state: z.string().trim().min(2, "Enter state").max(60),
  addressLine: z.string().trim().min(8, "Enter complete street address").max(200),
  landmark: z.string().trim().max(100).optional(),
});

export const GiftMessageSchema = z.string().trim().max(400, "Max 400 characters allowed");

export const ContactFormSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email("Enter a valid email"),
  phone: IndianPhoneSchema.optional().or(z.literal("")),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(1000),
});

export const AdminProductSchema = z.object({
  name: z.string().trim().min(3).max(120),
  sku: z.string().trim().min(3).max(40),
  category: z.enum([
    "necklaces",
    "earrings",
    "bangles",
    "rings",
    "jewellery-sets",
    "accessories",
    "bags",
    "perfumes",
    "silver-925",
    "wedding",
  ]),
  styleTag: z.enum(["Kundan", "Temple", "American Diamond", "Oxidised", "92.5 Silver"]),
  occasionTag: z.enum(["Wedding", "Party", "Festive", "Casual"]),
  price: z.number().positive(),
  mrp: z.number().positive(),
  costPrice: z.number().nonnegative(),
  stock: z.number().int().min(0),
  gstPercent: z.number().min(0).max(28),
  hsnCode: z.string().trim().min(4).max(8),
  status: z.enum(["active", "draft"]),
});
