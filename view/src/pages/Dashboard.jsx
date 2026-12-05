import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import HotkeyCard from '../components/HotkeyCard';
import ActionConfirmModal from '../components/ActionConfirmModal';
import TerminalDrawer from '../components/TerminalDrawer';
import ScreenshotModal from '../components/ScreenshotModal';
import HotkeyHelpModal from '../components/HotkeyHelpModal';
import MediaAndSystemPanel from '../components/MediaAndSystemPanel';
import ActivityLog from '../components/ActivityLog';
import Toast from '../components/Toast';
import {
  IconLock,
  IconRotateCcw,
  IconPower,
  IconMoon,
  IconLogOut,
  IconShieldAlert,
  IconCpu,
  IconMonitor,
  IconKeyboard
} from '../components/Icons';
import { mockDevices, sendRemoteAction } from '../services/api';

export default function Dashboard() {
  const [devices] = useState(mockDevices);
  const [selectedDevice, setSelectedDevice] = useState(mockDevices[0]);
  const [activeModal, setActiveModal] = useState(null); // { id: 'restart'|'shutdown', title: string }
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isScreenshotOpen, setIsScreenshotOpen] = useState(false);
  const [isHotkeyHelpOpen, setIsHotkeyHelpOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [loadingAction, setLoadingAction] = useState(null);
  const [logs, setLogs] = useState([
    {
      id: 1,
      action: 'HEARTBEAT',
      target: mockDevices[0].name,
      message: 'Agent socket channel established (TLS 1.3)',
      time: new Date(Date.now() - 1000 * 60 * 3).toLocaleTimeString(),
      latency: 11
    },
    {
      id: 2,
      action: 'SYSTEM_SYNC',
      target: mockDevices[0].name,
      message: 'Hardware metrics & thermal sensors synced',
      time: new Date(Date.now() - 1000 * 60 * 1).toLocaleTimeString(),
      latency: 14
    }
  ]);

  // Audio & Display states for current device
  const [volume, setVolume] = useState(selectedDevice?.audio?.volume ?? 65);
  const [isMuted, setIsMuted] = useState(selectedDevice?.audio?.muted ?? false);
  const [brightness, setBrightness] = useState(selectedDevice?.screen?.brightness ?? 80);
  const [isScreenBlank, setIsScreenBlank] = useState(selectedDevice?.screen?.blank ?? false);
  const [isDnd, setIsDnd] = useState(false);

  // Synchronize when selected device changes
  useEffect(() => {
    if (selectedDevice) {
      setVolume(selectedDevice.audio?.volume ?? 65);
      setIsMuted(selectedDevice.audio?.muted ?? false);
      setBrightness(selectedDevice.screen?.brightness ?? 80);
      setIsScreenBlank(selectedDevice.screen?.blank ?? false);
    }
  }, [selectedDevice]);

  // Execute remote action
  const handleAction = useCallback(
    async (actionId, options = {}) => {
      setLoadingAction(actionId);
      const res = await sendRemoteAction(actionId, selectedDevice.id, options);
      setLoadingAction(null);

      const actionNames = {
        lock: 'Device Locked',
        restart: 'System Reboot Triggered',
        shutdown: 'Shutdown Sequence Initiated',
        sleep: 'System Put to Sleep',
        logout: 'User Session Terminated',
        killswitch: 'Emergency Killswitch Engaged',
        mute: isMuted ? 'Audio Unmuted' : 'Audio Muted',
        screen_blank: isScreenBlank ? 'Display Restored' : 'Display Blanked',
        wol: 'Magic Packet Dispatched',
        clipboard: 'Clipboard Synchronized',
        dnd: !isDnd ? 'Do Not Disturb Enabled' : 'Do Not Disturb Disabled'
      };

      const title = actionNames[actionId] || `Action: ${actionId.toUpperCase()}`;

      setToast({
        id: Date.now(),
        type: 'success',
        title,
        message: `${res.message} (Ack: ${res.latency}ms)`
      });

      setLogs((prev) => [
        {
          id: Date.now(),
          action: actionId.toUpperCase(),
          target: selectedDevice.name,
          message: res.message,
          time: new Date().toLocaleTimeString(),
          latency: res.latency
        },
        ...prev
      ]);

      setActiveModal(null);
    },
    [selectedDevice, isMuted, isScreenBlank, isDnd]
  );

  // Destructive triggers with safety modal
  const triggerRestart = useCallback(() => {
    setActiveModal({ id: 'restart', title: 'System Restart' });
  }, []);

  const triggerShutdown = useCallback(() => {
    setActiveModal({ id: 'shutdown', title: 'System Shutdown' });
  }, []);

  // Audio toggles
  const handleToggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    handleAction('mute', { muted: nextMuted });
  }, [isMuted, handleAction]);

  const handleVolumeChange = useCallback(
    (newVal) => {
      setVolume(newVal);
      if (isMuted && newVal > 0) setIsMuted(false);
      handleAction('volume', { volume: newVal });
    },
    [isMuted, handleAction]
  );

  // Display toggles
  const handleToggleScreenBlank = useCallback(() => {
    const nextBlank = !isScreenBlank;
    setIsScreenBlank(nextBlank);
    handleAction('screen_blank', { blank: nextBlank });
  }, [isScreenBlank, handleAction]);

  const handleBrightnessChange = useCallback(
    (newVal) => {
      setBrightness(newVal);
      handleAction('brightness', { brightness: newVal });
    },
    [handleAction]
  );

  const handleToggleDnd = useCallback(() => {
    const nextDnd = !isDnd;
    setIsDnd(nextDnd);
    handleAction('dnd', { dnd: nextDnd });
  }, [isDnd, handleAction]);

  const handleWakeOnLan = useCallback(() => {
    handleAction('wol', { mac: '3C:22:FB:91:A4:E2' });
  }, [handleAction]);

  const handleSyncClipboard = useCallback(() => {
    handleAction('clipboard', { mode: 'push' });
  }, [handleAction]);

  // Global Keyboard Hotkey Handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      const key = e.key;

      if (key === 'l' || key === 'L') {
        e.preventDefault();
        handleAction('lock');
      } else if (key === 'r' || key === 'R') {
        e.preventDefault();
        triggerRestart();
      } else if (key === 's' || key === 'S') {
        e.preventDefault();
        triggerShutdown();
      } else if (key === 'z' || key === 'Z') {
        e.preventDefault();
        handleAction('sleep');
      } else if (key === 'o' || key === 'O') {
        e.preventDefault();
        handleAction('logout');
      } else if (key === 'm' || key === 'M') {
        e.preventDefault();
        handleToggleMute();
      } else if (key === 'd' || key === 'D') {
        e.preventDefault();
        handleToggleScreenBlank();
      } else if (key === 't' || key === 'T') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      } else if (key === 'p' || key === 'P') {
        e.preventDefault();
        setIsScreenshotOpen(true);
      } else if (key === '?') {
        e.preventDefault();
        setIsHotkeyHelpOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleAction,
    triggerRestart,
    triggerShutdown,
    handleToggleMute,
    handleToggleScreenBlank
  ]);

  const isAnyModalOpen =
    Boolean(activeModal) || isTerminalOpen || isScreenshotOpen || isHotkeyHelpOpen;

  return (
    <div className="min-h-screen bg-white text-black flex flex-col selection:bg-[#D2E798] selection:text-black">
      {/* Top Header & Telemetry Bar */}
      <Header
        devices={devices}
        selectedDevice={selectedDevice}
        onSelectDevice={setSelectedDevice}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenScreenshot={() => setIsScreenshotOpen(true)}
        onOpenHotkeyHelp={() => setIsHotkeyHelpOpen(true)}
      />

      {/* Main Control Center Body */}
      <main className="flex-1 w-full py-12 space-y-16">
        {/* Session Header on White Canvas */}
        <section className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
            <div className="space-y-3">
              <p className="type-eyebrow text-black">ACTIVE CONTROL SESSION</p>
              <h1 className="type-display-lg text-black">{selectedDevice.name}</h1>
              <p className="type-body-sm text-black max-w-2xl">
                Direct remote interface connected to Relay Agent daemon. Press any mapped hotkey or click an action tile below to control this machine in real time.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsHotkeyHelpOpen(true)}
                className="inline-flex items-center gap-2 rounded-[50px] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] text-black px-5 py-2.5 text-[15px] font-[480] min-h-[44px] transition-colors"
              >
                <IconKeyboard className="w-4 h-4" />
                <span>Hotkey reference</span>
                <kbd className="px-2 py-0.5 rounded-[50px] bg-[#F5F5F5] border border-[#E5E5E5] font-mono text-[11px]">
                  ?
                </kbd>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 1: LIME COLOR-BLOCK — PRIMARY HOTKEY ACTION DECK */}
        <section className="max-w-[1280px] mx-auto md:px-6 lg:px-12">
          <div className="bg-[#D2E798] text-black md:rounded-[24px] p-6 sm:p-10 md:p-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-2">
                <p className="type-eyebrow text-black">PRIMARY HOTKEY QUICK ACTIONS</p>
                <h2 className="type-headline text-black">
                  Core power, session security, and state controls.
                </h2>
              </div>
              <span className="type-caption px-3 py-1.5 rounded-[50px] bg-white text-black self-start sm:self-auto">
                Single-key triggers enabled
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <HotkeyCard
                title="Lock Device"
                subtitle="Secure lock screen immediately. Password required to resume."
                hotkey="L"
                icon={IconLock}
                color="emerald"
                isLoading={loadingAction === 'lock'}
                onClick={() => handleAction('lock')}
              />

              <HotkeyCard
                title="Restart Device"
                subtitle="Gracefully restart the operating system with 5s cancel buffer."
                hotkey="R"
                icon={IconRotateCcw}
                color="cyan"
                isLoading={loadingAction === 'restart'}
                onClick={triggerRestart}
              />

              <HotkeyCard
                title="Shut Down Device"
                subtitle="Safely power off machine completely. Power switch or WoL needed."
                hotkey="S"
                icon={IconPower}
                color="rose"
                danger={true}
                isLoading={loadingAction === 'shutdown'}
                onClick={triggerShutdown}
              />

              <HotkeyCard
                title="Sleep / Suspend"
                subtitle="Low-power standby state preserving memory and background processes."
                hotkey="Z"
                icon={IconMoon}
                color="purple"
                isLoading={loadingAction === 'sleep'}
                onClick={() => handleAction('sleep')}
              />

              <HotkeyCard
                title="Log Out Session"
                subtitle="Terminate active user session and return to OS login window."
                hotkey="O"
                icon={IconLogOut}
                color="amber"
                isLoading={loadingAction === 'logout'}
                onClick={() => handleAction('logout')}
              />

              <HotkeyCard
                title="Emergency Killswitch"
                subtitle="Instantly sever all remote tunnels, lock session and blank display."
                hotkey="K"
                icon={IconShieldAlert}
                color="indigo"
                danger={true}
                isLoading={loadingAction === 'killswitch'}
                onClick={() => handleAction('killswitch')}
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: WHITE CANVAS — AUDIO, DISPLAY & SYSTEM UTILITIES */}
        <section className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="space-y-2 mb-8">
            <p className="type-eyebrow text-black">REMOTE SYSTEM & OUTPUT CONTROLS</p>
            <h2 className="type-headline text-black">
              Manage audio levels, display power, privacy shield, and remote sync.
            </h2>
          </div>

          <MediaAndSystemPanel
            volume={volume}
            isMuted={isMuted}
            brightness={brightness}
            isScreenBlank={isScreenBlank}
            isDnd={isDnd}
            onVolumeChange={handleVolumeChange}
            onToggleMute={handleToggleMute}
            onBrightnessChange={handleBrightnessChange}
            onToggleScreenBlank={handleToggleScreenBlank}
            onToggleDnd={handleToggleDnd}
            onSendWakeOnLan={handleWakeOnLan}
            onSyncClipboard={handleSyncClipboard}
          />
        </section>

        {/* SECTION 3: NAVY COLOR-BLOCK — SYSTEM SPECS & AUDIT STREAM */}
        <section className="max-w-[1280px] mx-auto md:px-6 lg:px-12">
          <div className="bg-[#13163B] text-white md:rounded-[24px] p-6 sm:p-10 md:p-12">
            <div className="space-y-2 mb-8">
              <p className="type-eyebrow text-white">TELEMETRY & AUDIT STREAM</p>
              <h2 className="type-headline text-white">
                Hardware specifications and live command log.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Hardware Telemetry Card */}
              <div className="lg:col-span-1 rounded-[16px] bg-white text-black border border-[#E5E5E5] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-[18px] font-[540] text-black flex items-center gap-2">
                      <IconCpu className="w-5 h-5 text-black" />
                      Hardware Specs
                    </h3>
                    <span className="type-caption px-2.5 py-1 rounded-[50px] bg-[#F5F5F5] text-black border border-[#E5E5E5]">
                      {selectedDevice.type.toUpperCase()}
                    </span>
                  </div>

                  <div className="divide-y divide-[#F0F0F0] text-[13px]">
                    <div className="flex justify-between py-2.5">
                      <span className="font-[330] text-black">Host OS</span>
                      <span className="font-[540] text-black">{selectedDevice.os}</span>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <span className="font-[330] text-black">Processor</span>
                      <span className="font-[540] text-black text-right">{selectedDevice.arch}</span>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <span className="font-[330] text-black">IP Address</span>
                      <span className="font-mono font-bold text-black">{selectedDevice.ip}</span>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <span className="font-[330] text-black">System Uptime</span>
                      <span className="font-mono text-black">{selectedDevice.uptime}</span>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <span className="font-[330] text-black">Storage Used</span>
                      <span className="font-mono font-bold text-black">
                        {selectedDevice.disk.used} / {selectedDevice.disk.total} {selectedDevice.disk.unit}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0F0F0]">
                  <button
                    type="button"
                    onClick={() => setIsTerminalOpen(true)}
                    className="w-full py-2.5 px-5 rounded-[50px] bg-black text-white text-[14px] font-[480] min-h-[44px] flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                  >
                    <IconMonitor className="w-4 h-4" />
                    Launch terminal console
                  </button>
                </div>
              </div>

              {/* Activity Audit Stream Card */}
              <div className="lg:col-span-2">
                <ActivityLog logs={logs} onClear={() => setLogs([])} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#E5E5E5] bg-white py-6 mt-auto">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 type-caption text-black">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>Relay Secure Remote Node Orchestrator</span>
            <span>•</span>
            <span>Encrypted via TLS 1.3</span>
          </div>
          <div className="flex items-center gap-4 text-[14px] font-[480] text-black">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <button
              type="button"
              onClick={() => setIsHotkeyHelpOpen(true)}
              className="hover:underline"
            >
              Hotkeys (?)
            </button>
            <button
              type="button"
              onClick={() => setIsTerminalOpen(true)}
              className="hover:underline"
            >
              Shell (T)
            </button>
            <button
              type="button"
              onClick={() => setIsScreenshotOpen(true)}
              className="hover:underline"
            >
              Screen (P)
            </button>
          </div>
        </div>
      </footer>

      {/* OVERLAY MODALS (Native <dialog> via Modern Web Guidance) */}
      <ActionConfirmModal
        isOpen={!!activeModal}
        action={activeModal}
        device={selectedDevice}
        onConfirm={() => activeModal && handleAction(activeModal.id)}
        onCancel={() => setActiveModal(null)}
      />

      <TerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        device={selectedDevice}
      />

      <ScreenshotModal
        isOpen={isScreenshotOpen}
        onClose={() => setIsScreenshotOpen(false)}
        device={selectedDevice}
        onRefresh={() => handleAction('screenshot')}
      />

      <HotkeyHelpModal
        isOpen={isHotkeyHelpOpen}
        onClose={() => setIsHotkeyHelpOpen(false)}
      />

      {/* Top-layer Popover Toast Feedback */}
      <Toast
        toast={toast}
        onDismiss={() => setToast(null)}
        isModalOpen={isAnyModalOpen}
      />
    </div>
  );
}
