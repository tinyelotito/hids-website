import { cn } from "./cn";

export function PullQuote({
  children,
  cite,
  className,
}: {
  children: React.ReactNode;
  cite?: React.ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn("border-l-2 border-gold py-2 pl-6 md:pl-8", className)}
    >
      <blockquote className="font-display text-2xl leading-snug text-navy italic md:text-3xl">
        {children}
      </blockquote>
      {cite && (
        <figcaption className="label-caps mt-4 text-navy/75">{cite}</figcaption>
      )}
    </figure>
  );
}
