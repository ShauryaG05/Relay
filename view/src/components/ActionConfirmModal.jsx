import { useEffect, useRef, useState } from 'react';
import { IconAlertTriangle, IconRotateCcw, IconPower, IconX } from './Icons';

export default function ActionConfirmModal({ isOpen, action, device, onConfirm, onCancel }) {
  const [countdown, setCountdown] = useState(5);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && action) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, action]);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(5);
      return;
    }

    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onConfirm();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, onConfirm]);

  const isShutdown = action?.id === 'shutdown';
  const isRestart = action?.id === 'restart';

  const title = isShutdown
    ? 'Shut Down Remote System'
    : isRestart
    ? 'Restart Remote System'
    : `Confirm ${action?.title || ''}`;

  const desc = isShutdown
    ? `This will completely power off "${device?.name}". You will lose remote access until someone physically powers the machine back on or triggers Wake-on-LAN.`
    : isRestart
    ? `This will gracefully reboot "${device?.name}". Active terminal and background tasks will be terminated. Reconnection usually takes ~45 seconds.`
    : `Are you sure you want to trigger ${action?.title || ''} on ${device?.name}?`;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="confirm-modal-title"
      onClose={onCancel}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[24px] bg-white border border-[#E5E5E5] p-6 text-black shadow-2xl"
    >
      {action && (
        <div>
          {/* Close Button */}
          <button
            type="button"
            onClick={onCancel}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center transition-colors"
            title="Cancel (Esc)"
            aria-label="Cancel"
          >
            <IconX className="w-4 h-4" />
          </button>

          {/* Header with Icon */}
          <div className="flex items-start gap-4 pr-10">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                isShutdown ? 'bg-[#FAD2E1] text-black' : isRestart ? 'bg-[#D2E798] text-black' : 'bg-[#F5F5F5] text-black'
              }`}
            >
              {isShutdown ? (
                <IconPower className="w-5 h-5" />
              ) : isRestart ? (
                <IconRotateCcw className="w-5 h-5" />
              ) : (
                <IconAlertTriangle className="w-5 h-5" />
              )}
            </div>

            <div className="flex-1">
              <h1 id="confirm-modal-title" className="text-[20px] font-[540] tracking-[-0.14px] text-black">
                {title}
              </h1>
              <p className="mt-1.5 text-[14px] font-[330] text-black leading-[1.43]">{desc}</p>
            </div>
          </div>

          {/* Target Details Badge */}
          <div className="mt-5 p-3.5 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-between text-[13px]">
            <div>
              <span className="type-caption text-black mr-2">TARGET</span>
              <span className="font-[540] text-black">{device?.name}</span>
            </div>
            <span className="font-mono text-black">{device?.ip}</span>
          </div>

          {/* Countdown Bar */}
          <div className="mt-5">
            <div className="flex justify-between text-[13px] text-black mb-2">
              <span className="font-[330]">Auto-executing in</span>
              <span className="font-mono font-bold">{countdown}s</span>
            </div>
            <div className="w-full h-2 bg-[#F5F5F5] rounded-full overflow-hidden border border-[#E5E5E5]">
              <div
                className={`h-full transition-all duration-1000 ease-linear rounded-full ${
                  isShutdown ? 'bg-[#E11D8F]' : 'bg-black'
                }`}
                style={{ width: `${(countdown / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              autoFocus
              onClick={onCancel}
              className="flex-1 rounded-[50px] border border-[#E5E5E5] bg-white hover:bg-[#F5F5F5] text-black px-5 py-2.5 text-[15px] font-[480] min-h-[44px] transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              className={`flex-1 rounded-[50px] px-5 py-2.5 text-[15px] font-[480] min-h-[44px] text-white transition-transform active:scale-[0.98] ${
                isShutdown ? 'bg-[#E11D8F]' : 'bg-black'
              }`}
            >
              Confirm now
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
