"use client";

import { useTranslations } from "next-intl";
import { orgTypeOptions, partnerSchema } from "@/lib/validation";
import {
  Checkbox,
  FormField,
  Input,
  Select,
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

export function PartnerForm() {
  const t = useTranslations("forms");
  const { formRef, onSubmit, err, hasErrors, status, reset } =
    useDemoForm(partnerSchema);

  if (status === "done") return <DemoSuccess onReset={reset} />;

  const field = (
    name: string,
    label: string,
    opts: {
      help?: string;
      required?: boolean;
      type?: string;
      autoComplete?: string;
    } = {},
  ) => {
    const id = `partner-${name}`;
    const { help, required = true, type = "text", autoComplete } = opts;
    return (
      <FormField
        id={id}
        label={label}
        help={help}
        required={required}
        optionalLabel={t("optional")}
        error={err(name)}
      >
        <Input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          invalid={!!err(name)}
          aria-describedby={describedBy(id, !!help, !!err(name))}
        />
      </FormField>
    );
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative flex flex-col gap-6"
    >
      <ErrorSummary show={hasErrors} />
      <div className="grid gap-6 sm:grid-cols-2">
        {field("organisation", t("fields.organisation"), {
          autoComplete: "organization",
        })}
        <FormField
          id="partner-orgType"
          label={t("fields.orgType")}
          required
          error={err("orgType")}
        >
          <Select
            id="partner-orgType"
            name="orgType"
            defaultValue=""
            required
            invalid={!!err("orgType")}
            aria-describedby={describedBy(
              "partner-orgType",
              false,
              !!err("orgType"),
            )}
          >
            <option value="" disabled>
              {t("select")}
            </option>
            {orgTypeOptions.map((o) => (
              <option key={o} value={o}>
                {t(`orgTypes.${o}`)}
              </option>
            ))}
          </Select>
        </FormField>
        {field("contactPerson", t("fields.contactPerson"), {
          autoComplete: "name",
        })}
        {field("role", t("fields.role"), {
          help: t("fields.roleHelp"),
          autoComplete: "organization-title",
        })}
        {field("email", t("fields.email"), {
          type: "email",
          autoComplete: "email",
        })}
        {field("phone", t("fields.phone"), {
          type: "tel",
          required: false,
          autoComplete: "tel",
        })}
      </div>
      <FormField
        id="partner-proposal"
        label={t("fields.proposal")}
        help={t("fields.proposalHelp")}
        required
        error={err("proposal")}
      >
        <Textarea
          id="partner-proposal"
          name="proposal"
          required
          invalid={!!err("proposal")}
          aria-describedby={describedBy(
            "partner-proposal",
            true,
            !!err("proposal"),
          )}
        />
      </FormField>
      <div className="flex flex-col gap-1.5 border-t border-navy/10 pt-6">
        <Checkbox
          id="partner-consent"
          name="consent"
          label={t("fields.consent")}
          invalid={!!err("consent")}
          aria-describedby={describedBy(
            "partner-consent",
            false,
            !!err("consent"),
          )}
        />
        {err("consent") && (
          <p
            id="partner-consent-error"
            className="pl-8 font-sans text-[0.8125rem] font-medium text-error"
          >
            {err("consent")}
          </p>
        )}
      </div>
      <Honeypot />
      <div>
        <SubmitButton status={status} label={t("submitPartner")} />
      </div>
      <PrivacyLine />
    </form>
  );
}
