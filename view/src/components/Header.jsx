import { Link } from 'react-router-dom';
import {
  IconCpu,
  IconTerminal,
  IconCamera,
  IconHelpCircle,
  IconZap,
  IconActivity
} from './Icons';

export default function Header({
  devices,
  selectedDevice,
  onSelectDevice,
  onOpenTerminal,
  onOpenScreenshot,
  onOpenHotkeyHelp
}) {
  return (
    <header className="border-b border-[#E5E5E5] bg-white text-black sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Left: Brand & Target Device Selector */}
          <div className="flex items-center gap-4 flex-wrap">
            <Link
              to="/"
              className="flex items-center gap-2.5 group hover:opacity-80 transition-opacity"
              title="Go to Relay Home"
            >
              <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                <IconZap className="w-4 h-4" />
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[20px] font-medium tracking-[-0.03em] text-black">
                  Relay
                </span>
                <span className="type-caption px-2 py-0.5 rounded-[50px] bg-[#F5F5F5] text-black border border-[#E5E5E5]">
                  Console
                </span>
              </div>
            </Link>

            <div className="h-5 w-px bg-[#E5E5E5] hidden sm:block" />

            {/* Device Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="target-device-select" className="type-caption text-black hidden sm:inline">
                TARGET
              </label>
              <div className="relative">
                <select
                  id="target-device-select"
                  value={selectedDevice?.id}
                  onChange={(e) => {
                    const dev = devices.find((d) => d.id === e.target.value);
                    if (dev) onSelectDevice(dev);
                  }}
                  className="bg-white border border-[#E5E5E5] hover:border-black rounded-[8px] px-3 py-1.5 text-[14px] font-[480] text-black focus:outline-2 focus:outline-black pr-8 appearance-none cursor-pointer min-h-[38px]"
                >
                  {devices.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.os.split(' ')[0]})
                    </option>
                  ))}
                </select>
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-black text-[10px]">
                  ▼
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-[50px] bg-[#D2E798] text-black text-[12px] font-mono">
                <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
                <span className="font-medium uppercase tracking-wider">Online</span>
                <span className="text-[11px]">({selectedDevice?.ping || 12}ms)</span>
              </div>
            </div>
          </div>

          {/* Right: Telemetry chips & Quick Action Bar */}
          <div className="flex items-center gap-3 flex-wrap justify-between lg:justify-end">
            {/* Live Metrics Chips */}
            <div className="flex items-center gap-1.5 bg-[#F5F5F5] p-1 rounded-[8px] border border-[#E5E5E5] text-[12px] font-mono text-black">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-[6px] bg-white">
                <IconCpu className="w-3.5 h-3.5 text-black" />
                <span>CPU</span>
                <span className="font-bold">{selectedDevice?.cpu?.load || 24}%</span>
              </div>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded-[6px] bg-white">
                <IconActivity className="w-3.5 h-3.5 text-black" />
                <span>RAM</span>
                <span className="font-bold">{selectedDevice?.memory?.used || 18.2}GB</span>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-[6px] bg-white">
                <span className="font-bold">{selectedDevice?.cpu?.temp || 42}°C</span>
              </div>
            </div>

            {/* Quick action pill buttons */}
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="px-4 py-1.5 rounded-[50px] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] text-black text-[14px] font-[480] flex items-center gap-1.5 transition-colors min-h-[40px]"
                title="Return to Home Page"
              >
                Home
              </Link>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="px-4 py-1.5 rounded-[50px] bg-black text-white text-[14px] font-[480] flex items-center gap-1.5 transition-transform active:scale-[0.98] min-h-[40px]"
                title="Remote Shell (T)"
              >
                <IconTerminal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Terminal</span>
                <kbd className="text-[10px] font-mono bg-white/15 px-1.5 py-0.5 rounded-[4px]">
                  T
                </kbd>
              </button>

              <button
                type="button"
                onClick={onOpenScreenshot}
                className="px-4 py-1.5 rounded-[50px] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] text-black text-[14px] font-[480] flex items-center gap-1.5 transition-colors min-h-[40px]"
                title="Remote Screen Capture (P)"
              >
                <IconCamera className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Capture</span>
                <kbd className="text-[10px] font-mono bg-[#F5F5F5] px-1.5 py-0.5 rounded-[4px] border border-[#E5E5E5]">
                  P
                </kbd>
              </button>

              <button
                type="button"
                onClick={onOpenHotkeyHelp}
                className="w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center transition-colors"
                title="Hotkey Cheatsheet (?)"
                aria-label="Hotkey Cheatsheet"
              >
                <IconHelpCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
