import type { Metadata } from "next";
import Link from "next/link";
import { ClaimSteps } from "@/components/directory/claim-steps";
import { ClaimForm } from "@/components/forms/claim-form";
import { FormShell } from "@/components/forms/form-shell";
import { listChurchOptions } from "@/lib/services/churches";

export const metadata: Metadata = {
  title: "Claim Your Church",
  description: "Church leaders can claim their listing in the Champaign County Church Directory for free and keep it up to date.",
  alternates: { canonical: "/claim" }
};

export default async function ClaimPage({ searchParams }: { searchParams: Promise<{ church?: string }> }) {
  const { church } = await searchParams;
  const churches = await listChurchOptions();
  const selected = churches.find((c) => c.slug === church);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <FormShell
        title={selected ? `Claim ${selected.name}` : "Claim your church’s listing"}
        description="For pastors, church staff, and volunteers the church has authorized. Claiming and updating your listing are free. No card is needed."
      >
        <ClaimSteps />
        <p className="mb-8 mt-5 text-sm leading-6 text-stone-700">
          Want help? <Link href="/church-resources" className="font-semibold text-brand-900 underline underline-offset-4">See each step with pictures</Link>.{" "}
          Already approved? <Link href="/login" className="font-semibold text-brand-900 underline underline-offset-4">Sign in to update your church</Link>.
          {selected ? (
            <>
              {" "}Only need one thing fixed?{" "}
              <a href={`/churches/${selected.slug}#report-form`} className="font-semibold text-brand-900 underline underline-offset-4">Send a correction</a> instead.
            </>
          ) : null}
        </p>
        <ClaimForm churches={churches} churchSlug={selected?.slug} />
      </FormShell>
    </div>
  );
}
