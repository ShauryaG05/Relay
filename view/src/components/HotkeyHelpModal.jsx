import { useEffect, useRef } from 'react';
import { IconKeyboard, IconX } from './Icons';

export default function HotkeyHelpModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const hotkeysList = [
    {
      category: 'Power & Security Hotkeys',
      bg: 'bg-[#D2E798]',
      items: [
        { key: 'L', label: 'Lock Device', desc: 'Instantly lock target screen and enforce password challenge' },
        { key: 'R', label: 'Restart Device', desc: 'Gracefully reboot operating system with safety countdown' },
        { key: 'S', label: 'Shutdown System', desc: 'Power down target machine (requires WoL to power back on)' },
        { key: 'Z', label: 'Sleep / Suspend', desc: 'Trigger low-power standby mode preserving active RAM' },
        { key: 'O', label: 'Log Out Session', desc: 'End current graphical user session to return to login screen' }
      ]
    },
    {
      category: 'Media & Device Control',
      bg: 'bg-[#C7F2E3]',
      items: [
        { key: 'M', label: 'Toggle Mute', desc: 'Instantly silence or unmute target audio output' },
        { key: 'D', label: 'Blank Screen', desc: 'Toggle display power/blackout for privacy while keeping OS running' },
        { key: 'P', label: 'Remote Screenshot', desc: 'Capture high-res preview of remote display view' }
      ]
    },
    {
      category: 'Shell & Interface',
      bg: 'bg-[#E2D9F3]',
      items: [
        { key: 'T', label: 'Terminal / Shell', desc: 'Open interactive elevated remote command shell' },
        { key: '?', label: 'Hotkey Guide', desc: 'Open / close this keyboard shortcuts cheat-sheet' },
        { key: 'ESC', label: 'Cancel / Close', desc: 'Abort active countdowns or dismiss open overlays' }
      ]
    }
  ];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="hotkey-help-title"
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden text-black max-h-[85vh] open:flex flex-col shadow-2xl"
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#E5E5E5] flex items-center justify-between bg-white">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#D2E798] text-black flex items-center justify-center flex-shrink-0">
            <IconKeyboard className="w-5 h-5" />
          </div>
          <div>
            <h1 id="hotkey-help-title" className="text-[20px] font-[540] tracking-[-0.14px] text-black">
              Relay Hotkey Quick Reference
            </h1>
            <p className="text-[13px] font-[330] text-black">
              Press any single key on your keyboard to trigger remote actions
            </p>
          </div>
        </div>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center transition-colors"
          aria-label="Close hotkey reference"
        >
          <IconX className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-6 overflow-y-auto space-y-6">
        {hotkeysList.map((group) => (
          <div key={group.category} className="space-y-3">
            <span className={`type-caption inline-block px-3 py-1 rounded-[50px] text-black ${group.bg}`}>
              {group.category}
            </span>
            <div className="divide-y divide-[#F0F0F0] border border-[#E5E5E5] rounded-[8px] overflow-hidden">
              {group.items.map((item) => (
                <div
                  key={item.key}
                  className="px-4 py-3 bg-white flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-[15px] font-[540] text-black">{item.label}</div>
                    <div className="text-[13px] font-[330] text-black">{item.desc}</div>
                  </div>
                  <kbd className="min-w-[36px] h-9 px-2.5 rounded-[6px] bg-[#F5F5F5] border border-[#E5E5E5] font-mono text-[13px] font-bold text-black flex items-center justify-center flex-shrink-0">
                    {item.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-[#E5E5E5] bg-[#F5F5F5] flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-[50px] bg-black text-white px-6 py-2.5 text-[15px] font-[480] min-h-[44px]"
        >
          Done
        </button>
      </div>
    </dialog>
  );
}
