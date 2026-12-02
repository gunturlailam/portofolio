"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { Languages } from "lucide-react";
import { useRouter, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default function LanguageSwitcher({
  variant = "compact",
}: {
  variant?: "compact" | "pill";
}) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (newLocale: Locale) => {
    if (newLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  if (variant === "pill") {
    return (
      <div
        role="group"
        aria-label={
          locale === "id" ? "Pilih bahasa" : "Choose language"
        }
        className="inline-flex items-center rounded-xl bg-slate-100 p-1 dark:bg-white/5"
      >
        {(["id", "en"] as const).map((loc) => {
          const active = locale === loc;
          return (
            <button
              key={loc}
              type="button"
              disabled={isPending}
              onClick={() => switchLocale(loc)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
                active
                  ? "bg-white text-primary shadow-sm dark:bg-primary dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
              title={
                loc === "id" ? "Bahasa Indonesia" : "English"
              }
            >
              {loc}
            </button>
          );
        })}
      </div>
    );
  }

  const nextLocale: Locale = locale === "id" ? "en" : "id";

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => switchLocale(nextLocale)}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-gray-200 bg-white/60 px-3 text-xs font-bold text-gray-700 transition-all hover:scale-105 hover:border-primary/50 hover:text-primary disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
      aria-label={
        locale === "id"
          ? "Switch to English"
          : "Ganti ke Bahasa Indonesia"
      }
      title={
        locale === "id"
          ? "Switch to English"
          : "Ganti ke Bahasa Indonesia"
      }
    >
      <Languages className="h-3.5 w-3.5 text-primary" />
      <span className="uppercase">{locale}</span>
    </button>
  );
}
