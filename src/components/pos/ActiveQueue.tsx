import { motion, AnimatePresence } from "framer-motion";
import { Order, OrderStatus } from "@/types/pos";
import { formatCurrency } from "@/lib/pos-data";
import { Clock, ChevronRight } from "lucide-react";

interface ActiveQueueProps {
  orders: Order[];
  onStatusChange: (orderId: string, status: OrderStatus) => void;
  onSelectOrder: (order: Order) => void;
}

const STATUS_FLOW: OrderStatus[] = ["Antrian", "Proses", "Selesai", "Diambil"];

const STATUS_STYLES: Record<OrderStatus, { bg: string; text: string; border: string; label: string; emoji: string }> = {
  Antrian: {
    bg: "rgba(59,130,246,0.15)",
    text: "#60A5FA",
    border: "rgba(59,130,246,0.3)",
    label: "Antrian",
    emoji: "🔵",
  },
  Proses: {
    bg: "rgba(251,191,36,0.15)",
    text: "#FBBF24",
    border: "rgba(251,191,36,0.3)",
    label: "Proses",
    emoji: "🟡",
  },
  Selesai: {
    bg: "rgba(52,211,153,0.15)",
    text: "#34D399",
    border: "rgba(52,211,153,0.3)",
    label: "Selesai",
    emoji: "🟢",
  },
  Diambil: {
    bg: "rgba(167,139,250,0.15)",
    text: "#A78BFA",
    border: "rgba(167,139,250,0.3)",
    label: "Diambil",
    emoji: "✅",
  },
};

const ActiveQueue: React.FC<ActiveQueueProps> = ({
  orders,
  onStatusChange,
  onSelectOrder,
}) => {
  const activeOrders = orders.filter(
    (o) => o.status !== "Diambil"
  );

  const nextStatus = (current: OrderStatus): OrderStatus => {
    const idx = STATUS_FLOW.indexOf(current);
    return STATUS_FLOW[Math.min(idx + 1, STATUS_FLOW.length - 1)];
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-lg font-bold"
          style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
        >
          Antrian Aktif
        </h2>
        <span
          className="text-xs px-2.5 py-1 rounded-full font-semibold"
          style={{
            background: "rgba(0,212,170,0.15)",
            color: "#00D4AA",
            fontFamily: "'Syne', sans-serif",
          }}
        >
          {activeOrders.length} pesanan
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1" style={{ scrollbarWidth: "thin" }}>
        <AnimatePresence>
          {activeOrders.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              <div className="text-4xl mb-3">🎉</div>
              <p className="text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Tidak ada pesanan aktif
              </p>
            </div>
          ) : (
            activeOrders.map((order) => {
              const style = STATUS_STYLES[order.status];
              const next = nextStatus(order.status);
              return (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="rounded-xl p-3"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: "#fff", fontFamily: "'Syne', sans-serif" }}
                      >
                        {order.customerName}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {order.orderNumber}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-xs flex items-center gap-1"
                        style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        <Clock size={10} />
                        {formatTime(order.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-2.5">
                    {order.items.map((item) => (
                      <span
                        key={item.service.id}
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          color: "rgba(255,255,255,0.6)",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {item.service.icon} {item.service.name} ×{item.quantity}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className="font-bold text-sm"
                      style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}
                    >
                      {formatCurrency(order.total)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectOrder(order)}
                        className="text-xs px-2 py-1 rounded-lg transition-colors flex items-center gap-1"
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          color: "rgba(255,255,255,0.5)",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        Detail <ChevronRight size={10} />
                      </button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onStatusChange(order.id, next)}
                        className="text-xs px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 transition-all"
                        style={{
                          background: style.bg,
                          color: style.text,
                          border: `1px solid ${style.border}`,
                          fontFamily: "'Syne', sans-serif",
                        }}
                      >
                        {style.emoji} {style.label}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ActiveQueue;
