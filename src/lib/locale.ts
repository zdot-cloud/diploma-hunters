import "server-only";
import { cache } from "react";
import type { Locale } from "./i18n";

export const getLocale = cache(async (): Promise<Locale> => {
  return "bn";
});
