import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-[90] flex items-center gap-3 rounded-xl border border-[#E8D5A5] bg-[#FFFFFF] px-4 py-3 text-sm text-[#34312D] shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4B56A]" />
          <span className="font-medium tracking-wide">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
