import { Service, User } from "@/types/pos";

export const MOCK_USERS: User[] = [
  { id: "1", username: "admin", name: "Administrator", role: "Admin" },
  { id: "2", username: "kasir", name: "Budi Santoso", role: "Kasir" },
  { id: "3", username: "staff", name: "Rina Wati", role: "Staff" },
];

export const MOCK_PASSWORDS: Record<string, string> = {
  admin: "admin123",
  kasir: "kasir123",
  staff: "staff123",
};

export const SERVICES: Service[] = [
  {
    id: "s1",
    name: "Deep Clean",
    price: 75000,
    duration: 120,
    category: "Shoe",
    icon: "✨",
    description: "Full deep cleaning treatment",
  },
  {
    id: "s2",
    name: "Express Wash",
    price: 45000,
    duration: 60,
    category: "Shoe",
    icon: "⚡",
    description: "Quick wash & dry service",
  },
  {
    id: "s3",
    name: "Odor Treatment",
    price: 35000,
    duration: 45,
    category: "Both",
    icon: "🌿",
    description: "Eliminate bad odors completely",
  },
  {
    id: "s4",
    name: "Stain Removal",
    price: 55000,
    duration: 90,
    category: "Both",
    icon: "🔬",
    description: "Advanced stain removal",
  },
  {
    id: "s5",
    name: "Sofa Steam",
    price: 150000,
    duration: 180,
    category: "Sofa",
    icon: "💨",
    description: "Steam clean & sanitize",
  },
  {
    id: "s6",
    name: "Sofa Dry Clean",
    price: 200000,
    duration: 240,
    category: "Sofa",
    icon: "🛋️",
    description: "Professional dry cleaning",
  },
  {
    id: "s7",
    name: "Sole Restore",
    price: 85000,
    duration: 120,
    category: "Shoe",
    icon: "👟",
    description: "Sole restoration & protection",
  },
  {
    id: "s8",
    name: "Waterproofing",
    price: 65000,
    duration: 60,
    category: "Both",
    icon: "🛡️",
    description: "Water repellent coating",
  },
  {
    id: "s9",
    name: "Color Refresh",
    price: 95000,
    duration: 150,
    category: "Both",
    icon: "🎨",
    description: "Color restoration treatment",
  },
  {
    id: "s10",
    name: "Leather Care",
    price: 110000,
    duration: 120,
    category: "Both",
    icon: "💎",
    description: "Premium leather conditioning",
  },
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const generateOrderNumber = (): string => {
  const now = new Date();
  const date = now.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `SS-${date}-${rand}`;
};
