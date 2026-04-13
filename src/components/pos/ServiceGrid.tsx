import { motion } from "framer-motion";
import { Service, ItemType } from "@/types/pos";
import { formatCurrency } from "@/lib/pos-data";
import { CheckCircle } from "lucide-react";

interface ServiceGridProps {
  services: Service[];
  selectedServices: Service[];
  itemType: ItemType | "";
  onToggle: (service: Service) => void;
}

const ServiceGrid: React.FC<ServiceGridProps> = ({
  services,
  selectedServices,
  itemType,
  onToggle,
}) => {
  const filteredServices = itemType
    ? services.filter((s) => s.category === itemType || s.category === "Both")
    : services;

  const isSelected = (service: Service) =>
    selectedServices.some((s) => s.id === service.id);

  return (
    <div className="grid grid-cols-2 gap-2">
      {filteredServices.map((service, i) => {
        const selected = isSelected(service);
        return (
          <motion.button
            key={service.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggle(service)}
            className="relative text-left p-3 rounded-xl transition-all duration-200"
            style={{
              background: selected
                ? "rgba(0,212,170,0.15)"
                : "rgba(255,255,255,0.03)",
              border: selected
                ? "1px solid rgba(0,212,170,0.5)"
                : "1px solid rgba(255,255,255,0.07)",
              boxShadow: selected ? "0 0 16px rgba(0,212,170,0.2)" : "none",
            }}
          >
            {selected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2"
                style={{ color: "#00D4AA" }}
              >
                <CheckCircle size={14} />
              </motion.div>
            )}
            <div className="text-xl mb-1.5">{service.icon}</div>
            <p
              className="text-xs font-semibold mb-0.5"
              style={{
                color: selected ? "#00D4AA" : "#fff",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {service.name}
            </p>
            <p
              className="text-xs"
              style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {service.description}
            </p>
            <p
              className="text-sm font-bold mt-1.5"
              style={{
                color: selected ? "#00D4AA" : "#F5A623",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {formatCurrency(service.price)}
            </p>
          </motion.button>
        );
      })}
    </div>
  );
};

export default ServiceGrid;
