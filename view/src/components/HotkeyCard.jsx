const colorThemes = {
  emerald: {
    iconBg: 'bg-[#C7F2E3] text-black',
    badge: 'bg-[#F5F5F5] text-black border-[#E5E5E5]'
  },
  cyan: {
    iconBg: 'bg-[#E2D9F3] text-black',
    badge: 'bg-[#F5F5F5] text-black border-[#E5E5E5]'
  },
  rose: {
    iconBg: 'bg-[#FAD2E1] text-black',
    badge: 'bg-[#FAD2E1] text-black border-[#E5E5E5]'
  },
  purple: {
    iconBg: 'bg-[#E2D9F3] text-black',
    badge: 'bg-[#F5F5F5] text-black border-[#E5E5E5]'
  },
  amber: {
    iconBg: 'bg-[#F5F3EE] text-black',
    badge: 'bg-[#F5F5F5] text-black border-[#E5E5E5]'
  },
  indigo: {
    iconBg: 'bg-[#FF9E8A] text-black',
    badge: 'bg-[#F5F5F5] text-black border-[#E5E5E5]'
  }
};

export default function HotkeyCard({
  title,
  subtitle,
  hotkey,
  icon: Icon,
  color = 'cyan',
  isLoading = false,
  onClick,
  danger = false
}) {
  const theme = colorThemes[color] || colorThemes.cyan;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className="group text-left w-full p-5 rounded-[8px] bg-white border border-[#E5E5E5] hover:border-black transition-all flex flex-col justify-between cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-black"
    >
      {/* Top row: Icon & Hotkey Badge */}
      <div className="flex items-center justify-between w-full mb-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 ${theme.iconBg}`}>
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
          ) : (
            <Icon className="w-5 h-5" />
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {danger && (
            <span className="type-caption px-2.5 py-1 rounded-[50px] bg-[#E11D8F] text-white">
              Destructive
            </span>
          )}
          {hotkey && (
            <span className={`type-caption inline-flex items-center justify-center px-2.5 py-1 rounded-[50px] border ${theme.badge}`}>
              KEY {hotkey}
            </span>
          )}
        </div>
      </div>

      {/* Title & Description */}
      <div>
        <h4 className="text-[18px] font-[540] tracking-[-0.14px] text-black">
          {title}
        </h4>
        <p className="mt-1.5 text-[14px] font-[330] text-black leading-[1.43]">
          {subtitle}
        </p>
      </div>

      {/* Bottom Hairline Bar */}
      <div className="mt-4 pt-3 border-t border-[#F0F0F0] flex items-center justify-between">
        <span className="text-[13px] font-[330] text-black">Click or press {hotkey}</span>
        <span className="type-caption text-black transition-transform group-hover:translate-x-0.5">
          EXECUTE →
        </span>
      </div>
    </button>
  );
}
