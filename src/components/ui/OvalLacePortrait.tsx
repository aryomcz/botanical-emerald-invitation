import Image from "next/image";

interface OvalLacePortraitProps {
  src: string;
  alt: string;
  variant?: "lace" | "baroque";
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function OvalLacePortrait({
  src,
  alt,
  variant = "lace",
  priority = false,
  sizes = "280px",
  className = "",
}: OvalLacePortraitProps) {
  if (variant === "baroque") {
    return (
      <div className={`relative mx-auto aspect-square w-full max-w-[270px] ${className}`}>
        <Image
          src="/assets/ref/owlink/1b182ec0-a6e4-11f1-936a-b31ba3a96399.png"
          alt=""
          fill
          aria-hidden="true"
          priority={priority}
          sizes={sizes}
          className="object-contain drop-shadow-[0_20px_42px_rgba(4,10,7,0.72)]"
        />
        <div className="absolute inset-[18%] overflow-hidden rounded-full border border-[#DFC896]/65 bg-[#0D1E15] shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-[50%_20%] sepia-[0.12] contrast-[1.04]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative mx-auto aspect-[4/3] w-full max-w-[300px] ${className}`}>
      <div className="absolute inset-[13%_16%] overflow-hidden rounded-[50%] bg-[#12261D] shadow-[inset_0_0_24px_rgba(8,18,13,0.45)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-[50%_20%]"
        />
      </div>

      <Image
        src="/assets/ref/katsudoto/frame-cover.png"
        alt=""
        fill
        aria-hidden="true"
        priority={priority}
        sizes={sizes}
        className="pointer-events-none object-contain drop-shadow-[0_14px_28px_rgba(6,14,10,0.58)]"
      />
    </div>
  );
}
