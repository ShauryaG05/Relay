import { useState, useEffect, useRef } from 'react';
import { IconTerminal, IconX, IconMaximize2, IconMinimize2 } from './Icons';
import { executeRemoteCommand } from '../services/api';

export default function TerminalDrawer({ isOpen, onClose, device }) {
  const [history, setHistory] = useState([
    {
      id: 1,
      type: 'system',
      text: `Relay Agent Terminal v2.4.0 Connected to [${device?.name || 'Local Target'}] via Secure Shell Session`
    },
    {
      id: 2,
      type: 'system',
      text: `Target: ${device?.os || 'System'} (${device?.arch || 'x64'}) | IP: ${device?.ip || '127.0.0.1'}`
    },
    {
      id: 3,
      type: 'system',
      text: `Type 'help' or click presets below to trigger remote tasks.`
    }
  ]);
  const [input, setInput] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 60);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = async (commandToRun) => {
    const cmd = commandToRun || input;
    if (!cmd.trim() || isExecuting) return;

    const trimmed = cmd.trim();
    setInput('');
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    setHistory((prev) => [
      ...prev,
      { id: Date.now(), type: 'input', text: trimmed }
    ]);

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      return;
    }

    if (trimmed.toLowerCase() === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'output',
          text: `Available Quick Commands:
  uptime           - Show target system uptime and load
  ps aux / top     - List top consuming CPU/RAM processes
  whoami           - Check active logged-in user privileges
  ping 1.1.1.1     - Test network roundtrip latency
  flushdns         - Flush and rebuild DNS caches
  clear            - Clear terminal display buffer`
        }
      ]);
      return;
    }

    setIsExecuting(true);
    const res = await executeRemoteCommand(trimmed, device?.id || 'default');
    setIsExecuting(false);

    setHistory((prev) => [
      ...prev,
      { id: Date.now() + 1, type: 'output', text: res.output }
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIdx + 1 < cmdHistory.length) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  const presets = [
    { label: 'Uptime', cmd: 'uptime' },
    { label: 'Top Procs', cmd: 'top' },
    { label: 'Ping Test', cmd: 'ping 1.1.1.1' },
    { label: 'Flush DNS', cmd: 'flushdns' },
    { label: 'WhoAmI', cmd: 'whoami' }
  ];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="terminal-drawer-title"
      onClose={onClose}
      className={`m-auto w-[calc(100%-1.5rem)] bg-white border border-[#E5E5E5] rounded-[24px] shadow-2xl overflow-hidden text-black p-0 transition-all duration-200 ${
        isExpanded ? 'h-[90vh] max-w-5xl' : 'h-[580px] max-w-3xl'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Terminal Header */}
        <div className="px-5 py-3.5 bg-white border-b border-[#E5E5E5] flex items-center justify-between select-none">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#D2E798] text-black flex items-center justify-center flex-shrink-0">
              <IconTerminal className="w-4 h-4" />
            </span>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 id="terminal-drawer-title" className="font-mono text-[14px] font-bold text-black">
                relay-shell@{device?.id || 'target'}: ~
              </h1>
              <span className="type-caption px-2.5 py-1 rounded-[50px] bg-black text-white">
                ELEVATED
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-9 h-9 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center transition-colors"
              title={isExpanded ? 'Minimize' : 'Maximize'}
              aria-label={isExpanded ? 'Minimize terminal' : 'Maximize terminal'}
            >
              {isExpanded ? (
                <IconMinimize2 className="w-4 h-4" />
              ) : (
                <IconMaximize2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-black flex items-center justify-center transition-colors"
              aria-label="Close terminal"
            >
              <IconX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Command Bar */}
        <div className="px-5 py-2.5 bg-[#F5F5F5] border-b border-[#E5E5E5] flex items-center gap-2 overflow-x-auto text-[12px]">
          <span className="type-caption text-black shrink-0 mr-1">PRESETS</span>
          {presets.map((preset) => (
            <button
              key={preset.cmd}
              type="button"
              onClick={() => handleCommand(preset.cmd)}
              className="px-3 py-1 rounded-[50px] bg-white hover:bg-black hover:text-white text-black border border-[#E5E5E5] font-mono text-[11px] transition-colors shrink-0"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHistory([])}
            className="ml-auto px-3 py-1 rounded-[50px] bg-white hover:bg-[#E5E5E5] border border-[#E5E5E5] text-[11px] text-black font-mono shrink-0 transition-colors"
          >
            Clear
          </button>
        </div>

        {/* Terminal Output Body (Inverse Navy/Black Console) */}
        <div className="flex-1 p-5 overflow-y-auto font-mono text-[12px] space-y-2.5 bg-[#13163B] text-white">
          {history.map((item) => (
            <div key={item.id} className="leading-relaxed">
              {item.type === 'system' && (
                <div className="text-white/75 border-l-2 border-[#D2E798] pl-3 py-0.5">
                  {item.text}
                </div>
              )}
              {item.type === 'input' && (
                <div className="flex items-center gap-2 text-[#D2E798] font-semibold">
                  <span>root@{device?.id || 'target'}:~$</span>
                  <span className="text-white">{item.text}</span>
                </div>
              )}
              {item.type === 'output' && (
                <pre className="text-white/95 whitespace-pre-wrap pl-4 font-mono text-[12px] bg-white/10 p-3 rounded-[8px] border border-white/15">
                  {item.text}
                </pre>
              )}
            </div>
          ))}

          {isExecuting && (
            <div className="flex items-center gap-2 text-[#D2E798] pl-4 py-1">
              <div className="w-3 h-3 border-2 border-[#D2E798] border-t-transparent rounded-full animate-spin" />
              <span className="text-[12px]">Executing on remote node...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Terminal Command Input */}
        <div className="p-3.5 bg-white border-t border-[#E5E5E5] flex items-center gap-2.5">
          <span className="font-mono text-[13px] text-black shrink-0 font-bold">$&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isExecuting}
            aria-label="Remote shell command"
            placeholder="Type shell command (e.g. ps, uptime, ping) and press Enter..."
            className="flex-1 bg-transparent border-none text-black placeholder-black/45 font-mono text-[13px] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => handleCommand()}
            disabled={!input.trim() || isExecuting}
            className="px-5 py-2 rounded-[50px] bg-black disabled:opacity-40 text-white font-[480] text-[13px] min-h-[38px]"
          >
            Run
          </button>
        </div>
      </div>
    </dialog>
  );
}
