type Props = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export default function TerminalCard({ title, children, className }: Props) {
  return (
    <div className={`rounded-xl border border-white/10 bg-black/30 shadow-[0_0_0_1px_rgba(57,255,20,0.08)] ${className ?? ""}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-xs text-white/70">
        <div className="flex items-center gap-1">
          <span className="inline-block size-2 rounded-full bg-red-500/70" />
          <span className="inline-block size-2 rounded-full bg-yellow-400/70" />
          <span className="inline-block size-2 rounded-full bg-green-400/70" />
        </div>
        <span className="ml-2 font-mono">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm text-white/90">
        {children}
      </div>
    </div>
  );
}


