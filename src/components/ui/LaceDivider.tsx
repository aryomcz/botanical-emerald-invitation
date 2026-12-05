import Image from "next/image";

interface LaceDividerProps {
  variant?: "trim" | "filigree";
  position?: "top" | "bottom";
  tone?: "light" | "dark";
  className?: string;
}

export function LaceDivider({
  variant = "filigree",
  position,
  tone = "light",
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
          src="/assets/ornaments/lace-trim-horizontal.webp"
          alt=""
          width={430}
          height={48}
          className="h-6 w-full max-w-[430px] object-cover"
        />
      </div>
    );
  }

  const ruleTone = tone === "dark" ? "to-[#8E6F36]/55" : "to-[#C8A96A]/60";
  const imgTone = tone === "dark" ? "opacity-85 brightness-[0.48] sepia" : "opacity-80";

  return (
    <div
      aria-hidden="true"
      className={`my-5 flex items-center justify-center gap-3 ${className}`}
    >
      <span className={`h-px w-10 bg-gradient-to-r from-transparent ${ruleTone}`} />
      <Image
        src="/assets/ornaments/filigree-crest-ivory.webp"
        alt=""
        width={48}
        height={24}
        className={`h-4 w-auto ${imgTone}`}
      />
      <span className={`h-px w-10 bg-gradient-to-l from-transparent ${ruleTone}`} />
    </div>
  );
}
