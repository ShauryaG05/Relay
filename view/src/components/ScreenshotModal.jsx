import { useEffect, useRef, useState } from 'react';
import { IconCamera, IconX, IconRefreshCw } from './Icons';

export default function ScreenshotModal({ isOpen, onClose, device, onRefresh }) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [timestamp, setTimestamp] = useState(new Date().toLocaleTimeString());
  const [copied, setCopied] = useState(false);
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

  const handleRefresh = async () => {
    setIsRefreshing(true);
    if (onRefresh) await onRefresh();
    setTimeout(() => {
      setTimestamp(new Date().toLocaleTimeString());
      setIsRefreshing(false);
    }, 500);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="screenshot-modal-title"
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl bg-white border border-[#E5E5E5] rounded-[24px] shadow-2xl overflow-hidden text-black p-0"
    >
      <div className="flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#E2D9F3] text-black flex items-center justify-center flex-shrink-0">
              <IconCamera className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 id="screenshot-modal-title" className="text-[18px] font-[540] text-black">
                  Remote Screen Capture
                </h1>
                <span className="type-caption px-2 py-0.5 rounded-[50px] bg-[#D2E798] text-black">
                  LIVE
                </span>
              </div>
              <p className="text-[12px] font-mono text-black mt-0.5">
                {device?.name} ({device?.ip}) • {timestamp}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-4 py-1.5 rounded-[50px] border border-[#E5E5E5] bg-white hover:bg-[#F5F5F5] text-[13px] font-[480] text-black flex items-center gap-2 min-h-[38px] transition-colors"
            >
              <IconRefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center transition-colors"
              aria-label="Close screen capture"
            >
              <IconX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport Display Area */}
        <div className="relative flex-1 p-6 bg-[#F5F5F5] flex items-center justify-center overflow-auto min-h-[360px]">
          <div className="w-full max-w-3xl aspect-video rounded-[12px] border border-[#E5E5E5] bg-[#13163B] p-4 relative flex flex-col justify-between overflow-hidden text-white">
            {/* Top OS menu bar simulation */}
            <div className="flex items-center justify-between text-[11px] border-b border-white/15 pb-2">
              <div className="flex items-center gap-3 font-medium">
                <span className="font-bold"></span>
                <span>Code</span>
                <span>File</span>
                <span>Edit</span>
                <span>Terminal</span>
                <span>Help</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px] text-white/80">
                <span>Wi-Fi: Connected</span>
                <span>94%</span>
                <span>{timestamp}</span>
              </div>
            </div>

            {/* Desktop windows mockup */}
            <div className="flex-1 grid grid-cols-12 gap-3 py-3 items-center">
              <div className="col-span-8 h-full bg-black/70 rounded-[8px] border border-white/15 p-3 flex flex-col font-mono text-[11px]">
                <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-white/15 text-white/75 text-[10px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF9E8A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D2E798]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C7F2E3]" />
                  <span className="ml-2 text-white">server.js — Relay Project</span>
                </div>
                <div className="space-y-1 text-white/90">
                  <div>
                    <span className="text-[#E2D9F3]">const</span> app ={' '}
                    <span className="text-[#D2E798]">require</span>(
                    <span className="text-[#C7F2E3]">&apos;./app&apos;</span>);
                  </div>
                  <div>
                    app.<span className="text-[#D2E798]">listen</span>(port, () =&gt; &#123;
                  </div>
                  <div className="pl-4">
                    console.log(<span className="text-[#C7F2E3]">`Agent connected to Relay Cloud`</span>);
                  </div>
                  <div>&#125;);</div>
                </div>
              </div>

              <div className="col-span-4 h-full bg-white/10 rounded-[8px] border border-white/15 p-3 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-white">System Activity</div>
                  <div className="mt-2 space-y-1.5 text-[10px] font-mono text-white/85">
                    <div className="flex justify-between">
                      <span>CPU Core #0</span>
                      <span>22%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Memory</span>
                      <span>18.2 GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Active SSH</span>
                      <span>1 Client</span>
                    </div>
                  </div>
                </div>
                <div className="p-2 rounded-[6px] bg-[#D2E798] text-black text-[10px] font-mono font-bold">
                  Status nominal
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-white/70 font-mono pt-1">
              <span>RELAY-REMOTE-CAPTURE</span>
              <span>2560x1440</span>
            </div>
          </div>
        </div>

        {/* Footer controls */}
        <div className="px-6 py-4 bg-white border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3 text-[13px] text-black">
          <div className="flex items-center gap-2 font-mono text-[12px]">
            <span>Resolution: 2560 × 1440</span>
            <span>•</span>
            <span>sRGB Display P3</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="px-4 py-2 rounded-[50px] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] text-black text-[14px] font-[480] min-h-[40px] transition-colors"
            >
              {copied ? 'Copied!' : 'Copy frame'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-[50px] bg-black text-white text-[14px] font-[480] min-h-[40px]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
