import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="fade-enter fixed bottom-6 left-1/2 z-[80] -translate-x-1/2" role="status" aria-live="polite">
      <div className="flex items-center gap-3 bg-ink px-6 py-3.5 text-sm text-ivory shadow-xl">
        <Check size={15} className="text-champagne" />
        {toast}
      </div>
    </div>
  );
}