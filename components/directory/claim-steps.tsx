const STEPS = [
  { title: "Claim your church", body: "Pick your church and tell us who you are. It takes a few minutes, and it is free." },
  { title: "Get your sign-in link", body: "We confirm you are with the church and reply within 1 to 2 business days. Then you sign in by email. There is no password." },
  { title: "Keep it up to date", body: "Change service times, contact details, your pastor, and visitor information yourself, any time." }
];

/** The three steps from finding a listing to managing it. One source, so every page says the same thing. */
export function ClaimSteps() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {STEPS.map((step, i) => (
        <li key={step.title} className="rounded-[20px] border border-line bg-white p-5 text-ink">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-sm font-semibold text-white">{i + 1}</span>
          <p className="mt-3 font-semibold">{step.title}</p>
          <p className="mt-1 text-sm leading-6 text-stone-700">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
