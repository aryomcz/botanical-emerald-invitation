import Image from "next/image";

interface LaceDividerProps {
  variant?: "trim" | "filigree";
  position?: "top" | "bottom";
  className?: string;
}

export function LaceDivider({
  variant = "filigree",
  position,
  className = "",
}: LaceDividerProps) {
  if (position || variant === "trim") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 z-20 flex justify-center overflow-hidden opacity-90 ${
          position === "top"
            ? "top-0 -translate-y-[44%] rotate-180"
            : position === "bottom"
              ? "bottom-0 translate-y-[44%]"
              : "relative my-4"
        } ${className}`}
      >
        <Image
          src="/assets/ref/owlink/27c9eb10-96d9-11f1-b5a2-77a9ea965c5c.png"
          alt=""
          width={430}
          height={48}
          className="h-6 w-full max-w-[430px] object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`my-5 flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C8A96A]/60" />
      <Image
        src="/assets/ref/katsudoto/Orn-03.png"
        alt=""
        width={48}
        height={24}
        className="h-4 w-auto opacity-80"
      />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C8A96A]/60" />
    </div>
  );
}
