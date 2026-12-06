import { Link } from "@/i18n/navigation";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "onNavy" | "light" | "text";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 font-sans text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-[background-color,color,border-color] duration-300";

const variants: Record<Variant, string> = {
  // Solid navy primary button.
  primary: "border border-navy bg-navy px-6 py-3 text-ivory hover:bg-[#1b3160]",
  // Outlined gold secondary button (navy text: gold text would fail contrast).
  secondary:
    "border border-gold bg-transparent px-6 py-3 text-navy hover:bg-parchment",
  // Outlined button for navy backgrounds.
  onNavy:
    "border border-gold bg-transparent px-6 py-3 text-ivory hover:bg-ivory/10",
  // Solid ivory button for navy backgrounds.
  light: "border border-ivory bg-ivory px-6 py-3 text-navy hover:bg-parchment",
  // Text link with an arrow, for "View all" style links.
  text: "px-0 py-2 text-navy",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

/** Internal link styled as a button. */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<
    React.ComponentProps<typeof Link>,
    "href"
  >) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      {variant === "text" ? (
        <span className="link-underline inline-flex items-center gap-2">
          {children}
        </span>
      ) : (
        children
      )}
    </Link>
  );
}

/** A real <button>. */
export function Button({
  variant = "primary",
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        base,
        variants[variant],
        "cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
