import { Link } from 'react-router-dom';

export default function HomeFooter() {
  return (
    <footer className="bg-white text-black border-t border-[#E5E5E5]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Top-left Display Wordmark */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block">
              <span className="text-[40px] font-[340] tracking-[-0.03em] leading-none text-black">
                Relay
              </span>
            </Link>
            <p className="type-body-sm text-black max-w-xs">
              Headless, ultra-low latency command plane for workstations, homelabs, and developer rigs.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-[50px] bg-black text-white px-5 py-2.5 text-[15px] font-[480] min-h-[44px] transition-transform active:scale-[0.98]"
              >
                Launch console
              </Link>
            </div>
          </div>

          {/* Column 1 */}
          <div className="space-y-4">
            <h4 className="type-caption text-black">Capabilities</h4>
            <ul className="space-y-2.5 type-body-sm">
              <li><a href="#capabilities" className="hover:underline">Instant Device Lock</a></li>
              <li><a href="#capabilities" className="hover:underline">Power & Reboot</a></li>
              <li><a href="#capabilities" className="hover:underline">Hardware Telemetry</a></li>
              <li><a href="#capabilities" className="hover:underline">Audio & Display</a></li>
              <li><a href="#capabilities" className="hover:underline">Remote Shell</a></li>
              <li><a href="#capabilities" className="hover:underline">Frame Capture</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h4 className="type-caption text-black">Platforms</h4>
            <ul className="space-y-2.5 type-body-sm">
              <li><a href="#install" className="hover:underline">macOS (Apple Silicon)</a></li>
              <li><a href="#install" className="hover:underline">Windows 11 Pro</a></li>
              <li><a href="#install" className="hover:underline">Ubuntu & Debian</a></li>
              <li><a href="#install" className="hover:underline">Arch Linux</a></li>
              <li><a href="#install" className="hover:underline">Node.js Self-Host</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="type-caption text-black">Explore</h4>
            <ul className="space-y-2.5 type-body-sm">
              <li><a href="#simulator" className="hover:underline">Live Simulator</a></li>
              <li><a href="#fleet" className="hover:underline">Fleet Control</a></li>
              <li><a href="#comparison" className="hover:underline">Relay vs VNC</a></li>
              <li><a href="#faq" className="hover:underline">Security & FAQ</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <h4 className="type-caption text-black">Console</h4>
            <ul className="space-y-2.5 type-body-sm">
              <li><Link to="/dashboard" className="font-[480] hover:underline">Control Center</Link></li>
              <li><a href="#install" className="hover:underline">Quickstart CLI</a></li>
              <li><a href="#hotkeys" className="hover:underline">Hotkey Reference</a></li>
              <li><span className="type-caption">Node Agent v2.4.0</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-16 pt-8 border-t border-[#F0F0F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="type-caption text-black">
            © {new Date().getFullYear()} Relay Control Network
          </p>
          <div className="flex items-center gap-6 type-caption text-black">
            <span>TLS 1.3 Encrypted</span>
            <span>Zero Cloud Retention</span>
            <span>Sub-15ms Dispatch</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
