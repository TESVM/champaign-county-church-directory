import Link from "next/link";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ENHANCED_ANNUAL_PRICE_DOLLARS, ENHANCED_FEATURES, ENHANCED_PRICE_DOLLARS } from "@/lib/plans";

/** What the paid plan adds, shown on a free church's overview. Never blocks free updates. */
export function UpgradeCard({ slug, canManage, annual }: { slug: string; canManage: boolean; annual: boolean }) {
  return (
    <Card className="border-brand-300 p-6 lg:col-span-2">
      <h2 className="font-display text-2xl">Want to do more? Add the Enhanced Church Profile</h2>
      <p className="mt-1 text-sm leading-6 text-stone-700">
        Optional: ${ENHANCED_PRICE_DOLLARS} a month{annual ? `, or $${ENHANCED_ANNUAL_PRICE_DOLLARS} a year (one month free)` : ""}. Cancel any time. Your free listing and everything you update stay free.
      </p>
      <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {ENHANCED_FEATURES.map((f) => (
          <li key={f.key} className="flex gap-2 text-sm text-stone-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
            {f.label}
          </li>
        ))}
      </ul>
      {canManage ? (
        <Link href={`/dashboard/churches/${slug}/billing`} className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-brand-900 bg-white px-5 text-sm font-semibold text-brand-900 hover:bg-brand-50 focus-ring">
          See details and upgrade
        </Link>
      ) : (
        <p className="mt-4 text-sm text-stone-600">Only your listing’s owner can upgrade. Ask them to open Plan &amp; billing.</p>
      )}
    </Card>
  );
}
