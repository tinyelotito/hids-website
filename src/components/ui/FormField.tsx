import { cn } from "./cn";

/**
 * Wraps a form control with a label above it, optional helper text and inline
 * error text. Ids are wired up so screen readers announce help and errors.
 */
export function FormField({
  id,
  label,
  help,
  error,
  required,
  optionalLabel,
  children,
  className,
}: {
  id: string;
  label: string;
  help?: string;
  error?: string;
  required?: boolean;
  optionalLabel?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="font-sans text-sm font-semibold text-navy">
        {label}
        {required ? (
          <span aria-hidden className="ml-1 text-navy">
            *
          </span>
        ) : (
          optionalLabel && (
            <span className="ml-1.5 font-normal text-ink/70">
              ({optionalLabel})
            </span>
          )
        )}
      </label>
      {help && (
        <p id={`${id}-help`} className="font-sans text-[0.8125rem] text-ink/75">
          {help}
        </p>
      )}
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="font-sans text-[0.8125rem] font-medium text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const control =
  "w-full border bg-ivory px-3.5 py-2.5 font-sans text-[0.9375rem] text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-ink/50 focus:border-navy focus:shadow-[0_0_0_1px_var(--navy)] focus:outline-none focus-visible:outline-none";

export function describedBy(id: string, help?: boolean, error?: boolean) {
  return (
    [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined
  );
}

export function Input({
  invalid,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        control,
        "min-h-11",
        invalid ? "border-error" : "border-navy/30",
        className,
      )}
      {...rest}
    />
  );
}

export function Textarea({
  invalid,
  className,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(
        control,
        "min-h-36 resize-y",
        invalid ? "border-error" : "border-navy/30",
        className,
      )}
      {...rest}
    />
  );
}

export function Select({
  invalid,
  className,
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select
        aria-invalid={invalid || undefined}
        className={cn(
          control,
          "min-h-11 cursor-pointer appearance-none pr-10",
          invalid ? "border-error" : "border-navy/30",
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 12 8"
        className="pointer-events-none absolute top-1/2 right-3.5 w-3 -translate-y-1/2 text-navy"
      >
        <path
          d="M1 1.5l5 5 5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

/** Checkbox with its label to the right (used for consent and multi-select). */
export function Checkbox({
  id,
  label,
  invalid,
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  label: React.ReactNode;
  invalid?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        aria-invalid={invalid || undefined}
        className={cn(
          "checked:bg-[url(\"data:image/svg+xml,%3Csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3.5 8.5l3 3 6-7' fill='none' stroke='%23FAF7F0' stroke-width='2'/%3E%3C/svg%3E\")] mt-0.5 size-5 shrink-0 cursor-pointer appearance-none border bg-ivory transition-colors checked:border-navy checked:bg-navy checked:bg-center checked:bg-no-repeat",
          invalid ? "border-error" : "border-navy/40",
        )}
        {...rest}
      />
      <label
        htmlFor={id}
        className="cursor-pointer font-sans text-[0.9375rem] leading-snug text-ink"
      >
        {label}
      </label>
    </div>
  );
}
