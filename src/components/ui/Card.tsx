import { cn } from "./cn";

/** Thin border, ivory or parchment background, no heavy shadow. */
export function Card({
  className,
  children,
  tone = "ivory",
  interactive = false,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  tone?: "ivory" | "parchment";
  interactive?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        "relative border border-navy/15 p-6 md:p-7",
        tone === "ivory" ? "bg-ivory" : "bg-parchment",
        interactive &&
          "transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_10px_30px_-18px_rgba(15,31,61,0.35)] motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
