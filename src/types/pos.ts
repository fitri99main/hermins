export type UserRole = "Admin" | "Kasir" | "Staff";

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export type ItemType = "Shoe" | "Sofa";

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  category: ItemType | "Both";
  icon: string;
  description: string;
}

export type OrderStatus = "Antrian" | "Proses" | "Selesai" | "Diambil";
export type PaymentMethod = "Cash" | "QRIS" | "Transfer";

export interface OrderItem {
  service: Service;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  itemType: ItemType;
  items: OrderItem[];
  notes?: string;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  amountPaid?: number;
  total: number;
  createdAt: Date;
  completedAt?: Date;
}
