interface SportIconProps {
  /** Path to the sport's SVG image in /public (from data/sports.ts). */
  icon: string;
  /** Accessible name for the icon (usually the sport name). */
  label?: string;
  className?: string;
}

/**
 * Renders a sport's SVG image file (from /public/sports/*.svg).
 *
 * The SVG is applied as a CSS mask driven by `currentColor`, so the icon still
 * inherits the surrounding text color (active/inactive states handled by the
 * parent) exactly like the previous inline icons did.
 */
export default function SportIcon({
  icon,
  label,
  className = "h-6 w-6",
}: SportIconProps) {
  return (
    <span
      role="img"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block bg-current ${className}`}
      style={{
        maskImage: `url(${icon})`,
        WebkitMaskImage: `url(${icon})`,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  );
}
