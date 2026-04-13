import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Order, PaymentMethod } from "@/types/pos";
import { formatCurrency } from "@/lib/pos-data";
import { X, Printer, CheckCircle, Wallet, QrCode, ArrowLeftRight } from "lucide-react";

interface OrderDetailModalProps {
  order: Order | null;
  onClose: () => void;
  onPaymentComplete: (orderId: string, method: PaymentMethod, amountPaid: number) => void;
}

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({
  order,
  onClose,
  onPaymentComplete,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash");
  const [amountInput, setAmountInput] = useState("");
  const [showReceipt, setShowReceipt] = useState(false);
  const [paid, setPaid] = useState(false);

  if (!order) return null;

  const amountPaid = parseFloat(amountInput.replace(/\D/g, "")) || 0;
  const change = amountPaid - order.total;

  const handlePay = () => {
    if (paymentMethod === "Cash" && amountPaid < order.total) return;
    onPaymentComplete(order.id, paymentMethod, amountPaid || order.total);
    setPaid(true);
    setShowReceipt(true);
  };

  const isPaid = order.paymentMethod != null;

  return (
    <AnimatePresence>
      {order && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full max-w-lg rounded-2xl overflow-hidden"
              style={{
                background: "#141820",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div>
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
                  >
                    {showReceipt ? "Struk Pembayaran" : "Detail Pesanan"}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                    {order.orderNumber}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                  style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 max-h-[80vh] overflow-y-auto">
                {showReceipt || isPaid ? (
                  <ReceiptView order={order} onClose={onClose} />
                ) : (
                  <>
                    {/* Order Info */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <InfoCard label="Pelanggan" value={order.customerName} />
                      <InfoCard label="Jenis" value={order.itemType === "Shoe" ? "👟 Sepatu" : "🛋️ Sofa"} />
                    </div>

                    {/* Items */}
                    <div className="mb-4">
                      <p className="text-xs uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Layanan
                      </p>
                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div
                            key={item.service.id}
                            className="flex justify-between items-center py-2 px-3 rounded-lg"
                            style={{ background: "rgba(255,255,255,0.04)" }}
                          >
                            <span className="text-sm" style={{ color: "#fff" }}>
                              {item.service.icon} {item.service.name} ×{item.quantity}
                            </span>
                            <span
                              className="text-sm font-semibold"
                              style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}
                            >
                              {formatCurrency(item.service.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {order.notes && (
                      <div
                        className="mb-4 px-3 py-2.5 rounded-lg"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                      >
                        <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>Catatan:</p>
                        <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>{order.notes}</p>
                      </div>
                    )}

                    {/* Total */}
                    <div
                      className="flex justify-between items-center py-3 px-4 rounded-xl mb-5"
                      style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.2)" }}
                    >
                      <span className="font-semibold" style={{ color: "#fff", fontFamily: "'Syne', sans-serif" }}>
                        Total
                      </span>
                      <span
                        className="text-2xl font-bold"
                        style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}
                      >
                        {formatCurrency(order.total)}
                      </span>
                    </div>

                    {/* Payment Method */}
                    <div className="mb-4">
                      <p className="text-xs uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Metode Pembayaran
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Cash", "QRIS", "Transfer"] as PaymentMethod[]).map((method) => {
                          const icons = { Cash: Wallet, QRIS: QrCode, Transfer: ArrowLeftRight };
                          const Icon = icons[method];
                          return (
                            <motion.button
                              key={method}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setPaymentMethod(method)}
                              className="py-2.5 rounded-xl flex flex-col items-center gap-1 text-xs font-medium transition-all"
                              style={{
                                background:
                                  paymentMethod === method
                                    ? "rgba(0,212,170,0.2)"
                                    : "rgba(255,255,255,0.05)",
                                border:
                                  paymentMethod === method
                                    ? "1px solid rgba(0,212,170,0.5)"
                                    : "1px solid rgba(255,255,255,0.08)",
                                color:
                                  paymentMethod === method ? "#00D4AA" : "rgba(255,255,255,0.5)",
                                fontFamily: "'Syne', sans-serif",
                              }}
                            >
                              <Icon size={16} />
                              {method}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Cash input */}
                    {paymentMethod === "Cash" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mb-4"
                      >
                        <label className="block text-xs uppercase tracking-wider mb-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                          Jumlah Diterima
                        </label>
                        <input
                          type="number"
                          value={amountInput}
                          onChange={(e) => setAmountInput(e.target.value)}
                          placeholder={order.total.toString()}
                          className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "#fff",
                          }}
                          onFocus={(e) => {
                            e.target.style.border = "1px solid rgba(0,212,170,0.5)";
                            e.target.style.boxShadow = "0 0 0 3px rgba(0,212,170,0.1)";
                          }}
                          onBlur={(e) => {
                            e.target.style.border = "1px solid rgba(255,255,255,0.1)";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                        {amountPaid >= order.total && amountPaid > 0 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-2 flex justify-between px-3 py-2 rounded-lg"
                            style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)" }}
                          >
                            <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>Kembalian:</span>
                            <span className="text-sm font-bold" style={{ color: "#34D399", fontFamily: "'Syne', sans-serif" }}>
                              {formatCurrency(change)}
                            </span>
                          </motion.div>
                        )}
                      </motion.div>
                    )}

                    {/* QRIS / Transfer info */}
                    {paymentMethod === "QRIS" && (
                      <div
                        className="mb-4 flex flex-col items-center py-4 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >
                        <div
                          className="w-32 h-32 rounded-xl flex items-center justify-center text-5xl mb-2"
                          style={{ background: "#fff" }}
                        >
                          📱
                        </div>
                        <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                          Scan QR Code untuk membayar
                        </p>
                        <p className="text-lg font-bold mt-1" style={{ color: "#00D4AA", fontFamily: "'Syne', sans-serif" }}>
                          {formatCurrency(order.total)}
                        </p>
                      </div>
                    )}

                    {paymentMethod === "Transfer" && (
                      <div
                        className="mb-4 px-4 py-3 rounded-xl space-y-1.5"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Transfer ke:</p>
                        <p className="text-sm font-semibold" style={{ color: "#fff" }}>BCA: 1234-5678-9012</p>
                        <p className="text-sm font-semibold" style={{ color: "#fff" }}>a.n. ShoeSofa Cleaning</p>
                        <p className="text-sm font-bold" style={{ color: "#F5A623", fontFamily: "'Syne', sans-serif" }}>
                          Nominal: {formatCurrency(order.total)}
                        </p>
                      </div>
                    )}

                    {/* Confirm */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handlePay}
                      disabled={paymentMethod === "Cash" && amountPaid < order.total}
                      className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
                      style={{
                        background:
                          paymentMethod === "Cash" && amountPaid < order.total
                            ? "rgba(255,255,255,0.06)"
                            : "linear-gradient(135deg, #00D4AA, #00B890)",
                        color:
                          paymentMethod === "Cash" && amountPaid < order.total
                            ? "rgba(255,255,255,0.3)"
                            : "#0F1117",
                        fontFamily: "'Syne', sans-serif",
                        cursor:
                          paymentMethod === "Cash" && amountPaid < order.total
                            ? "not-allowed"
                            : "pointer",
                        boxShadow:
                          paymentMethod === "Cash" && amountPaid < order.total
                            ? "none"
                            : "0 4px 20px rgba(0,212,170,0.3)",
                      }}
                    >
                      <CheckCircle size={16} />
                      Konfirmasi Pembayaran
                    </motion.button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const InfoCard = ({ label, value }: { label: string; value: string }) => (
  <div
    className="px-3 py-2.5 rounded-lg"
    style={{ background: "rgba(255,255,255,0.04)" }}
  >
    <p className="text-xs mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
    <p className="text-sm font-medium" style={{ color: "#fff", fontFamily: "'Syne', sans-serif" }}>{value}</p>
  </div>
);

const ReceiptView = ({ order, onClose }: { order: Order; onClose: () => void }) => (
  <div>
    <div
      className="rounded-xl p-5 mb-4"
      style={{
        background: "#fff",
        color: "#111",
        fontFamily: "monospace",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      <div className="text-center mb-4 pb-3 border-b border-dashed border-gray-300">
        <p className="font-bold text-lg">👟 ShoeSofa POS</p>
        <p className="text-xs text-gray-500">Professional Cleaning Service</p>
        <p className="text-xs text-gray-500 mt-1">{order.orderNumber}</p>
        <p className="text-xs text-gray-500">
          {new Date(order.createdAt).toLocaleString("id-ID")}
        </p>
      </div>
      <div className="mb-3 pb-3 border-b border-dashed border-gray-300">
        <p className="text-xs"><strong>Pelanggan:</strong> {order.customerName}</p>
        <p className="text-xs"><strong>Jenis:</strong> {order.itemType}</p>
      </div>
      <div className="mb-3 pb-3 border-b border-dashed border-gray-300 space-y-1">
        {order.items.map((item) => (
          <div key={item.service.id} className="flex justify-between text-xs">
            <span>{item.service.name} ×{item.quantity}</span>
            <span>{formatCurrency(item.service.price * item.quantity)}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between font-bold">
        <span>TOTAL</span>
        <span>{formatCurrency(order.total)}</span>
      </div>
      {order.paymentMethod && (
        <div className="mt-2 text-xs text-gray-500">
          <p>Pembayaran: {order.paymentMethod}</p>
          {order.amountPaid && order.amountPaid > order.total && (
            <p>Kembalian: {formatCurrency(order.amountPaid - order.total)}</p>
          )}
        </div>
      )}
      <div className="text-center mt-4 text-xs text-gray-400">
        <p>Terima kasih atas kepercayaan Anda!</p>
        <p>★★★★★</p>
      </div>
    </div>
    <div className="flex gap-2">
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => window.print()}
        className="flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
        style={{
          background: "rgba(255,255,255,0.08)",
          color: "#fff",
          fontFamily: "'Syne', sans-serif",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Printer size={15} />
        Print Struk
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onClose}
        className="flex-1 py-3 rounded-xl font-semibold text-sm"
        style={{
          background: "linear-gradient(135deg, #00D4AA, #00B890)",
          color: "#0F1117",
          fontFamily: "'Syne', sans-serif",
        }}
      >
        Selesai
      </motion.button>
    </div>
  </div>
);

export default OrderDetailModal;
