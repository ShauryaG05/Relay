import { useState } from 'react';
import { Link } from 'react-router-dom';
import HomeNavbar from '../components/HomeNavbar';
import HomeFooter from '../components/HomeFooter';
import heroImg from '../assets/hero.png';
import {
  IconLock,
  IconMoon,
  IconTerminal,
  IconVolume2,
  IconVolumeX,
  IconSun,
  IconCheck,
  IconCopy,
  IconChevronDown,
  IconArrowRight,
  IconServer,
  IconLaptop
} from '../components/Icons';

export default function Home() {
  // Simulator State
  const [activeDevice, setActiveDevice] = useState('mac'); // 'mac' | 'pc'
  const [isLocked, setIsLocked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(65);
  const [screenBlank, setScreenBlank] = useState(false);
  const [simLogs, setSimLogs] = useState([
    {
      id: 1,
      action: 'HEARTBEAT',
      msg: 'Agent daemon handshake established via TLS 1.3',
      latency: 11,
      time: 'Just now'
    },
    {
      id: 2,
      action: 'METRICS_SYNC',
      msg: 'Hardware sensors synced (CPU 24%, 42°C, RAM 18.2GB)',
      latency: 9,
      time: '1m ago'
    }
  ]);
  const [simCommandOutput, setSimCommandOutput] = useState('');
  const [simTerminalCommand, setSimTerminalCommand] = useState('uptime');
  const [isTerminalRunning, setIsTerminalRunning] = useState(false);

  // Quick Install Snippet state
  const [installTab, setInstallTab] = useState('mac'); // 'mac' | 'linux' | 'win' | 'node'
  const [copiedHero, setCopiedHero] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const snippets = {
    mac: `# Install & start Relay Agent on macOS (Apple Silicon & Intel)\ncurl -fsSL https://get.relay.run/mac | bash\nrelay agent start --token="rl_live_839fbc21"`,
    linux: `# Install systemd daemon on Ubuntu / Debian / Arch\ncurl -fsSL https://get.relay.run/linux | sudo bash\nsudo systemctl enable --now relay-daemon`,
    win: `# Run in Windows PowerShell (Admin)\nirm https://get.relay.run/win | iex\nStart-RelayAgent -Token "rl_live_839fbc21" -Autostart`,
    node: `# Run directly from local Node.js environment\ngit clone https://github.com/shaurya/relay.git\ncd relay/agent && node agent.js`
  };

  const copyHeroCommand = () => {
    navigator.clipboard.writeText('curl -fsSL https://get.relay.run | bash');
    setCopiedHero(true);
    setTimeout(() => setCopiedHero(false), 2000);
  };

  const copyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const triggerSimAction = (actionType, customMsg) => {
    const lat = Math.floor(Math.random() * 8) + 8;
    const now = new Date().toLocaleTimeString();

    if (actionType === 'LOCK') {
      setIsLocked((prev) => !prev);
    } else if (actionType === 'MUTE') {
      setIsMuted((prev) => !prev);
    } else if (actionType === 'SCREEN_BLANK') {
      setScreenBlank((prev) => !prev);
    }

    const newLog = {
      id: Date.now(),
      action: actionType,
      msg: customMsg,
      latency: lat,
      time: now
    };

    setSimLogs((prev) => [newLog, ...prev.slice(0, 3)]);
  };

  const runSimCommand = () => {
    setIsTerminalRunning(true);
    setSimCommandOutput('Executing remote binary on host...');

    setTimeout(() => {
      setIsTerminalRunning(false);
      const cmd = simTerminalCommand.trim().toLowerCase();
      let res;
      if (cmd === 'uptime') {
        res = 'up 4 days, 18:32, 2 users, load average: 1.45, 1.22, 1.05';
      } else if (cmd.startsWith('ping')) {
        res =
          '64 bytes from 1.1.1.1: icmp_seq=0 ttl=57 time=11.4 ms\n64 bytes from 1.1.1.1: icmp_seq=1 ttl=57 time=11.9 ms\n2 packets transmitted, 0% loss';
      } else if (cmd === 'whoami') {
        res = 'root@relay-node-01 (elevated daemon session)';
      } else if (cmd.startsWith('pmset') || cmd.includes('sleep')) {
        res = 'Display sleep / low power state engaged successfully.';
      } else {
        res = `[Relay Agent on ${
          activeDevice === 'mac' ? 'MacBook-Pro-M3' : 'Studio-Workstation'
        }]\n$ ${cmd}\nCommand completed with exit code 0.`;
      }
      setSimCommandOutput(res);

      triggerSimAction(
        'EXEC_SHELL',
        `Command '${simTerminalCommand}' executed in remote daemon.`
      );
    }, 350);
  };

  const capabilities = [
    {
      tag: 'POWER & LOCKS',
      title: 'Instant Session Locks',
      desc: 'Lock screens, trigger S3 sleep, reboot, or engage an emergency killswitch across macOS, Windows, and Linux.',
      bg: 'bg-[#D2E798]',
      rotate: '-rotate-1',
      code: 'pmset displaysleepnow'
    },
    {
      tag: 'TELEMETRY',
      title: 'Live Hardware Vitals',
      desc: 'Monitor per-core CPU load, thermal sensor temperatures, RAM pressure, NVMe capacity, and battery health.',
      bg: 'bg-[#E2D9F3]',
      rotate: 'rotate-1',
      code: 'CPU 24% • 42°C • 18.2GB'
    },
    {
      tag: 'HEADLESS SHELL',
      title: 'Browser Terminal',
      desc: 'Run uptime, ping, ps, and DNS flush commands directly from the web drawer without wrestling with SSH keys.',
      bg: 'bg-[#C7F2E3]',
      rotate: '-rotate-1',
      code: '$ whoami -> relay-node-01'
    },
    {
      tag: 'MEDIA & DISPLAY',
      title: 'Audio & Backlight',
      desc: 'Adjust master volume from 0 to 100%, toggle instant mute, and blank monitors during overnight workloads.',
      bg: 'bg-[#FAD2E1]',
      rotate: 'rotate-1',
      code: 'osascript set volume 65'
    },
    {
      tag: 'VERIFICATION',
      title: 'Frame Capture',
      desc: 'Grab on-demand desktop snapshots to verify renders or builds without streaming continuous 60FPS video.',
      bg: 'bg-[#F5F3EE]',
      rotate: '-rotate-1',
      code: 'frame_capture_200_ok'
    },
    {
      tag: 'KEYBOARD-FIRST',
      title: 'Universal Hotkeys',
      desc: 'Press L to lock, S to sleep, T for terminal, and ? for cheatsheet. Built for zero-click speed.',
      bg: 'bg-[#FF9E8A]',
      rotate: 'rotate-1',
      code: '[L] [S] [R] [T] [?]'
    }
  ];

  const faqs = [
    {
      q: 'How does Relay communicate with host workstations without port forwarding?',
      a: 'The Relay agent daemon connects outbound to the secure Relay control plane over TLS 1.3. Because the connection originates from the host machine, no public IP, router port forwarding, or firewall openings are required.'
    },
    {
      q: 'How fast is command dispatch compared to TeamViewer or AnyDesk?',
      a: 'Traditional remote desktop tools stream a compressed video feed, consuming 5–15 Mbps and suffering from 350ms–900ms of input lag. Relay sends lightweight JSON payloads in under 15ms, so Lock, Sleep, and Reboot execute instantaneously.'
    },
    {
      q: 'Does Relay require root or administrator privileges?',
      a: 'Screen Lock, Mute, Volume, and Telemetry run in user space without root. System-wide actions like Reboot, Shutdown, or S3 Standby use native OS commands (osascript, pmset, shutdown, systemctl).'
    },
    {
      q: 'Can I control my workstation from my phone?',
      a: 'Yes. The Relay Control Hub is responsive across mobile and desktop browsers, giving you tactile pill controls for every connected node.'
    },
    {
      q: 'Is my remote data encrypted and private?',
      a: 'Every connection is authenticated with device tokens and encrypted end-to-end via TLS 1.3. Relay never records or uploads your screen activity to third-party storage.'
    }
  ];

  const comparisonRows = [
    {
      metric: 'Command dispatch latency',
      relay: '< 15 ms (Instantaneous)',
      legacy: '350 ms – 900 ms (Stream lag)'
    },
    {
      metric: 'Host CPU & memory footprint',
      relay: '0.0% idle CPU • ~12 MB RAM',
      legacy: '10% – 25% CPU • 250 MB+ RAM'
    },
    {
      metric: 'Bandwidth usage',
      relay: '0 KB idle • Event JSON only',
      legacy: '5 – 15 Mbps continuous video'
    },
    {
      metric: 'Mobile & tablet ergonomics',
      relay: 'Native 44px tactile controls',
      legacy: 'Pinch-zooming a 4K desktop'
    },
    {
      metric: 'Headless shell access',
      relay: 'Built-in browser terminal',
      legacy: 'Requires opening host terminal'
    },
    {
      metric: 'Global keyboard hotkeys',
      relay: 'L, S, R, T instant triggers',
      legacy: 'Conflicts with host OS shortcuts'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black selection:bg-[#D2E798] selection:text-black">
      {/* Top Nav + Inverse Marquee Strip */}
      <HomeNavbar />

      {/* 1. White Hero Section */}
      <section className="bg-white pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl space-y-6">
            <p className="type-eyebrow text-black">RELAY CONTROL SYSTEM • V2.4</p>

            <h1 className="type-display-xl text-black">
              Control any machine. From anywhere.
            </h1>

            <p className="type-body-lg text-black max-w-2xl">
              The headless, ultra-low latency command plane for developers and homelabbers.
              Lock screens, cycle power, inspect thermals, and run shell diagnostics in milliseconds.
            </p>

            {/* Primary + Secondary Pill Pair */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-[50px] bg-black text-white px-6 py-3 type-button min-h-[44px] transition-transform active:scale-[0.98]"
              >
                Launch console
              </Link>

              <a
                href="#simulator"
                className="inline-flex items-center justify-center rounded-[50px] bg-white text-black border border-[#E5E5E5] hover:bg-[#F5F5F5] px-[18px] pt-[8px] pb-[10px] type-button min-h-[44px] transition-colors"
              >
                Try live simulator
              </a>
            </div>
          </div>

          {/* Hero Feature Illustration Tile + One-Line CLI Input */}
          <div className="mt-14 bg-[#F5F5F5] rounded-[8px] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="type-caption text-black">QUICK DEPLOY DAEMON</p>
              <p className="type-headline text-black">
                Zero port forwarding. One lightweight background agent across macOS, Windows, and Linux.
              </p>

              {/* Text-input style command bar */}
              <div className="flex items-center justify-between gap-3 bg-white border border-[#E5E5E5] rounded-[8px] px-[14px] py-[12px] min-h-[48px]">
                <code className="font-mono text-[14px] sm:text-[16px] text-black truncate">
                  $ curl -fsSL https://get.relay.run | bash
                </code>
                <button
                  onClick={copyHeroCommand}
                  className="w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center flex-shrink-0 transition-colors"
                  title="Copy install command"
                  aria-label="Copy install command"
                >
                  {copiedHero ? (
                    <IconCheck className="w-4 h-4 text-[#16A34A]" />
                  ) : (
                    <IconCopy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <div>
                  <div className="type-card-title text-black">&lt; 12ms</div>
                  <div className="type-caption text-black mt-1">Dispatch Latency</div>
                </div>
                <div className="w-px h-8 bg-[#E5E5E5]" />
                <div>
                  <div className="type-card-title text-black">0.0%</div>
                  <div className="type-caption text-black mt-1">Idle CPU</div>
                </div>
                <div className="w-px h-8 bg-[#E5E5E5]" />
                <div>
                  <div className="type-card-title text-black">TLS 1.3</div>
                  <div className="type-caption text-black mt-1">Encrypted Pipe</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white border border-[#E5E5E5] rounded-[8px] p-4 w-full max-w-sm flex items-center gap-4">
                <img
                  src={heroImg}
                  alt="Relay Agent Daemon"
                  className="w-20 h-20 object-contain rounded-[6px] bg-[#F5F5F5] p-2 flex-shrink-0"
                />
                <div className="space-y-1">
                  <p className="type-caption text-black">NODE AGENT V2.4</p>
                  <p className="type-body-sm font-[540] text-black">Relay Control Daemon</p>
                  <p className="text-[14px] font-[330] text-black">
                    Native bindings for Darwin, Win32, and systemd.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Lilac Promo Banner — Single magenta CTA */}
          <div className="mt-6 bg-[#E2D9F3] rounded-[8px] px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="type-caption text-black">RELEASE NOTES</span>
              <p className="type-body-sm text-black">
                Relay v2.4 adds remote frame verification, unified hotkeys, and multi-node switching.
              </p>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-[50px] bg-[#E11D8F] text-white px-[18px] py-[10px] text-[16px] font-[480] tracking-[-0.10px] min-h-[44px] flex-shrink-0 transition-transform active:scale-[0.98]"
            >
              Open Control Hub
            </Link>
          </div>
        </div>
      </section>

      {/* 3. White Template / Capabilities Grid */}
      <section id="capabilities" className="bg-white py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14 space-y-4">
            <p className="type-eyebrow text-black">CORE CAPABILITIES</p>
            <h2 className="type-display-lg text-black">
              Explore what Relay automates.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="bg-[#F5F5F5] rounded-[8px] p-4 flex flex-col justify-between gap-5"
              >
                {/* Sticky-note style pastel thumbnail */}
                <div
                  className={`${cap.bg} ${cap.rotate} rounded-[6px] p-5 min-h-[120px] flex flex-col justify-between transition-transform hover:rotate-0`}
                >
                  <span className="type-caption text-black">{cap.tag}</span>
                  <code className="font-mono text-[13px] text-black bg-white/70 px-2.5 py-1.5 rounded-[6px] self-start">
                    {cap.code}
                  </code>
                </div>

                <div className="px-1 pb-2 space-y-1.5">
                  <h3 className="type-card-title text-black">{cap.title}</h3>
                  <p className="type-body-sm text-black">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Lime Color-Block Section — Interactive Simulator */}
      <section id="simulator" className="py-12">
        <div className="max-w-[1280px] mx-auto md:px-6 lg:px-12">
          <div className="bg-[#D2E798] text-black md:rounded-[24px] p-6 sm:p-10 md:p-12">
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
              <p className="type-eyebrow text-black">INTERACTIVE SIMULATOR</p>
              <h2 className="type-display-lg text-black">
                Test instant dispatch in your browser.
              </h2>
              <p className="type-subhead text-black">
                Switch targets, toggle power states, and run shell commands with live latency feedback.
              </p>
            </div>

            {/* Embedded Flat Product UI Mock */}
            <div className="max-w-4xl mx-auto bg-white rounded-[8px] border border-[#E5E5E5] overflow-hidden">
              {/* Simulator Top Bar */}
              <div className="border-b border-[#E5E5E5] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="type-caption text-black">TARGET NODE</span>
                </div>

                {/* Pricing-tab style pill toggles */}
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => {
                      setActiveDevice('mac');
                      triggerSimAction('SWITCH_DEVICE', "Switched target to Shaurya's MacBook Pro");
                    }}
                    className={`inline-flex items-center gap-2 rounded-[50px] px-4 py-2 text-[14px] font-[480] min-h-[40px] transition-colors ${
                      activeDevice === 'mac'
                        ? 'bg-black text-white'
                        : 'bg-white text-black border border-[#E5E5E5] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    <IconLaptop className="w-4 h-4" />
                    <span>MacBook Pro (M3 Max)</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveDevice('pc');
                      triggerSimAction('SWITCH_DEVICE', 'Switched target to Studio Workstation PC');
                    }}
                    className={`inline-flex items-center gap-2 rounded-[50px] px-4 py-2 text-[14px] font-[480] min-h-[40px] transition-colors ${
                      activeDevice === 'pc'
                        ? 'bg-black text-white'
                        : 'bg-white text-black border border-[#E5E5E5] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    <IconServer className="w-4 h-4" />
                    <span>Studio Workstation</span>
                  </button>
                </div>
              </div>

              {/* Device Status Row */}
              <div className="px-5 py-4 border-b border-[#F0F0F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F5F5F5]">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-[18px] font-[540] text-black">
                      {activeDevice === 'mac' ? "Shaurya's MacBook Pro" : 'Studio Workstation PC'}
                    </span>
                    <span className="type-caption px-2 py-1 rounded-[50px] bg-[#D2E798] text-black">
                      ONLINE
                    </span>
                    {isLocked && (
                      <span className="type-caption px-2 py-1 rounded-[50px] bg-black text-white">
                        LOCKED
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[12px] text-black mt-1">
                    {activeDevice === 'mac'
                      ? 'macOS Sequoia 15.2 • Apple M3 Max • 192.168.1.142'
                      : 'Windows 11 Pro • Core i9-14900K / RTX 4090 • 192.168.1.108'}
                  </p>
                </div>

                <div className="flex items-center gap-3 font-mono text-[12px] text-black">
                  <span className="px-2.5 py-1 bg-white border border-[#E5E5E5] rounded-[6px]">
                    PING {activeDevice === 'mac' ? '12ms' : '18ms'}
                  </span>
                  <span className="px-2.5 py-1 bg-white border border-[#E5E5E5] rounded-[6px]">
                    CPU {activeDevice === 'mac' ? '24%' : '58%'}
                  </span>
                  <span className="px-2.5 py-1 bg-white border border-[#E5E5E5] rounded-[6px]">
                    TEMP {activeDevice === 'mac' ? '42°C' : '64°C'}
                  </span>
                </div>
              </div>

              {/* Simulator Controls & Remote Shell */}
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: Action Triggers */}
                <div className="space-y-4">
                  <span className="type-caption text-black block">ACTION TRIGGERS</span>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() =>
                        triggerSimAction(
                          'LOCK',
                          isLocked
                            ? 'Workstation unlocked via remote authorization.'
                            : 'Lock screen engaged via pmset displaysleepnow.'
                        )
                      }
                      className={`p-3.5 rounded-[8px] border text-left transition-colors ${
                        isLocked
                          ? 'bg-black text-white border-black'
                          : 'bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black border-[#E5E5E5]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <IconLock className="w-4 h-4" />
                        <span className="font-mono text-[10px]">KEY: L</span>
                      </div>
                      <div className="text-[15px] font-[540]">
                        {isLocked ? 'Unlock Screen' : 'Lock Screen'}
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        triggerSimAction(
                          'MUTE',
                          isMuted ? 'Master audio unmuted.' : 'Master audio muted instantly.'
                        )
                      }
                      className={`p-3.5 rounded-[8px] border text-left transition-colors ${
                        isMuted
                          ? 'bg-black text-white border-black'
                          : 'bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black border-[#E5E5E5]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        {isMuted ? (
                          <IconVolumeX className="w-4 h-4" />
                        ) : (
                          <IconVolume2 className="w-4 h-4" />
                        )}
                        <span className="font-mono text-[10px]">KEY: M</span>
                      </div>
                      <div className="text-[15px] font-[540]">
                        {isMuted ? 'Unmute Audio' : 'Mute Audio'}
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        triggerSimAction(
                          'SLEEP',
                          'Low-power S3 sleep signal transmitted (pmset sleepnow).'
                        )
                      }
                      className="p-3.5 rounded-[8px] bg-[#F5F5F5] hover:bg-[#E5E5E5] border border-[#E5E5E5] text-black text-left transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <IconMoon className="w-4 h-4" />
                        <span className="font-mono text-[10px]">KEY: S</span>
                      </div>
                      <div className="text-[15px] font-[540]">Sleep Host</div>
                    </button>

                    <button
                      onClick={() =>
                        triggerSimAction(
                          'SCREEN_BLANK',
                          screenBlank ? 'Display backlight restored.' : 'Display output blanked.'
                        )
                      }
                      className={`p-3.5 rounded-[8px] border text-left transition-colors ${
                        screenBlank
                          ? 'bg-black text-white border-black'
                          : 'bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black border-[#E5E5E5]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <IconSun className="w-4 h-4" />
                        <span className="font-mono text-[10px]">KEY: B</span>
                      </div>
                      <div className="text-[15px] font-[540]">
                        {screenBlank ? 'Wake Screen' : 'Blank Screen'}
                      </div>
                    </button>
                  </div>

                  {/* Volume Slider */}
                  <div className="p-3.5 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5]">
                    <div className="flex items-center justify-between font-mono text-[12px] text-black mb-2">
                      <span>MASTER VOLUME</span>
                      <span className="font-bold">{volume}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVolume(v);
                        triggerSimAction('VOLUME', `Master audio volume adjusted to ${v}%`);
                      }}
                      className="w-full accent-black h-1.5 bg-[#E5E5E5] rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Right: Mini Remote Terminal */}
                <div className="space-y-4">
                  <span className="type-caption text-black block">REMOTE HEADLESS SHELL</span>

                  <div className="rounded-[8px] border border-[#E5E5E5] bg-white p-3 space-y-3">
                    <div className="flex items-center gap-2 border-b border-[#F0F0F0] pb-2.5">
                      <IconTerminal className="w-4 h-4 text-black flex-shrink-0" />
                      <input
                        type="text"
                        value={simTerminalCommand}
                        onChange={(e) => setSimTerminalCommand(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && runSimCommand()}
                        placeholder="uptime, whoami, ping 1.1.1.1"
                        className="font-mono text-[13px] text-black bg-transparent focus:outline-none w-full"
                      />
                      <button
                        onClick={runSimCommand}
                        disabled={isTerminalRunning}
                        className="rounded-[50px] bg-black text-white px-4 py-1.5 text-[12px] font-[480] flex-shrink-0 disabled:opacity-50"
                      >
                        {isTerminalRunning ? '...' : 'Run'}
                      </button>
                    </div>

                    <div className="p-3 rounded-[6px] bg-[#F5F5F5] font-mono text-[12px] text-black min-h-[104px] whitespace-pre-line leading-relaxed">
                      {simCommandOutput ||
                        `Try running:\n• uptime\n• ping 1.1.1.1\n• whoami\n• pmset displaysleepnow`}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {['uptime', 'ping 1.1.1.1', 'whoami'].map((cmd) => (
                      <button
                        key={cmd}
                        onClick={() => setSimTerminalCommand(cmd)}
                        className="px-3 py-1 rounded-[50px] bg-[#F5F5F5] hover:bg-[#E5E5E5] border border-[#E5E5E5] font-mono text-[11px] text-black transition-colors"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dispatch Log Footer */}
              <div className="border-t border-[#E5E5E5] bg-[#F5F5F5] px-5 py-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="type-caption text-black">DISPATCH LOG</span>
                  <span className="font-mono text-[11px] text-black">TLS 1.3 SOCKET</span>
                </div>
                <div className="space-y-1.5">
                  {simLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between font-mono text-[12px] bg-white px-3 py-2 rounded-[6px] border border-[#E5E5E5]"
                    >
                      <div className="flex items-center gap-3 truncate">
                        <span className="font-bold text-black">{log.action}</span>
                        <span className="text-black truncate">{log.msg}</span>
                      </div>
                      <span className="font-bold text-[#16A34A] flex-shrink-0 ml-2">
                        {log.latency}ms
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Navy Color-Block Section — Fleet Showcase (Only inverse block above footer) */}
      <section id="fleet" className="py-24">
        <div className="max-w-[1280px] mx-auto md:px-6 lg:px-12">
          <div className="bg-[#13163B] text-white md:rounded-[24px] p-6 sm:p-10 md:p-12">
            <div className="max-w-3xl space-y-4 mb-12">
              <p className="type-eyebrow text-white">MULTI-DEVICE FLEET</p>
              <h2 className="type-display-lg text-white">
                Ship and command every node from one place.
              </h2>
              <p className="type-subhead text-white">
                Switch between laptops, studio desktops, and rackmount servers without re-authenticating.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Node 1 */}
              <div className="bg-white/10 rounded-[16px] p-6 flex flex-col justify-between gap-6 border border-white/15">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center flex-shrink-0">
                      <IconLaptop className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-[20px] font-[540] text-white">Shaurya's MacBook Pro</h3>
                      <p className="font-mono text-[12px] text-white/80">
                        Apple M3 Max • macOS Sequoia 15.2
                      </p>
                    </div>
                  </div>
                  <span className="type-caption px-2.5 py-1 rounded-[50px] bg-white text-black">
                    12ms
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 font-mono">
                  <div className="p-3 rounded-[8px] bg-white/10">
                    <div className="text-[10px] text-white/75">CPU LOAD</div>
                    <div className="text-[18px] font-[540] text-white mt-0.5">24%</div>
                  </div>
                  <div className="p-3 rounded-[8px] bg-white/10">
                    <div className="text-[10px] text-white/75">THERMAL</div>
                    <div className="text-[18px] font-[540] text-white mt-0.5">42°C</div>
                  </div>
                  <div className="p-3 rounded-[8px] bg-white/10">
                    <div className="text-[10px] text-white/75">MEMORY</div>
                    <div className="text-[18px] font-[540] text-white mt-0.5">18.2 GB</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-mono text-[12px] text-white/80">Uptime: 4d 18h 32m</span>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-[50px] bg-white text-black px-5 py-2 text-[15px] font-[480] min-h-[40px]"
                  >
                    <span>Control node</span>
                    <IconArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Node 2 */}
              <div className="bg-white/10 rounded-[16px] p-6 flex flex-col justify-between gap-6 border border-white/15">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center flex-shrink-0">
                      <IconServer className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-[20px] font-[540] text-white">Studio Workstation PC</h3>
                      <p className="font-mono text-[12px] text-white/80">
                        Intel i9-14900K / RTX 4090 • Win 11
                      </p>
                    </div>
                  </div>
                  <span className="type-caption px-2.5 py-1 rounded-[50px] bg-white text-black">
                    18ms
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 font-mono">
                  <div className="p-3 rounded-[8px] bg-white/10">
                    <div className="text-[10px] text-white/75">CPU LOAD</div>
                    <div className="text-[18px] font-[540] text-white mt-0.5">58%</div>
                  </div>
                  <div className="p-3 rounded-[8px] bg-white/10">
                    <div className="text-[10px] text-white/75">THERMAL</div>
                    <div className="text-[18px] font-[540] text-white mt-0.5">64°C</div>
                  </div>
                  <div className="p-3 rounded-[8px] bg-white/10">
                    <div className="text-[10px] text-white/75">MEMORY</div>
                    <div className="text-[18px] font-[540] text-white mt-0.5">38.6 GB</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-mono text-[12px] text-white/80">Uptime: 11d 04h 10m</span>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-[50px] bg-white text-black px-5 py-2 text-[15px] font-[480] min-h-[40px]"
                  >
                    <span>Control node</span>
                    <IconArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Coral Color-Block Section — Developer Hotkeys & Architecture */}
      <section id="hotkeys" className="pb-24">
        <div className="max-w-[1280px] mx-auto md:px-6 lg:px-12">
          <div className="bg-[#FF9E8A] text-black md:rounded-[24px] p-6 sm:p-10 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="type-eyebrow text-black">DEVELOPER WORKFLOW</p>
                <h2 className="type-display-lg text-black">
                  Built for keyboard speed.
                </h2>
                <p className="type-subhead text-black">
                  Every primary command maps to a single keystroke. No nested menus, no mouse hunting.
                </p>
                <div className="pt-2">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center rounded-[50px] bg-black text-white px-6 py-3 type-button min-h-[44px]"
                  >
                    Open hotkey console
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { key: 'L', label: 'Lock Screen' },
                  { key: 'S', label: 'Sleep Host' },
                  { key: 'R', label: 'Reboot Node' },
                  { key: 'M', label: 'Mute Audio' },
                  { key: 'T', label: 'Remote Shell' },
                  { key: 'P', label: 'Frame Capture' }
                ].map((hk) => (
                  <div
                    key={hk.key}
                    className="bg-white rounded-[8px] p-4 flex flex-col justify-between gap-3 border border-[#E5E5E5]"
                  >
                    <kbd className="w-9 h-9 rounded-[6px] bg-[#F5F5F5] border border-[#E5E5E5] font-mono text-[15px] font-bold text-black flex items-center justify-center">
                      {hk.key}
                    </kbd>
                    <span className="text-[15px] font-[540] text-black">{hk.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. White Quick Install Section (Pill Tabs = Primary Black Selected) */}
      <section id="install" className="bg-white pb-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
            <p className="type-eyebrow text-black">60-SECOND SETUP</p>
            <h2 className="type-display-lg text-black">
              Install the agent on any OS.
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {/* Pill Tab Selector */}
            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2">
              {[
                { id: 'mac', label: 'macOS' },
                { id: 'linux', label: 'Linux' },
                { id: 'win', label: 'Windows' },
                { id: 'node', label: 'Node.js' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setInstallTab(tab.id)}
                  className={`rounded-[50px] px-5 py-2.5 text-[16px] font-[480] min-h-[44px] whitespace-nowrap transition-colors ${
                    installTab === tab.id
                      ? 'bg-black text-white'
                      : 'bg-white text-black border border-[#E5E5E5] hover:bg-[#F5F5F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Code Container */}
            <div className="bg-[#F5F5F5] rounded-[8px] p-6 border border-[#E5E5E5] space-y-4">
              <div className="flex items-center justify-between">
                <span className="type-caption text-black">TERMINAL COMMAND</span>
                <button
                  onClick={() => copyCode(snippets[installTab])}
                  className="inline-flex items-center gap-2 rounded-[50px] bg-white text-black border border-[#E5E5E5] hover:bg-[#E5E5E5] px-4 py-1.5 text-[13px] font-[480] min-h-[36px] transition-colors"
                >
                  {copiedSnippet ? (
                    <>
                      <IconCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <IconCopy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="bg-white border border-[#E5E5E5] rounded-[8px] p-4 font-mono text-[13px] text-black overflow-x-auto leading-relaxed">
                {snippets[installTab]}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 8. White Comparison Matrix (Hairline Borders & Semantic Green Checkmarks) */}
      <section id="comparison" className="bg-white pb-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-12 space-y-4">
            <p className="type-eyebrow text-black">ARCHITECTURE COMPARISON</p>
            <h2 className="type-display-lg text-black">
              Relay vs. remote desktop.
            </h2>
          </div>

          <div className="bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#E5E5E5] px-6 py-5 bg-[#F5F5F5]">
              <div className="type-caption text-black">CAPABILITY</div>
              <div className="type-caption text-black hidden md:block">RELAY CONTROL</div>
              <div className="type-caption text-black hidden md:block">TEAMVIEWER / VNC</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-[#F0F0F0]">
              {comparisonRows.map((row) => (
                <div
                  key={row.metric}
                  className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-6 px-6 py-5 items-center"
                >
                  <div className="type-body-sm font-[540] text-black">{row.metric}</div>
                  <div className="flex items-center gap-2.5 type-body-sm text-black">
                    <span className="w-4 h-4 rounded-full bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center flex-shrink-0">
                      <IconCheck className="w-3 h-3" />
                    </span>
                    <span>{row.relay}</span>
                  </div>
                  <div className="type-body-sm text-black">{row.legacy}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Lime FAQ Color-Block Section */}
      <section id="faq" className="pb-24">
        <div className="max-w-[1280px] mx-auto md:px-6 lg:px-12">
          <div className="bg-[#D2E798] text-black md:rounded-[24px] p-6 sm:p-10 md:p-12">
            <div className="max-w-3xl mx-auto">
              <div className="space-y-3 mb-10">
                <p className="type-eyebrow text-black">FREQUENTLY ASKED QUESTIONS</p>
                <h2 id="faq-heading" className="type-display-lg text-black">Questions & answers.</h2>
              </div>

              <div className="space-y-3" aria-labelledby="faq-heading">
                {faqs.map((faq, index) => (
                  <details
                    key={index}
                    open={index === 0}
                    className="relay-faq-details bg-white rounded-[8px] border border-[#E5E5E5] overflow-hidden"
                  >
                    <summary className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-black">
                      <span className="text-[18px] font-[540] text-black">{faq.q}</span>
                      <span className="w-10 h-10 rounded-full bg-[#F5F5F5] text-black flex items-center justify-center flex-shrink-0">
                        <IconChevronDown className="relay-faq-chevron w-4 h-4 transition-transform" />
                      </span>
                    </summary>

                    <div className="px-6 pb-5 pt-1 type-body-sm text-black border-t border-[#F0F0F0]">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. White Closing CTA */}
      <section className="bg-white pb-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center space-y-6">
          <h2 className="type-display-lg text-black max-w-2xl mx-auto">
            Ready to take command of your machines?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-[50px] bg-black text-white px-7 py-3.5 type-button min-h-[44px] transition-transform active:scale-[0.98]"
            >
              Launch console
            </Link>
            <a
              href="#install"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-[50px] bg-white text-black border border-[#E5E5E5] hover:bg-[#F5F5F5] px-6 py-3.5 type-button min-h-[44px] transition-colors"
            >
              Install agent
            </a>
          </div>
        </div>
      </section>

      {/* Dense Monochrome Footer */}
      <HomeFooter />
    </div>
  );
}
