import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, FileText } from "lucide-react";
import { Service, ItemType, Order, OrderItem } from "@/types/pos";
import { SERVICES, formatCurrency, generateOrderNumber } from "@/lib/pos-data";
import ServiceGrid from "./ServiceGrid";

interface NewOrderPanelProps {
  onCreateOrder: (order: Order) => void;
}

const NewOrderPanel: React.FC<NewOrderPanelProps> = ({ onCreateOrder }) => {
  const [customerName, setCustomerName] = useState("");
  const [itemType, setItemType] = useState<ItemType | "">("");
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");

  const toggleService = (service: Service) => {
    setSelectedServices((prev) => {
      const exists = prev.find((s) => s.id === service.id);
      if (exists) {
        const updated = prev.filter((s) => s.id !== service.id);
        const q = { ...quantities };
        delete q[service.id];
        setQuantities(q);
        return updated;
      } else {
        setQuantities((q) => ({ ...q, [service.id]: 1 }));
        return [...prev, service];
      }
    });
  };

  const updateQty = (serviceId: string, delta: number) => {
    setQuantities((q) => {
      const current = q[serviceId] ?? 1;
      const next = Math.max(1, current + delta);
      return { ...q, [serviceId]: next };
    });
  };

  const subtotal = selectedServices.reduce((sum, s) => {
    return sum + s.price * (quantities[s.id] ?? 1);
  }, 0);

  const handleConfirm = () => {
    if (!customerName || !itemType || selectedServices.length === 0) return;

    const items: OrderItem[] = selectedServices.map((s) => ({
      service: s,
      quantity: quantities[s.id] ?? 1,
    }));

    const order: Order = {
      id: crypto.randomUUID(),
      orderNumber: generateOrderNumber(),
      customerName,
      itemType,
      items,
      notes,
      status: "Antrian",
      total: subtotal,
      createdAt: new Date(),
    };

    onCreateOrder(order);
    setCustomerName("");
    setItemType("");
    setSelectedServices([]);
    setQuantities({});
    setNotes("");
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#fff",
    fontFamily: "'Space Grotesk', sans-serif",
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.border = "1px solid rgba(0,212,170,0.5)";
    e.target.style.boxShadow = "0 0 0 3px rgba(0,212,170,0.1)";
  };

  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.border = "1px solid rgba(255,255,255,0.08)";
    e.target.style.boxShadow = "none";
  };

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <h2
        className="text-lg font-bold mb-4"
        style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
      >
        Pesanan Baru
      </h2>

      {/* Customer Name */}
      <div className="mb-3">
        <label className="block text-xs uppercase tracking-wider mb-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
          Nama Pelanggan
        </label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Masukkan nama..."
          className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
          style={inputStyle}
          onFocus={focusStyle}
          onBlur={blurStyle}
        />
      </div>

      {/* Item Type */}
      <div className="mb-4">
        <label className="block text-xs uppercase tracking-wider mb-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
          Jenis Item
        </label>
        <div className="grid grid-cols-2 gap-2">
          {(["Shoe", "Sofa"] as ItemType[]).map((type) => (
            <motion.button
              key={type}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setItemType(type);
                setSelectedServices([]);
                setQuantities({});
              }}
              className="py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{
                background:
                  itemType === type
                    ? "rgba(0,212,170,0.2)"
                    : "rgba(255,255,255,0.05)",
                border:
                  itemType === type
                    ? "1px solid rgba(0,212,170,0.5)"
                    : "1px solid rgba(255,255,255,0.08)",
                color: itemType === type ? "#00D4AA" : "rgba(255,255,255,0.6)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {type === "Shoe" ? "👟 Sepatu" : "🛋️ Sofa"}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Service Grid */}
      <div className="mb-3">
        <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
          Pilih Layanan {!itemType && <span style={{ color: "#F5A623" }}>(pilih jenis item dulu)</span>}
        </label>
        <div className="max-h-56 overflow-y-auto pr-1" style={{ scrollbarWidth: "thin" }}>
          <ServiceGrid
            services={SERVICES}
            selectedServices={selectedServices}
            itemType={itemType}
            onToggle={toggleService}
          />
        </div>
      </div>

      {/* Selected Items with Quantity */}
      {selectedServices.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-3 space-y-1.5 max-h-32 overflow-y-auto"
        >
          {selectedServices.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-lg px-3 py-2"
              style={{ background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.15)" }}
            >
              <span className="text-xs" style={{ color: "#fff" }}>
                {s.icon} {s.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(s.id, -1)}
                  className="w-5 h-5 rounded flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.1)", color: "#fff" }}
                >
                  <Minus size={10} />
                </button>
                <span className="text-xs font-bold w-4 text-center" style={{ color: "#00D4AA", fontFamily: "'Syne', sans-serif" }}>
                  {quantities[s.id] ?? 1}
                </span>
                <button
                  onClick={() => updateQty(s.id, 1)}
                  className="w-5 h-5 rounded flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.1)", color: "#fff" }}
                >
                  <Plus size={10} />
                </button>
                <span className="text-xs ml-1" style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}>
                  {formatCurrency(s.price * (quantities[s.id] ?? 1))}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Notes */}
      <div className="mb-3">
        <label className="block text-xs uppercase tracking-wider mb-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
          Catatan (opsional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Instruksi khusus..."
          rows={2}
          className="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all resize-none"
          style={inputStyle}
          onFocus={focusStyle}
          onBlur={blurStyle}
        />
      </div>

      {/* Subtotal & Confirm */}
      <div
        className="mt-auto pt-3 rounded-xl p-3"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            {selectedServices.length} layanan dipilih
          </span>
          <span className="text-xl font-bold" style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}>
            {formatCurrency(subtotal)}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleConfirm}
          disabled={!customerName || !itemType || selectedServices.length === 0}
          className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          style={{
            background:
              !customerName || !itemType || selectedServices.length === 0
                ? "rgba(255,255,255,0.06)"
                : "linear-gradient(135deg, #00D4AA, #00B890)",
            color:
              !customerName || !itemType || selectedServices.length === 0
                ? "rgba(255,255,255,0.2)"
                : "#0F1117",
            fontFamily: "'Syne', sans-serif",
            cursor:
              !customerName || !itemType || selectedServices.length === 0
                ? "not-allowed"
                : "pointer",
            boxShadow:
              !customerName || !itemType || selectedServices.length === 0
                ? "none"
                : "0 4px 15px rgba(0,212,170,0.3)",
          }}
        >
          <FileText size={15} />
          Buat Pesanan
        </motion.button>
      </div>
    </div>
  );
};

export default NewOrderPanel;
