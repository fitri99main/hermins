import { motion } from "framer-motion";
import { TrendingUp, ShoppingBag, Clock, CheckCircle } from "lucide-react";
import { Order } from "@/types/pos";
import { formatCurrency } from "@/lib/pos-data";

interface KPIStripProps {
  orders: Order[];
}

const KPIStrip: React.FC<KPIStripProps> = ({ orders }) => {
  const todayRevenue = orders
    .filter(
      (o) =>
        o.paymentMethod &&
        new Date(o.createdAt).toDateString() === new Date().toDateString()
    )
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrders = orders.filter(
    (o) => new Date(o.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const pendingJobs = orders.filter(
    (o) => o.status === "Antrian" || o.status === "Proses"
  ).length;

  const completedJobs = orders.filter(
    (o) => o.status === "Selesai" || o.status === "Diambil"
  ).length;

  const kpis = [
    {
      label: "Revenue Hari Ini",
      value: formatCurrency(todayRevenue),
      icon: TrendingUp,
      color: "#F5A623",
      bg: "rgba(245,166,35,0.1)",
      border: "rgba(245,166,35,0.2)",
      glow: "rgba(245,166,35,0.15)",
    },
    {
      label: "Total Pesanan",
      value: totalOrders.toString(),
      icon: ShoppingBag,
      color: "#00D4AA",
      bg: "rgba(0,212,170,0.1)",
      border: "rgba(0,212,170,0.2)",
      glow: "rgba(0,212,170,0.15)",
    },
    {
      label: "Menunggu Proses",
      value: pendingJobs.toString(),
      icon: Clock,
      color: "#FBBF24",
      bg: "rgba(251,191,36,0.1)",
      border: "rgba(251,191,36,0.2)",
      glow: "rgba(251,191,36,0.15)",
    },
    {
      label: "Selesai",
      value: completedJobs.toString(),
      icon: CheckCircle,
      color: "#34D399",
      bg: "rgba(52,211,153,0.1)",
      border: "rgba(52,211,153,0.2)",
      glow: "rgba(52,211,153,0.15)",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.label}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="rounded-xl p-4"
          style={{
            background: kpi.bg,
            border: `1px solid ${kpi.border}`,
            boxShadow: `0 4px 20px ${kpi.glow}`,
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p
                className="text-xs uppercase tracking-wider mb-1"
                style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {kpi.label}
              </p>
              <p
                className="text-2xl font-bold"
                style={{ color: kpi.color, fontFamily: "'Syne', sans-serif" }}
              >
                {kpi.value}
              </p>
            </div>
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: `${kpi.color}20`, color: kpi.color }}
            >
              <kpi.icon size={18} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default KPIStrip;
