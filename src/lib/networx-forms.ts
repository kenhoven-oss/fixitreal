import { networxEffectiveFormId } from "./networx.ts";
import type { NetworxConfig } from "./networx.ts";

/**
 * Category-specific Networx forms, chosen per article with the front-matter
 * field `networxForm`. Each form lists only the task categories that fit the
 * page, so a visitor cannot pick a task no local contractor buys.
 *
 * The values are the numeric "aff_to_form_id" Networx issues for each form
 * (public: they appear in the embed URL). `null` means the form does not exist
 * yet, and the page keeps the default form, NEXT_PUBLIC_NETWORX_FORM_ID.
 */
export type NetworxFormKey = "water" | "electrical" | "drywall";

export const NETWORX_FORM_IDS: Record<NetworxFormKey, string | null> = {
  water: null,
  electrical: null,
  drywall: null,
};

/**
 * Form ID for an article: its category form, else the default form. Returns
 * null whenever the Networx form is off, so a category ID on its own can never
 * switch a form on.
 */
export function resolveNetworxFormId(
  key: NetworxFormKey | undefined,
  config: NetworxConfig,
  ids: Record<NetworxFormKey, string | null> = NETWORX_FORM_IDS
): string | null {
  if (!config.formEnabled) return null;
  return networxEffectiveFormId(config, key ? ids[key] : null);
}
