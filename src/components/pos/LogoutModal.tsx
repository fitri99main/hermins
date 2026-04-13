import { motion, AnimatePresence } from "framer-motion";
import { LogOut, AlertTriangle } from "lucide-react";

interface LogoutModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({ open, onConfirm, onCancel }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={onCancel}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full max-w-sm rounded-2xl p-6"
              style={{
                background: "#141820",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}
                >
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h3
                    className="text-base font-bold"
                    style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
                  >
                    Keluar dari Sistem?
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                    Sesi Anda akan diakhiri
                  </p>
                </div>
              </div>
              <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
                Apakah Anda yakin ingin keluar? Pastikan semua transaksi sudah selesai.
              </p>
              <div className="flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onCancel}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    color: "rgba(255,255,255,0.7)",
                    fontFamily: "'Syne', sans-serif",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  Batal
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onConfirm}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                  style={{
                    background: "rgba(239,68,68,0.2)",
                    color: "#f87171",
                    fontFamily: "'Syne', sans-serif",
                    border: "1px solid rgba(239,68,68,0.3)",
                  }}
                >
                  <LogOut size={14} />
                  Keluar
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LogoutModal;
