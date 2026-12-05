import { useEffect, useRef, useState } from 'react';
import { IconCheck, IconAlertTriangle, IconX } from './Icons';

export default function Toast({ toast, onDismiss, isModalOpen = false }) {
  const popoverRef = useRef(null);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;

    const supportsPopover = typeof el.showPopover === 'function';
    if (toast && !isModalOpen) {
      if (supportsPopover && !el.matches(':popover-open')) {
        try {
          el.showPopover();
        } catch {
          // Ignore if already open or detached
        }
      }
    } else if (supportsPopover && el.matches(':popover-open')) {
      try {
        el.hidePopover();
      } catch {
        // Ignore
      }
    }
  }, [toast, isModalOpen]);

  useEffect(() => {
    if (!toast || isModalOpen || isFocusedWithin) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, isModalOpen, isFocusedWithin, onDismiss]);

  const isSuccess = toast?.type === 'success';

  return (
    <div role="region" aria-label="Notifications" aria-live="polite">
      {toast && !isModalOpen && (
        <div
          ref={popoverRef}
          popover="manual"
          onFocus={() => setIsFocusedWithin(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsFocusedWithin(false);
            }
          }}
          className="fixed bottom-6 right-6 top-auto left-auto m-0 z-50 flex items-center gap-3 px-4 py-3.5 rounded-[16px] bg-white border border-[#E5E5E5] shadow-xl text-black max-w-md animate-slideUp"
        >
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
              isSuccess ? 'bg-[#D2E798] text-black' : 'bg-[#FAD2E1] text-black'
            }`}
          >
            {isSuccess ? <IconCheck className="w-4 h-4" /> : <IconAlertTriangle className="w-4 h-4" />}
          </div>

          <div className="flex-1 pr-2">
            <div className="text-[14px] font-[540] text-black">{toast.title}</div>
            <div className="text-[13px] font-[330] text-black mt-0.5">{toast.message}</div>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close notification"
            className="w-8 h-8 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center flex-shrink-0 transition-colors"
          >
            <IconX className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
