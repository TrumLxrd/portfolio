export function AnimatedBackground() {
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-black" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#EA580C]/5 via-transparent to-transparent pointer-events-none" />
    </>
  );
}