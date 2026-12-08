/** Subtle fixed grid + gradient orbs. Static (no animation) for performance. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 75%)",
        }}
      />
      <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-violet/20 blur-[120px]" />
      <div className="absolute -right-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="absolute -bottom-40 left-1/4 h-[24rem] w-[24rem] rounded-full bg-blue-500/10 blur-[120px]" />
    </div>
  );
}
