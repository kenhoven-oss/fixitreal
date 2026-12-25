import { networxConfig } from "./networx.ts";
import type { NetworxConfig } from "./networx.ts";
import { resolveNetworxFormId } from "./networx-forms.ts";
import type { NetworxFormKey } from "./networx-forms.ts";

/**
 * Job choices in the homepage quote box (src/components/leadgen/HomeQuoteBox.tsx).
 * `formKey` picks the category form in NETWORX_FORM_IDS; undefined means the
 * default form.
 */
export type HomeQuoteJobValue = "water" | "electrical" | "drywall" | "other";

export type HomeQuoteJob = {
  value: HomeQuoteJobValue;
  label: string;
  formKey: NetworxFormKey | undefined;
};

export const HOME_QUOTE_JOBS: readonly HomeQuoteJob[] = [
  { value: "water", label: "Plumbing, a leak, water damage or mold", formKey: "water" },
  { value: "electrical", label: "Electrical work", formKey: "electrical" },
  { value: "drywall", label: "Drywall repair", formKey: "drywall" },
  { value: "other", label: "Something else", formKey: undefined },
];

/** The chosen job's value. No selection behaves as "other". */
export function homeQuoteJobValue(selected: string): HomeQuoteJobValue {
  return HOME_QUOTE_JOBS.find((job) => job.value === selected)?.value ?? "other";
}

/** Networx form ID for a selection, or null when the form is off. */
export function homeQuoteFormId(selected: string, config: NetworxConfig = networxConfig): string | null {
  const value = homeQuoteJobValue(selected);
  return resolveNetworxFormId(HOME_QUOTE_JOBS.find((job) => job.value === value)?.formKey, config);
}
