import Link from "next/link";
import { cancelEventAction, saveCommunityEventAction } from "@/app/actions";
import { HostFields } from "@/components/admin/host-fields";
import { PhotoFileInput } from "@/components/dashboard/photo-file-input";
import { ActionForm, SubmitButton } from "@/components/forms/action-form";
import { Card } from "@/components/ui/card";
import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { requireAdmin } from "@/lib/auth-guards";
import { listChurchOptions, listCities } from "@/lib/services/churches";
import { listStaffPostedEvents } from "@/lib/services/engagement";
import { chicagoDateOf, displayTime } from "@/lib/time/chicago";

export default async function AdminEventsPage() {
  const actor = await requireAdmin("/admin/events");
  const [events, churches, cities] = await Promise.all([listStaffPostedEvents(actor), listChurchOptions(), listCities({ includeEmpty: true })]);
  const today = chicagoDateOf(new Date());
  return (
    <div className="space-y-5">
      <h1 className="font-display text-4xl">Community events</h1>
      <p className="text-sm text-stone-700">
        Post events you know of for a listed church or any local organization. They go straight onto the{" "}
        <Link href="/events" className="font-semibold underline">county events calendar</Link>, even when the church does not have an Enhanced profile. Only post events you can confirm.
      </p>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-6">
          <h2 className="font-display text-2xl">Add an event</h2>
          <p className="mt-1 text-sm text-stone-600">Times are Central Time; weekly events keep the same local time across daylight-saving changes.</p>
          <div className="mt-4">
            <ActionForm
              action={saveCommunityEventAction}
              resetOnSuccess
              fieldLabels={{ churchSlug: "Church", hostName: "Organization name", citySlug: "City", hostUrl: "Organization website", startDate: "Date", startTime: "Start time", endTime: "End time", recurrenceUntil: "Repeat until", registrationUrl: "Registration link", flyerFile: "Flyer image", flyerUrl: "Flyer link" }}
            >
              <HostFields churches={churches} cities={cities} orgExtra={<TextField name="hostUrl" label="Organization website (organizations only)" type="url" />} />
              <TextField name="title" label="Title" required />
              <div className="grid gap-4 sm:grid-cols-3">
                <TextField name="startDate" label="Date" type="date" required />
                <TextField name="startTime" label="Start time" type="time" hint="Leave blank for all day." />
                <TextField name="endTime" label="End time" type="time" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField name="recurrence" label="Repeats" defaultValue="NONE" options={[{ value: "NONE", label: "Does not repeat" }, { value: "WEEKLY", label: "Every week" }]} />
                <TextField name="recurrenceUntil" label="Repeat until (weekly only)" type="date" />
              </div>
              <TextField name="location" label="Location" hint="Leave blank to use the church address. For organizations, give the street address." />
              <TextAreaField name="description" label="Description" />
              <TextField name="registrationUrl" label="Registration link" type="url" />
              <fieldset className="space-y-3 rounded-2xl border border-line p-4">
                <legend className="px-1 text-sm font-medium text-stone-800">Flyer (optional)</legend>
                <PhotoFileInput name="flyerFile" label="Upload a flyer image (JPEG, PNG, or WebP, up to 4 MB)" />
                <TextField name="flyerUrl" label="…or paste a link to the flyer image (https)" type="url" />
              </fieldset>
              <SubmitButton>Publish event</SubmitButton>
            </ActionForm>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="font-display text-2xl">Events you’ve posted</h2>
          {events.length ? (
            <ul className="mt-4 space-y-3">
              {events.map((e) => {
                const past = (e.recurrence === "WEEKLY" ? (e.recurrenceUntil ?? e.startDate) : e.startDate) < today;
                return (
                  <li key={e.id} className="rounded-2xl border border-line p-4">
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-sm text-stone-700">{e.church ? e.church.name : [e.hostName, e.cityRecord?.name].filter(Boolean).join(", ")}</p>
                    <p className="text-sm text-stone-600">
                      {e.startDate}
                      {e.startTime ? ` · ${displayTime(e.startTime)}` : " · all day"}
                      {e.recurrence === "WEEKLY" ? ` · weekly until ${e.recurrenceUntil}` : ""} · {e.status === "CANCELLED" ? "Canceled" : past ? "Past" : "Published"}
                    </p>
                    {e.status === "PUBLISHED" && !past ? (
                      <div className="mt-2">
                        <ActionForm action={cancelEventAction}>
                          <input type="hidden" name="eventId" value={e.id} />
                          <SubmitButton variant="secondary" pendingLabel="Cancelling…">Cancel event</SubmitButton>
                        </ActionForm>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-stone-600">None yet.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
