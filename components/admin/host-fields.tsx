import { SelectField, TextField } from "@/components/ui/field";

type Option = { slug: string; name: string; city?: string | null };

/**
 * Who runs the program or event: a church already in the directory, or any
 * other local organization (food bank, library, nonprofit) typed by name.
 */
export function HostFields({ churches, cities, orgExtra }: { churches: Option[]; cities: Option[]; orgExtra?: React.ReactNode }) {
  return (
    <fieldset className="space-y-4 rounded-2xl border border-line p-4">
      <legend className="px-1 text-sm font-medium text-stone-800">Who runs it</legend>
      <SelectField
        name="churchSlug"
        label="A church in the directory"
        defaultValue=""
        options={[{ value: "", label: "Not a listed church — use the organization below" }, ...churches.map((c) => ({ value: c.slug, label: c.city ? `${c.name} (${c.city})` : c.name }))]}
      />
      <p className="text-sm text-stone-600">…or, for any other local group:</p>
      <TextField name="hostName" label="Organization name" placeholder="Eastern Illinois Foodbank" hint="Leave blank when you chose a church above." />
      <SelectField name="citySlug" label="City" defaultValue="" options={[{ value: "", label: "Choose a city (organizations only)" }, ...cities.map((c) => ({ value: c.slug, label: c.name }))]} />
      {orgExtra}
    </fieldset>
  );
}
