"use client";

import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { ZodType } from "zod";
import { Link } from "@/i18n/navigation";
import { formToObject } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

type Status = "idle" | "submitting" | "done";

/**
 * Shared behaviour for the three forms in the PREVIEW: validate in the browser,
 * show inline errors, then show a "this is a demo" confirmation.
 * In Phase 5 the submit step will POST to /api/join, /api/partner, /api/contact.
 */
export function useDemoForm(schema: ZodType, arrayFields: string[] = []) {
  const t = useTranslations("forms");
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  /** Translate an error key such as "tooLong:120". */
  const message = (key?: string) => {
    if (!key) return undefined;
    const [name, arg] = key.split(":");
    if (name === "tooLong") return t("errors.tooLong", { max: Number(arg) });
    if (name === "tooShort") return t("errors.tooShort", { min: Number(arg) });
    return t(`errors.${name}` as "errors.required");
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = formToObject(form, arrayFields);

    // Honeypot: real people never fill the hidden "website" field.
    if (typeof data.website === "string" && data.website !== "") {
      setStatus("done");
      return;
    }

    const result = schema.safeParse(data);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = String(issue.path[0]);
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      // Move focus to the first field with a problem.
      const first = form.querySelector<HTMLElement>(
        `[name="${Object.keys(next)[0]}"]`,
      );
      first?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
    // Simulated short delay so the "Sending…" state can be seen in the demo.
    window.setTimeout(() => setStatus("done"), 900);
  };

  const reset = () => {
    setStatus("idle");
    setErrors({});
  };

  const err = (field: string) => message(errors[field]);
  const hasErrors = Object.keys(errors).length > 0;

  return { formRef, onSubmit, err, hasErrors, status, reset };
}

/** Shown after a valid submission in the preview. */
export function DemoSuccess({
  onReset,
  extra,
}: {
  onReset: () => void;
  extra?: React.ReactNode;
}) {
  const t = useTranslations("forms");
  const c = useTranslations("construction");
  const ref = useRef<HTMLDivElement>(null);

  // Bring the confirmation into view and move focus to it, so nobody is left
  // looking at empty space where the (longer) form used to be.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollIntoView({
      block: "center",
      behavior: reduce ? "auto" : "smooth",
    });
    el.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="animate-[page-head_500ms_ease_both] scroll-mt-24 border border-navy/15 bg-parchment p-8 text-center motion-reduce:animate-none md:p-12"
    >
      <CheckCircle2
        aria-hidden
        className="mx-auto size-10 text-navy"
        strokeWidth={1.25}
      />
      <h3 className="mt-5 text-3xl">{t("demoTitle")}</h3>
      <div aria-hidden className="mx-auto mt-5 h-px w-12 bg-gold" />
      <p className="mx-auto mt-5 max-w-[48ch] text-base text-ink/85">
        {t("demoText")}
      </p>
      <UnderConstruction compact title={c("title")} className="mt-5" />
      {extra}
      <div className="mt-8">
        <Button type="button" variant="secondary" onClick={onReset}>
          {t("demoAgain")}
        </Button>
      </div>
    </div>
  );
}

export function ErrorSummary({ show }: { show: boolean }) {
  const t = useTranslations("forms");
  if (!show) return null;
  return (
    <p
      role="alert"
      className="border-l-2 border-error bg-ivory px-4 py-3 font-sans text-sm font-medium text-error"
    >
      {t("errorSummary")}
    </p>
  );
}

/** Short privacy line under each form, linking to the privacy notice. */
export function PrivacyLine() {
  const t = useTranslations("forms");
  return (
    <p className="font-sans text-[0.8125rem] text-ink/75">
      {t.rich("privacyLine", {
        link: (chunks) => (
          <Link href="/legal/privacy" className="prose-link">
            {chunks}
          </Link>
        ),
      })}
    </p>
  );
}

/** Hidden field that only spam bots fill in. */
export function Honeypot() {
  const t = useTranslations("forms");
  return (
    <div
      aria-hidden
      className="absolute -left-[9999px] h-px w-px overflow-hidden"
    >
      <label htmlFor="website">{t("fields.website")}</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

export function SubmitButton({
  status,
  label,
}: {
  status: Status;
  label: string;
}) {
  const t = useTranslations("forms");
  const busy = status === "submitting";
  return (
    <Button
      type="submit"
      disabled={busy}
      aria-disabled={busy}
      className="w-full sm:w-auto"
    >
      {busy && (
        <span
          aria-hidden
          className="size-3.5 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory"
        />
      )}
      {busy ? t("submitting") : label}
    </Button>
  );
}
