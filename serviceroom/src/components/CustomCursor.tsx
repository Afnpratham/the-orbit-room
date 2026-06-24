import { useCustomCursor } from "../hooks/useCustomCursor";

export default function CustomCursor() {
  const { cursorRef, ringRef, isHovering } = useCustomCursor();

  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed left-0 top-0 pointer-events-none z-[9999] rounded-full bg-[#eef4ff] mix-blend-difference transition-[width,height,background] duration-300 ${
          isHovering ? "w-5 h-5 bg-[#6f8ec8]" : "w-2.5 h-2.5"
        }`}
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 pointer-events-none z-[9998] rounded-full border border-[#6f8ec8] transition-[width,height,opacity] duration-300 ${
          isHovering ? "w-16 h-16 opacity-22" : "w-9 h-9 opacity-35"
        }`}
        style={{ willChange: "transform" }}
      />
    </>
  );
}
