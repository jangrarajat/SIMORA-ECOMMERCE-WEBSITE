import { motion } from "framer-motion";
import { X } from "lucide-react";

const ROWS = [
  ["XS", "84–88", "66–70", "88–92"],
  ["S", "88–92", "70–74", "92–96"],
  ["M", "92–96", "74–78", "96–100"],
  ["L", "96–100", "78–82", "100–104"],
  ["XL", "100–104", "82–86", "104–108"],
];

export default function SizeGuide({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[90] grid place-items-center bg-ink/50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-canvas p-8"
      >
        <div className="flex items-center justify-between">
          <p className="font-serif text-2xl">Size Guide</p>
          <button onClick={onClose}><X size={20} /></button>
        </div>
        <p className="mt-2 text-xs text-muted">Measurements in centimetres. Body measurements.</p>
        <table className="mt-6 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ink/20">
              <th className="py-2 font-medium">Size</th>
              <th className="py-2 font-medium">Chest</th>
              <th className="py-2 font-medium">Waist</th>
              <th className="py-2 font-medium">Hip</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r[0]} className="border-b border-ink/10">
                {r.map((c) => (<td key={c} className="py-2 text-muted">{c}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}