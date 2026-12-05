import { IconActivity } from './Icons';

export default function ActivityLog({ logs, onClear }) {
  return (
    <div className="rounded-[16px] bg-white text-black p-6 border border-[#E5E5E5] h-full flex flex-col justify-between">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D2E798] text-black flex items-center justify-center flex-shrink-0">
            <IconActivity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[18px] font-[540] text-black">Live Relay Audit Log</h3>
            <p className="text-[13px] font-[330] text-black">
              Real-time socket heartbeat & command dispatch stream
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 type-caption text-black bg-[#F5F5F5] px-3 py-1.5 rounded-[50px] border border-[#E5E5E5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-ping" />
            STREAMING
          </span>
          {logs.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="px-3 py-1.5 rounded-[50px] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] text-[12px] font-[480] text-black transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {logs.length === 0 ? (
          <div className="text-center py-8 text-[13px] font-mono text-black bg-[#F5F5F5] rounded-[8px]">
            No remote actions dispatched yet. Press any hotkey or action tile above.
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between p-3 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5] text-[12px] font-mono"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-5 h-5 rounded-full bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center text-[11px] font-bold flex-shrink-0">
                  ✓
                </span>
                <div className="min-w-0">
                  <div className="text-black font-medium truncate">
                    <span className="uppercase font-bold mr-1.5">{log.action}</span>
                    <span>→ {log.target}</span>
                  </div>
                  <div className="text-[11px] text-black truncate">{log.message}</div>
                </div>
              </div>

              <div className="text-right flex-shrink-0 ml-3">
                <span className="text-[11px] text-[#16A34A] font-bold">
                  {log.latency}ms ack
                </span>
                <div className="text-[10px] text-black">{log.time}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
