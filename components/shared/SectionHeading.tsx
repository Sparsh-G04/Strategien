interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
}

/** Consistent section heading with an accent underline. */
export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  as: Tag = "h2",
  id,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <Tag id={id} className="text-2xl font-bold text-content sm:text-3xl">
        {title}
      </Tag>
      <div
        className={`mt-3 h-1 w-16 rounded bg-accent ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-content-muted ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
