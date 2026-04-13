import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Order, OrderStatus, PaymentMethod } from "@/types/pos";
import { formatCurrency } from "@/lib/pos-data";
import { X, Search, Filter } from "lucide-react";

interface OrderHistoryDrawerProps {
  open: boolean;
  orders: Order[];
  onClose: () => void;
  onSelectOrder: (order: Order) => void;
}

const STATUS_COLORS: Record<OrderStatus, { text: string; bg: string }> = {
  Antrian: { text: "#60A5FA", bg: "rgba(59,130,246,0.15)" },
  Proses: { text: "#FBBF24", bg: "rgba(251,191,36,0.15)" },
  Selesai: { text: "#34D399", bg: "rgba(52,211,153,0.15)" },
  Diambil: { text: "#A78BFA", bg: "rgba(167,139,250,0.15)" },
};

const OrderHistoryDrawer: React.FC<OrderHistoryDrawerProps> = ({
  open,
  orders,
  onClose,
  onSelectOrder,
}) => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "">("");
  const [filterPayment, setFilterPayment] = useState<PaymentMethod | "">("");

  const filtered = orders
    .filter((o) => {
      const matchSearch =
        !search ||
        o.customerName.toLowerCase().includes(search.toLowerCase()) ||
        o.orderNumber.toLowerCase().includes(search.toLowerCase());
      const matchStatus = !filterStatus || o.status === filterStatus;
      const matchPayment =
        !filterPayment || o.paymentMethod === filterPayment;
      return matchSearch && matchStatus && matchPayment;
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            style={{ background: "rgba(0,0,0,0.5)" }}
            onClick={onClose}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full z-50 flex flex-col"
            style={{
              width: "420px",
              background: "#141820",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "-20px 0 60px rgba(0,0,0,0.5)",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div>
                <h3
                  className="text-lg font-bold"
                  style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
                >
                  Riwayat Pesanan
                </h3>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {filtered.length} transaksi ditemukan
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Search */}
            <div className="px-5 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="relative mb-3">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama atau nomor pesanan..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-sm outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#fff",
                  }}
                  onFocus={(e) => {
                    e.target.style.border = "1px solid rgba(0,212,170,0.5)";
                  }}
                  onBlur={(e) => {
                    e.target.style.border = "1px solid rgba(255,255,255,0.08)";
                  }}
                />
              </div>

              {/* Filters */}
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as OrderStatus | "")}
                  className="flex-1 px-3 py-1.5 rounded-lg text-xs outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: filterStatus ? "#00D4AA" : "rgba(255,255,255,0.4)",
                  }}
                >
                  <option value="">Semua Status</option>
                  <option value="Antrian">Antrian</option>
                  <option value="Proses">Proses</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Diambil">Diambil</option>
                </select>
                <select
                  value={filterPayment}
                  onChange={(e) => setFilterPayment(e.target.value as PaymentMethod | "")}
                  className="flex-1 px-3 py-1.5 rounded-lg text-xs outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: filterPayment ? "#00D4AA" : "rgba(255,255,255,0.4)",
                  }}
                >
                  <option value="">Semua Pembayaran</option>
                  <option value="Cash">Cash</option>
                  <option value="QRIS">QRIS</option>
                  <option value="Transfer">Transfer</option>
                </select>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2.5" style={{ scrollbarWidth: "thin" }}>
              {filtered.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-16 text-center"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  <div className="text-4xl mb-3">📭</div>
                  <p className="text-sm">Tidak ada transaksi ditemukan</p>
                </div>
              ) : (
                filtered.map((order) => {
                  const sc = STATUS_COLORS[order.status];
                  return (
                    <motion.button
                      key={order.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => {
                        onSelectOrder(order);
                        onClose();
                      }}
                      className="w-full text-left rounded-xl p-3.5 transition-colors"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm font-semibold" style={{ color: "#fff", fontFamily: "'Syne', sans-serif" }}>
                            {order.customerName}
                          </p>
                          <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>
                            {order.orderNumber} · {new Date(order.createdAt).toLocaleDateString("id-ID")}
                          </p>
                        </div>
                        <span
                          className="text-xs px-2.5 py-1 rounded-full font-medium"
                          style={{ background: sc.bg, color: sc.text, fontFamily: "'Syne', sans-serif" }}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {order.items.slice(0, 2).map((item) => (
                            <span
                              key={item.service.id}
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{
                                background: "rgba(255,255,255,0.06)",
                                color: "rgba(255,255,255,0.5)",
                              }}
                            >
                              {item.service.icon} {item.service.name}
                            </span>
                          ))}
                          {order.items.length > 2 && (
                            <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                              +{order.items.length - 2}
                            </span>
                          )}
                        </div>
                        <span
                          className="text-sm font-bold ml-2"
                          style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}
                        >
                          {formatCurrency(order.total)}
                        </span>
                      </div>
                    </motion.button>
                  );
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default OrderHistoryDrawer;
