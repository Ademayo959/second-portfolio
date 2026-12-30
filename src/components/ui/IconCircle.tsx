import type { Tech } from "@/data/portfolio";

/** White circle with a brand-coloured icon (tools, payment methods). */
export default function IconCircle({
  item,
  size = 52,
  iconSize = 22,
}: {
  item: Tech;
  size?: number;
  iconSize?: number;
}) {
  const Icon = item.icon;
  return (
    <span
      title={item.name}
      aria-label={item.name}
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(16,24,40,0.06)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <Icon size={iconSize} color={item.color} />
    </span>
  );
}
