"use client";

import { useTranslations } from "next-intl";
import { contactSchema } from "@/lib/validation";
import {
  Checkbox,
  FormField,
  Input,
  Textarea,
  describedBy,
} from "@/components/ui/FormField";
import {
  DemoSuccess,
  ErrorSummary,
  Honeypot,
  PrivacyLine,
  SubmitButton,
  useDemoForm,
} from "./useDemoForm";

export function ContactForm() {
  const t = useTranslations("forms");
  const { formRef, onSubmit, err, hasErrors, status, reset } =
    useDemoForm(contactSchema);

  if (status === "done") return <DemoSuccess onReset={reset} />;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative flex flex-col gap-6"
    >
      <ErrorSummary show={hasErrors} />
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          id="contact-name"
          label={t("fields.name")}
          required
          error={err("name")}
        >
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            invalid={!!err("name")}
            aria-describedby={describedBy("contact-name", false, !!err("name"))}
          />
        </FormField>
        <FormField
          id="contact-email"
          label={t("fields.email")}
          help={t("fields.emailHelp")}
          required
          error={err("email")}
        >
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            invalid={!!err("email")}
            aria-describedby={describedBy(
              "contact-email",
              true,
              !!err("email"),
            )}
          />
        </FormField>
      </div>
      <FormField
        id="contact-subject"
        label={t("fields.subject")}
        required
        error={err("subject")}
      >
        <Input
          id="contact-subject"
          name="subject"
          required
          invalid={!!err("subject")}
          aria-describedby={describedBy(
            "contact-subject",
            false,
            !!err("subject"),
          )}
        />
      </FormField>
      <FormField
        id="contact-message"
        label={t("fields.message")}
        required
        error={err("message")}
      >
        <Textarea
          id="contact-message"
          name="message"
          required
          invalid={!!err("message")}
          aria-describedby={describedBy(
            "contact-message",
            false,
            !!err("message"),
          )}
        />
      </FormField>
      <div className="flex flex-col gap-1.5 border-t border-navy/10 pt-6">
        <Checkbox
          id="contact-consent"
          name="consent"
          label={t("fields.consent")}
          invalid={!!err("consent")}
          aria-describedby={describedBy(
            "contact-consent",
            false,
            !!err("consent"),
          )}
        />
        {err("consent") && (
          <p
            id="contact-consent-error"
            className="pl-8 font-sans text-[0.8125rem] font-medium text-error"
          >
            {err("consent")}
          </p>
        )}
      </div>
      <Honeypot />
      <div>
        <SubmitButton status={status} label={t("submit")} />
      </div>
      <PrivacyLine />
    </form>
  );
}
