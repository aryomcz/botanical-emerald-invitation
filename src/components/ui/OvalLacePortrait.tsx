import Image from "next/image";

interface OvalLacePortraitProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  onClick?: () => void;
}

export function OvalLacePortrait({
  src,
  alt,
  priority = false,
  sizes = "280px",
  className = "",
  onClick,
}: OvalLacePortraitProps) {
  const isInteractive = Boolean(onClick);
  const photoMotionClass = isInteractive
    ? "transition-transform duration-300 group-hover:scale-[1.04]"
    : "";
  const loadingMode = priority ? "eager" : "lazy";

  const frameContent = (
    <div className={`relative mx-auto aspect-[845/1054] w-full max-w-[300px] ${className}`}>
      <div className="absolute inset-[19.5%_24.5%_20.5%_24.5%] overflow-hidden rounded-[50%] bg-[#12261D] shadow-[inset_0_0_22px_rgba(8,18,13,0.42)]">
        <Image
          src={src}
          alt={alt}
          fill
          loading={loadingMode}
          sizes={sizes}
          className={`object-cover object-[50%_18%] ${photoMotionClass}`}
        />
      </div>

      <Image
        src="/assets/ornaments/lace-frame-oval-ivory.webp"
        alt=""
        fill
        aria-hidden="true"
        loading={loadingMode}
        sizes={sizes}
        className="pointer-events-none object-contain drop-shadow-[0_12px_24px_rgba(23,39,29,0.22)]"
      />
    </div>
  );

  if (!onClick) {
    return frameContent;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Perbesar foto ${alt}`}
      className="group block w-full cursor-zoom-in rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC896]"
    >
      {frameContent}
    </button>
  );
}
