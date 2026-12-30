export default function SectionHeading({
  title,
  subtitle,
  className = "",
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-[56px] leading-[1.05] font-bold tracking-[-0.035em] text-ink max-md:text-[40px] max-sm:text-[34px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base text-muted max-sm:mt-3 max-sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
