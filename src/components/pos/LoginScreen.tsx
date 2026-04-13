import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const LoginScreen = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const success = login(username, password);
    if (!success) {
      setError("Username atau password salah. Coba lagi.");
    }
    setLoading(false);
  };

  const getRole = () => {
    if (username === "admin") return "Admin";
    if (username === "kasir") return "Kasir";
    if (username === "staff") return "Staff";
    return null;
  };

  const role = getRole();

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "#0F1117", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00D4AA 1px, transparent 1px), linear-gradient(90deg, #00D4AA 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "#00D4AA" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ background: "#F5A623" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,212,170,0.2), rgba(0,212,170,0.05))",
                border: "1px solid rgba(0,212,170,0.3)",
                boxShadow: "0 0 30px rgba(0,212,170,0.15)",
              }}
            >
              👟
            </div>
          </div>
          <h1
            className="text-4xl font-bold tracking-tight"
            style={{
              fontFamily: "'Syne', sans-serif",
              color: "#ffffff",
            }}
          >
            ShoeSofa
            <span style={{ color: "#00D4AA" }}> POS</span>
          </h1>
          <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.4)" }}>
            Professional Cleaning Service Management
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-8"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow:
              "0 25px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-xl font-semibold"
              style={{ fontFamily: "'Syne', sans-serif", color: "#fff" }}
            >
              Masuk ke Sistem
            </h2>
            {role && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs font-medium px-3 py-1 rounded-full"
                style={{
                  background: "rgba(0,212,170,0.15)",
                  color: "#00D4AA",
                  border: "1px solid rgba(0,212,170,0.3)",
                  fontFamily: "'Syne', sans-serif",
                }}
              >
                {role}
              </motion.span>
            )}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Username */}
            <div>
              <label
                className="block text-xs font-medium mb-2 uppercase tracking-wider"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                placeholder="Masukkan username"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                  fontFamily: "'Space Grotesk', sans-serif",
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
            </div>

            {/* Password */}
            <div>
              <label
                className="block text-xs font-medium mb-2 uppercase tracking-wider"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Masukkan password"
                  className="w-full px-4 py-3 pr-12 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff",
                    fontFamily: "'Space Grotesk', sans-serif",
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
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs px-3 py-2 rounded-lg"
                style={{
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  color: "#f87171",
                }}
              >
                {error}
              </motion.div>
            )}

            {/* Login Button */}
            <motion.button
              type="submit"
              disabled={loading || !username || !password}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 mt-2"
              style={{
                background: loading
                  ? "rgba(0,212,170,0.3)"
                  : "linear-gradient(135deg, #00D4AA, #00B890)",
                color: loading ? "rgba(255,255,255,0.5)" : "#0F1117",
                fontFamily: "'Syne', sans-serif",
                boxShadow: loading ? "none" : "0 4px 20px rgba(0,212,170,0.3)",
                cursor: loading || !username || !password ? "not-allowed" : "pointer",
              }}
            >
              {loading ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Memverifikasi...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Masuk
                </>
              )}
            </motion.button>
          </form>

          {/* Hint */}
          <div
            className="mt-6 pt-5 space-y-1"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p
              className="text-xs text-center mb-2"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Demo Credentials:
            </p>
            {[
              { u: "admin", p: "admin123", r: "Admin" },
              { u: "kasir", p: "kasir123", r: "Kasir" },
              { u: "staff", p: "staff123", r: "Staff" },
            ].map((c) => (
              <button
                key={c.u}
                type="button"
                onClick={() => {
                  setUsername(c.u);
                  setPassword(c.p);
                  setError("");
                }}
                className="w-full text-xs py-1.5 px-3 rounded-lg text-left transition-colors"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <span style={{ color: "#00D4AA" }}>{c.r}</span>: {c.u} / {c.p}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginScreen;
