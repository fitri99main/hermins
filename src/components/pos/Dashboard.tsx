import { useState } from "react";
import { motion } from "framer-motion";
import { LogOut, History, Bell } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Order, OrderStatus, PaymentMethod } from "@/types/pos";
import KPIStrip from "./KPIStrip";
import NewOrderPanel from "./NewOrderPanel";
import ActiveQueue from "./ActiveQueue";
import OrderDetailModal from "./OrderDetailModal";
import OrderHistoryDrawer from "./OrderHistoryDrawer";
import LogoutModal from "./LogoutModal";

// Seed some demo orders
const DEMO_ORDERS: Order[] = [
  {
    id: "demo1",
    orderNumber: "SS-250101-001",
    customerName: "Budi Handoko",
    itemType: "Shoe",
    items: [
      {
        service: {
          id: "s1",
          name: "Deep Clean",
          price: 75000,
          duration: 120,
          category: "Shoe",
          icon: "✨",
          description: "Full deep cleaning treatment",
        },
        quantity: 2,
      },
    ],
    status: "Proses",
    total: 150000,
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "demo2",
    orderNumber: "SS-250101-002",
    customerName: "Siti Rahayu",
    itemType: "Sofa",
    items: [
      {
        service: {
          id: "s5",
          name: "Sofa Steam",
          price: 150000,
          duration: 180,
          category: "Sofa",
          icon: "💨",
          description: "Steam clean & sanitize",
        },
        quantity: 1,
      },
    ],
    status: "Antrian",
    total: 150000,
    createdAt: new Date(Date.now() - 1800000),
  },
  {
    id: "demo3",
    orderNumber: "SS-250101-003",
    customerName: "Ahmad Fauzi",
    itemType: "Shoe",
    items: [
      {
        service: {
          id: "s2",
          name: "Express Wash",
          price: 45000,
          duration: 60,
          category: "Shoe",
          icon: "⚡",
          description: "Quick wash & dry service",
        },
        quantity: 3,
      },
    ],
    status: "Selesai",
    paymentMethod: "Cash",
    amountPaid: 150000,
    total: 135000,
    createdAt: new Date(Date.now() - 7200000),
  },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>(DEMO_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const handleCreateOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handlePaymentComplete = (
    orderId: string,
    method: PaymentMethod,
    amountPaid: number
  ) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              paymentMethod: method,
              amountPaid,
              status: "Selesai",
              completedAt: new Date(),
            }
          : o
      )
    );
    if (selectedOrder?.id === orderId) {
      setSelectedOrder((prev) =>
        prev
          ? {
              ...prev,
              paymentMethod: method,
              amountPaid,
              status: "Selesai",
            }
          : null
      );
    }
  };

  const roleColors: Record<string, string> = {
    Admin: "#00D4AA",
    Kasir: "#F5A623",
    Staff: "#A78BFA",
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "#0F1117",
        fontFamily: "'Space Grotesk', sans-serif",
        backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(0,212,170,0.03) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(245,166,35,0.03) 0%, transparent 60%)",
      }}
    >
      {/* Top Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-6 py-4"
        style={{
          background: "rgba(255,255,255,0.02)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: "rgba(0,212,170,0.15)",
              border: "1px solid rgba(0,212,170,0.3)",
            }}
          >
            👟
          </div>
          <div>
            <h1
              className="text-base font-bold"
              style={{ fontFamily: "'Syne', sans-serif", color: "#fff", lineHeight: 1 }}
            >
              ShoeSofa <span style={{ color: "#00D4AA" }}>POS</span>
            </h1>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* History */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHistory(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.6)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            <History size={15} />
            <span className="hidden sm:inline">Riwayat</span>
          </motion.button>

          {/* User Info */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                background: `${roleColors[user?.role || "Staff"]}20`,
                color: roleColors[user?.role || "Staff"],
                border: `1px solid ${roleColors[user?.role || "Staff"]}30`,
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {user?.name?.charAt(0)}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold" style={{ color: "#fff", fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>
                {user?.name}
              </p>
              <p
                className="text-xs"
                style={{ color: roleColors[user?.role || "Staff"] }}
              >
                {user?.role}
              </p>
            </div>
          </div>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowLogout(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors"
            style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.2)",
              color: "#f87171",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            <LogOut size={15} />
            <span className="hidden sm:inline">Keluar</span>
          </motion.button>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-4 p-6 overflow-hidden">
        {/* KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <KPIStrip orders={orders} />
        </motion.div>

        {/* Bento Grid */}
        <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
          {/* New Order Panel — 4 cols */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="col-span-4 rounded-2xl p-4 flex flex-col overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              backdropFilter: "blur(10px)",
            }}
          >
            <NewOrderPanel onCreateOrder={handleCreateOrder} />
          </motion.div>

          {/* Active Queue — 5 cols */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="col-span-5 rounded-2xl p-4 flex flex-col overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <ActiveQueue
              orders={orders}
              onStatusChange={handleStatusChange}
              onSelectOrder={setSelectedOrder}
            />
          </motion.div>

          {/* Right Stats Panel — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="col-span-3 flex flex-col gap-4"
          >
            {/* Completed Orders */}
            <div
              className="rounded-2xl p-4 flex-1"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <h3
                className="text-sm font-bold mb-3"
                style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
              >
                ✅ Pesanan Selesai
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
                {orders
                  .filter((o) => o.status === "Diambil" || o.status === "Selesai")
                  .slice(0, 6)
                  .map((order) => (
                    <motion.button
                      key={order.id}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedOrder(order)}
                      className="w-full text-left px-3 py-2 rounded-lg transition-colors"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "#fff", fontFamily: "'Syne', sans-serif" }}
                      >
                        {order.customerName}
                      </p>
                      <div className="flex justify-between mt-0.5">
                        <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                          {order.orderNumber}
                        </span>
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}
                        >
                          {new Intl.NumberFormat("id-ID", {
                            notation: "compact",
                            currency: "IDR",
                          }).format(order.total)}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                {orders.filter((o) => o.status === "Diambil" || o.status === "Selesai").length === 0 && (
                  <p className="text-xs text-center py-4" style={{ color: "rgba(255,255,255,0.3)" }}>
                    Belum ada pesanan selesai
                  </p>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div
              className="rounded-2xl p-4"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <h3
                className="text-sm font-bold mb-3"
                style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
              >
                📊 Status Overview
              </h3>
              <div className="space-y-2">
                {(["Antrian", "Proses", "Selesai", "Diambil"] as OrderStatus[]).map((status) => {
                  const count = orders.filter((o) => o.status === status).length;
                  const colors: Record<OrderStatus, string> = {
                    Antrian: "#60A5FA",
                    Proses: "#FBBF24",
                    Selesai: "#34D399",
                    Diambil: "#A78BFA",
                  };
                  return (
                    <div key={status} className="flex justify-between items-center">
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Space Grotesk', sans-serif" }}>
                        {status}
                      </span>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: `${Math.max(4, (count / Math.max(orders.length, 1)) * 60)}px`,
                            background: colors[status],
                            opacity: 0.7,
                          }}
                        />
                        <span
                          className="text-xs font-bold w-4 text-right"
                          style={{ color: colors[status], fontFamily: "'Syne', sans-serif" }}
                        >
                          {count}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modals & Drawers */}
      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onPaymentComplete={handlePaymentComplete}
      />

      <OrderHistoryDrawer
        open={showHistory}
        orders={orders}
        onClose={() => setShowHistory(false)}
        onSelectOrder={setSelectedOrder}
      />

      <LogoutModal
        open={showLogout}
        onConfirm={logout}
        onCancel={() => setShowLogout(false)}
      />
    </div>
  );
};

export default Dashboard;
