import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ActionVariant = "gold" | "outline" | "emerald";

interface BaseProps {
  variant?: ActionVariant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_STYLES: Record<ActionVariant, string> = {
  gold: "bg-[#C8A96A] text-[#12261D] hover:bg-[#DFC896] border border-[#C8A96A]",
  outline:
    "bg-transparent text-[#DFC896] border border-[#C8A96A]/75 hover:bg-[#C8A96A]/15 hover:border-[#DFC896]",
  emerald:
    "bg-[#1E3A2F] text-[#F5F2EB] border border-[#C8A96A]/45 hover:bg-[#274B3D] hover:border-[#C8A96A]",
};

const BASE_CLASS =
  "inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[0.9375rem] font-medium tracking-wide cursor-pointer select-none transition-[transform,background-color,border-color,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]";

export function ActionButton(props: ButtonProps | LinkProps) {
  if ("href" in props && typeof props.href === "string") {
    const { variant = "gold", children, className = "", href, ...anchorProps } = props;
    return (
      <a href={href} className={`${BASE_CLASS} ${VARIANT_STYLES[variant]} ${className}`} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { variant = "gold", children, className = "", type = "button", ...buttonProps } =
    props as ButtonProps;
  return (
    <button
      type={type}
      className={`${BASE_CLASS} ${VARIANT_STYLES[variant]} ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
