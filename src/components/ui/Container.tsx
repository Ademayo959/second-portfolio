import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1472px] px-[62px] max-lg:px-8 max-md:px-5 ${className}`}
    >
      {children}
    </div>
  );
}
