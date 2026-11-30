import Image from "next/image";

interface PolaroidCardProps {
  src: string;
  alt: string;
  caption?: string;
  withOrchidTape?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function PolaroidCard({
  src,
  alt,
  caption,
  withOrchidTape = false,
  priority = false,
  sizes = "290px",
  className = "",
}: PolaroidCardProps) {
  return (
    <figure
      className={`relative bg-[#FBF7EE] p-2.5 pb-6 shadow-[0_20px_42px_-12px_rgba(5,13,9,0.58)] ring-1 ring-[#C8A96A]/35 ${className}`}
    >
      {withOrchidTape ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 right-2 z-20 h-24 w-20 rotate-[8deg]"
        >
          <Image
            src="/assets/ref/katsudoto/Orn-12.png"
            alt=""
            fill
            sizes="90px"
            className="animate-sway-center object-contain drop-shadow-[0_6px_14px_rgba(8,18,13,0.4)]"
          />
        </div>
      ) : null}

      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#132B20]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-[50%_22%]"
        />
      </div>

      {caption ? (
        <figcaption className="font-exmouth mt-2.5 text-center text-2xl leading-none text-[#1D3024]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
