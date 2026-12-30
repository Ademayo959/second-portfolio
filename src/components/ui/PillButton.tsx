import type { ReactNode } from "react";

type Variant = "white" | "gray" | "dark";

const styles: Record<Variant, string> = {
  white:
    "bg-white text-ink shadow-[0_1px_3px_rgba(16,24,40,0.06)] hover:shadow-[0_4px_14px_rgba(16,24,40,0.1)]",
  gray: "bg-pill text-ink border border-black/[0.04] hover:bg-[#ededed]",
  dark: "bg-night text-white hover:bg-black",
};

/** Rounded pill link used for the "View more" style buttons. */
export default function PillButton({
  href,
  children,
  variant = "white",
  className = "",
  external = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`inline-flex h-[50px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-all duration-200 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
