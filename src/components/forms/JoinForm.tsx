"use client";

import { useLocale, useTranslations } from "next-intl";
import { pick } from "@/lib/i18n";
import { joinSchema, yearOptions } from "@/lib/validation";
import type { Locale } from "@/i18n/routing";
import type { LocalizedString } from "@/lib/types";
import {
  Checkbox,
  FormField,
  Input,
  Select,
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

/** Membership form. Interests are the five commissions. */
export function JoinForm({
  commissions,
  afterSuccess,
}: {
  commissions: { slug: string; name: LocalizedString }[];
  afterSuccess?: React.ReactNode;
}) {
  const t = useTranslations("forms");
  const locale = useLocale() as Locale;
  const { formRef, onSubmit, err, hasErrors, status, reset } = useDemoForm(
    joinSchema,
    ["interests"],
  );

  if (status === "done")
    return <DemoSuccess onReset={reset} extra={afterSuccess} />;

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
          id="join-name"
          label={t("fields.name")}
          required
          error={err("name")}
        >
          <Input
            id="join-name"
            name="name"
            autoComplete="name"
            required
            invalid={!!err("name")}
            aria-describedby={describedBy("join-name", false, !!err("name"))}
          />
        </FormField>
        <FormField
          id="join-email"
          label={t("fields.email")}
          help={t("fields.emailHelp")}
          required
          error={err("email")}
        >
          <Input
            id="join-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            invalid={!!err("email")}
            aria-describedby={describedBy("join-email", true, !!err("email"))}
          />
        </FormField>
      </div>
      <FormField
        id="join-faculty"
        label={t("fields.faculty")}
        help={t("fields.facultyHelp")}
        required
        error={err("faculty")}
      >
        <Input
          id="join-faculty"
          name="faculty"
          required
          invalid={!!err("faculty")}
          aria-describedby={describedBy("join-faculty", true, !!err("faculty"))}
        />
      </FormField>
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          id="join-year"
          label={t("fields.year")}
          required
          error={err("year")}
        >
          <Select
            id="join-year"
            name="year"
            defaultValue=""
            required
            invalid={!!err("year")}
            aria-describedby={describedBy("join-year", false, !!err("year"))}
          >
            <option value="" disabled>
              {t("select")}
            </option>
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {t(`years.${y}`)}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField
          id="join-country"
          label={t("fields.country")}
          help={t("fields.countryHelp")}
          required
          error={err("country")}
        >
          <Input
            id="join-country"
            name="country"
            autoComplete="country-name"
            required
            invalid={!!err("country")}
            aria-describedby={describedBy(
              "join-country",
              true,
              !!err("country"),
            )}
          />
        </FormField>
      </div>

      <fieldset
        aria-describedby={describedBy(
          "join-interests",
          true,
          !!err("interests"),
        )}
        className="flex flex-col gap-3"
      >
        <legend className="mb-1.5 font-sans text-sm font-semibold text-navy">
          {t("fields.interests")}
          <span aria-hidden className="ml-1">
            *
          </span>
        </legend>
        <p
          id="join-interests-help"
          className="-mt-1 font-sans text-[0.8125rem] text-ink/75"
        >
          {t("fields.interestsHelp")}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {commissions.map((c) => (
            <Checkbox
              key={c.slug}
              id={`join-int-${c.slug}`}
              name="interests"
              value={c.slug}
              label={pick(c.name, locale)}
              invalid={!!err("interests")}
            />
          ))}
        </div>
        {err("interests") && (
          <p
            id="join-interests-error"
            className="font-sans text-[0.8125rem] font-medium text-error"
          >
            {err("interests")}
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-1.5 border-t border-navy/10 pt-6">
        <Checkbox
          id="join-consent"
          name="consent"
          label={t("fields.consent")}
          invalid={!!err("consent")}
          aria-describedby={describedBy(
            "join-consent",
            false,
            !!err("consent"),
          )}
        />
        {err("consent") && (
          <p
            id="join-consent-error"
            className="pl-8 font-sans text-[0.8125rem] font-medium text-error"
          >
            {err("consent")}
          </p>
        )}
      </div>
      <Honeypot />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton status={status} label={t("submitJoin")} />
      </div>
      <PrivacyLine />
    </form>
  );
}
