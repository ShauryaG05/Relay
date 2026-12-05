import {
  IconVolume2,
  IconVolumeX,
  IconSun,
  IconZap,
  IconClipboard,
  IconBell,
  IconSliders
} from './Icons';

export default function MediaAndSystemPanel({
  volume,
  isMuted,
  brightness,
  isScreenBlank,
  isDnd,
  onVolumeChange,
  onToggleMute,
  onBrightnessChange,
  onToggleScreenBlank,
  onToggleDnd,
  onSendWakeOnLan,
  onSyncClipboard
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* 1. Audio & Media Deck */}
      <div className="p-6 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5] flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#C7F2E3] text-black flex items-center justify-center flex-shrink-0">
              {isMuted ? <IconVolumeX className="w-4 h-4" /> : <IconVolume2 className="w-4 h-4" />}
            </div>
            <div>
              <h4 className="text-[18px] font-[540] text-black">Audio & Output</h4>
              <p className="text-[13px] font-[330] text-black">Remote master sound engine</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            className={`px-3.5 py-1.5 rounded-[50px] text-[12px] font-mono font-medium border transition-colors flex items-center gap-1.5 min-h-[36px] ${
              isMuted
                ? 'bg-black text-white border-black'
                : 'bg-white hover:bg-[#E5E5E5] text-black border-[#E5E5E5]'
            }`}
          >
            <span>{isMuted ? 'UNMUTE' : 'MUTE'}</span>
            <kbd className="text-[10px] opacity-75">M</kbd>
          </button>
        </div>

        <div className="space-y-2 bg-white p-4 rounded-[8px] border border-[#E5E5E5]">
          <div className="flex justify-between text-[13px] font-mono text-black">
            <span>Volume Level</span>
            <span className="font-bold">{isMuted ? 'Muted' : `${volume}%`}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Master Volume Level"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="w-full h-1.5 bg-[#E5E5E5] rounded-lg appearance-none cursor-pointer accent-black"
          />
        </div>

        <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-black font-mono">
          <span>Out: CoreAudio HD Built-in</span>
          <span className="font-bold">48kHz / 24-bit</span>
        </div>
      </div>

      {/* 2. Display & Visual Controls */}
      <div className="p-6 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5] flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAD2E1] text-black flex items-center justify-center flex-shrink-0">
              <IconSun className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-[18px] font-[540] text-black">Display & Brightness</h4>
              <p className="text-[13px] font-[330] text-black">Remote monitor power state</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleScreenBlank}
            className={`px-3.5 py-1.5 rounded-[50px] text-[12px] font-mono font-medium border transition-colors flex items-center gap-1.5 min-h-[36px] ${
              isScreenBlank
                ? 'bg-black text-white border-black'
                : 'bg-white hover:bg-[#E5E5E5] text-black border-[#E5E5E5]'
            }`}
          >
            <span>{isScreenBlank ? 'WAKE' : 'BLANK'}</span>
            <kbd className="text-[10px] opacity-75">D</kbd>
          </button>
        </div>

        <div className="space-y-2 bg-white p-4 rounded-[8px] border border-[#E5E5E5]">
          <div className="flex justify-between text-[13px] font-mono text-black">
            <span>Backlight Level</span>
            <span className="font-bold">
              {isScreenBlank ? 'Blanked (0%)' : `${brightness}%`}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Display Backlight Level"
            disabled={isScreenBlank}
            value={isScreenBlank ? 0 : brightness}
            onChange={(e) => onBrightnessChange(Number(e.target.value))}
            className="w-full h-1.5 bg-[#E5E5E5] rounded-lg appearance-none cursor-pointer accent-black disabled:opacity-40"
          />
        </div>

        <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-black font-mono">
          <span>Status: {isScreenBlank ? 'Display Sleeping' : 'Active 120Hz'}</span>
          <span className="font-bold">HDR Enabled</span>
        </div>
      </div>

      {/* 3. Remote Utilities & Network Wake */}
      <div className="p-6 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5] flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E2D9F3] text-black flex items-center justify-center flex-shrink-0">
            <IconSliders className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-[18px] font-[540] text-black">Remote Utilities</h4>
            <p className="text-[13px] font-[330] text-black">Network & system switches</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onSendWakeOnLan}
            className="p-3 rounded-[8px] bg-white hover:bg-[#E5E5E5] border border-[#E5E5E5] text-left transition-colors"
          >
            <div className="flex items-center justify-between">
              <IconZap className="w-4 h-4 text-black" />
              <span className="type-caption text-black">WOL</span>
            </div>
            <div className="mt-2 text-[14px] font-[540] text-black">Wake on LAN</div>
            <div className="text-[12px] font-[330] text-black">Broadcast packet</div>
          </button>

          <button
            type="button"
            onClick={onSyncClipboard}
            className="p-3 rounded-[8px] bg-white hover:bg-[#E5E5E5] border border-[#E5E5E5] text-left transition-colors"
          >
            <div className="flex items-center justify-between">
              <IconClipboard className="w-4 h-4 text-black" />
              <span className="type-caption text-black">SYNC</span>
            </div>
            <div className="mt-2 text-[14px] font-[540] text-black">Clipboard Sync</div>
            <div className="text-[12px] font-[330] text-black">Push to host</div>
          </button>

          <button
            type="button"
            onClick={onToggleDnd}
            className={`p-3 rounded-[8px] border text-left transition-colors col-span-2 flex items-center justify-between ${
              isDnd
                ? 'bg-black text-white border-black'
                : 'bg-white hover:bg-[#E5E5E5] border-[#E5E5E5] text-black'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <IconBell className="w-4 h-4" />
              <div>
                <div className="text-[14px] font-[540]">Do Not Disturb (DND)</div>
                <div className="text-[12px] font-[330] opacity-80">
                  Suppress remote banner notifications
                </div>
              </div>
            </div>
            <span
              className={`type-caption px-2.5 py-1 rounded-[50px] ${
                isDnd ? 'bg-white text-black' : 'bg-[#F5F5F5] text-black border border-[#E5E5E5]'
              }`}
            >
              {isDnd ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-black font-mono">
          <span>Tunnel: WireGuard / TLS 1.3</span>
          <span className="font-bold">Encrypted</span>
        </div>
      </div>
    </div>
  );
}
