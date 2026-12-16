import { FlashBanner } from "@/components/admin/flash-banner";
import Link from "next/link";
import {
  moderateResourceAction,
  removeResourceAction,
  saveCommunityResourceAction,
} from "@/app/actions";
import { HostFields } from "@/components/admin/host-fields";
import { StatusFilter } from "@/components/admin/status-filter";
import { ActionForm, SubmitButton } from "@/components/forms/action-form";
import { Card } from "@/components/ui/card";
import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { isAdmin } from "@/lib/actor";
import { requireReviewer } from "@/lib/auth-guards";
import { listChurchOptions, listCities } from "@/lib/services/churches";
import { RESOURCE_CATEGORIES, listResources } from "@/lib/services/engagement";

export default async function AdminResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; done?: string }>;
}) {
  const actor = await requireReviewer("/admin/resources");
  const params = await searchParams;
  const raw = params.status ?? "PENDING";
  const status = (
    ["PENDING", "APPROVED", "REJECTED", "ALL"].includes(raw) ? raw : "PENDING"
  ) as "PENDING" | "APPROVED" | "REJECTED" | "ALL";
  const [resources, churches, cities] = await Promise.all([
    listResources({ status }),
    listChurchOptions(),
    listCities({ includeEmpty: true }),
  ]);
  return (
    <div className="space-y-5">
      <h1 className="font-display text-4xl">Community programs</h1>
      <FlashBanner code={params.done} />

      {isAdmin(actor) ? (
        <Card className="p-5">
          <details>
            <summary className="cursor-pointer font-display text-2xl">
              Add a program you know of
            </summary>
            <p className="mt-2 text-sm text-stone-700">
              Food pantries, meals, clothing, support groups and other help open
              to the public, run by a listed church or any local organization.
              It is published on the{" "}
              <Link href="/resources" className="font-semibold underline">
                Community help
              </Link>{" "}
              page right away. Only list programs you can confirm, with the
              schedule as the host publishes it.
            </p>
            <div className="mt-4">
              <ActionForm
                action={saveCommunityResourceAction}
                resetOnSuccess
                fieldLabels={{
                  churchSlug: "Church",
                  hostName: "Organization name",
                  citySlug: "City",
                  url: "Link",
                }}
              >
                <HostFields
                  churches={churches}
                  cities={cities}
                  orgExtra={
                    <TextField
                      name="address"
                      label="Street address (organizations only)"
                      placeholder="123 Main St"
                    />
                  }
                />
                <SelectField
                  name="category"
                  label="Type"
                  required
                  defaultValue="FOOD_PANTRY"
                  options={RESOURCE_CATEGORIES.map((c) => ({
                    value: c.value,
                    label: c.label,
                  }))}
                />
                <TextField name="title" label="Program name" required />
                <TextAreaField
                  name="description"
                  label="What it offers"
                  required
                />
                <TextField
                  name="schedule"
                  label="When"
                  placeholder="Second Saturday, 9–11 AM"
                />
                <TextAreaField
                  name="eligibility"
                  label="Who can use it"
                  placeholder="Open to anyone in Champaign County"
                />
                <TextField name="contact" label="Contact (phone or email)" />
                <TextField
                  name="url"
                  label="Link for more information"
                  type="url"
                />
                <SubmitButton>Publish program</SubmitButton>
              </ActionForm>
            </div>
          </details>
        </Card>
      ) : null}

      <p className="text-sm text-stone-700">
        Check that the program is real, public, and described accurately
        (schedule, eligibility). Reject anything that is an advertisement or
        collects personal data.
      </p>
      <StatusFilter
        base="/admin/resources"
        current={status}
        options={[
          ["PENDING", "Pending"],
          ["APPROVED", "Published"],
          ["REJECTED", "Rejected"],
          ["ALL", "All"],
        ]}
      />
      {resources.length === 0 ? (
        <p className="text-sm text-stone-600">Nothing here.</p>
      ) : null}
      {resources.map((r) => (
        <Card key={r.id} className="p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
            {RESOURCE_CATEGORIES.find((c) => c.value === r.category)?.label} ·{" "}
            {r.status}
          </p>
          <h2 className="font-display text-xl">
            {r.title} —{" "}
            {r.church ? (
              <Link
                className="hover:underline"
                href={`/admin/churches/${r.church.slug}`}
              >
                {r.church.name}
              </Link>
            ) : (
              <span>
                {r.hostName}
                {r.cityRecord ? `, ${r.cityRecord.name}` : ""}
              </span>
            )}
          </h2>
          <p className="mt-2 text-sm">{r.description}</p>
          <p className="mt-1 text-sm text-stone-600">
            {[
              r.schedule && `When: ${r.schedule}`,
              r.eligibility && `Eligibility: ${r.eligibility}`,
              r.contact && `Contact: ${r.contact}`,
              r.address,
              r.url,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {r.status !== "APPROVED" || status === "ALL" ? (
            <div className="mt-3">
              <ActionForm action={moderateResourceAction}>
                <input type="hidden" name="id" value={r.id} />
                <TextField
                  name="note"
                  label="Note to the church (required to reject)"
                />
                <div className="flex flex-wrap gap-2">
                  <SubmitButton name="decision" value="APPROVED">
                    Publish
                  </SubmitButton>
                  <SubmitButton
                    name="decision"
                    value="REJECTED"
                    variant="danger"
                  >
                    Reject
                  </SubmitButton>
                </div>
              </ActionForm>
            </div>
          ) : isAdmin(actor) ? (
            <div className="mt-3">
              <ActionForm action={removeResourceAction}>
                <input type="hidden" name="resourceId" value={r.id} />
                <SubmitButton variant="secondary" pendingLabel="Removing…">
                  Remove from the site
                </SubmitButton>
              </ActionForm>
            </div>
          ) : null}
        </Card>
      ))}
    </div>
  );
}
