import Image from "next/image";

interface PolaroidCardProps {
  src: string;
  alt: string;
  caption?: string;
  withOrchidTape?: boolean;
  compact?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  onClick?: () => void;
}

export function PolaroidCard({
  src,
  alt,
  caption,
  withOrchidTape = false,
  compact = false,
  priority = false,
  sizes = "290px",
  className = "",
  onClick,
}: PolaroidCardProps) {
  const paddingClass = compact ? "p-2 pb-3.5" : "p-2.5 pb-6";
  const aspectClass = compact ? "aspect-[4/5]" : "aspect-[3/4]";
  const captionClass = compact ? "mt-1.5 text-[1.15rem]" : "mt-2.5 text-2xl";
  const loadingMode = priority ? "eager" : "lazy";

  const innerContent = (
    <>
      <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#132B20]`}>
        <Image
          src={src}
          alt={alt}
          fill
          loading={loadingMode}
          sizes={sizes}
          className={`object-cover object-[50%_22%] ${
            onClick ? "transition-transform duration-300 group-hover:scale-[1.03]" : ""
          }`}
        />
      </div>

      {caption ? (
        <figcaption
          className={`font-exmouth text-center leading-none text-[#1D3024] ${captionClass}`}
        >
          {caption}
        </figcaption>
      ) : null}
    </>
  );

  return (
    <figure
      className={`relative bg-[#FBF7EE] ${paddingClass} shadow-[0_20px_42px_-12px_rgba(5,13,9,0.58)] ring-1 ring-[#C8A96A]/35 ${className}`}
    >
      {withOrchidTape ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-2 z-20 rotate-[8deg] ${
            compact ? "-top-5 h-16 w-14" : "-top-9 h-24 w-20"
          }`}
        >
          <Image
            src="/assets/florals/orchid-cascade-white.webp"
            alt=""
            fill
            sizes="90px"
            className="animate-sway-center object-contain drop-shadow-[0_6px_14px_rgba(8,18,13,0.4)]"
          />
        </div>
      ) : null}

      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-label={`Perbesar foto ${caption ?? alt}`}
          className="group block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC896]"
        >
          {innerContent}
        </button>
      ) : (
        innerContent
      )}
    </figure>
  );
}
