import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import findChurch from "@/public/guide/1-find-church.webp";
import aboutYou from "@/public/guide/2-about-you.webp";
import confirm from "@/public/guide/3-confirm.webp";
import approvalEmail from "@/public/guide/4-email.webp";
import signIn from "@/public/guide/5-sign-in.webp";
import dashboard from "@/public/guide/6-dashboard.webp";

export const metadata: Metadata = {
  title: "Resources for Churches: How to Claim Your Church",
  description: "A step-by-step picture guide for church leaders: claim your free listing, sign in by email, and keep your church’s details up to date.",
  alternates: { canonical: "/church-resources" }
};

type Step = {
  title: string;
  body: string;
  /** Match the numbered markers drawn on the picture. */
  points: string[];
  image: StaticImageData;
  alt: string;
};

// Pictures are real screens of this site, taken with example details.
// Retake them when the claim form, sign-in page, or church dashboard changes.
const STEPS: Step[] = [
  {
    title: "Find your church",
    body: "Search the directory and open your church’s page. Look for the box that asks “Is this your church?”",
    points: ["Choose “Claim this church.”"],
    image: findChurch,
    alt: "A church page with the “Is this your church?” box. Marker 1 is on the “Claim this church” button."
  },
  {
    title: "Tell us who you are",
    body: "The form opens with your church already chosen.",
    points: [
      "Check that this is your church.",
      "Type your name.",
      "Type your email. You will use this same address to sign in.",
      "Type your role, such as pastor or office administrator."
    ],
    image: aboutYou,
    alt: "The top of the claim form. Markers 1 to 4 are on the church, your name, your email, and your role."
  },
  {
    title: "Help us confirm it is you, then send",
    body: "This protects your church. We check every claim before giving anyone access.",
    points: [
      "Pick how we should verify you.",
      "Write one sentence, such as “I am on the staff page of our website.”",
      "Choose “Claim this church” to send it."
    ],
    image: confirm,
    alt: "The bottom of the claim form. Markers 1 to 3 are on how to verify you, your sentence, and the “Claim this church” button."
  },
  {
    title: "Watch for our email",
    body: "We email you right away to say we have your request. A person then reviews it and replies within 1 to 2 business days. We may call your church to confirm.",
    points: ["When you are approved, open the link in the email."],
    image: approvalEmail,
    alt: "An example approval email. Marker 1 is on the sign-in link."
  },
  {
    title: "Sign in with your email",
    body: "There is no password. We send a new sign-in link each time you ask for one. Each link works once and lasts 15 minutes.",
    points: ["Type the same email you used on the claim form.", "Choose “Email me a sign-in link,” then open the link we send you."],
    image: signIn,
    alt: "The church sign-in page. Marker 1 is on the email address box and marker 2 is on the “Email me a sign-in link” button."
  },
  {
    title: "Update your church",
    body: "Your church’s page opens with what to do next. When you finish a change, save it and it shows on your public listing.",
    points: ["Choose “Do this now” for the next thing to finish.", "Or choose what you want to change, such as service times."],
    image: dashboard,
    alt: "The church dashboard. Marker 1 is on the “Do this now” button and marker 2 is on “Service times,” the first of six things you can update for free."
  }
];

const linkClass = "font-semibold text-brand-900 underline underline-offset-4";

const QUESTIONS: Array<{ q: string; a: React.ReactNode }> = [
  {
    q: "Does it cost anything?",
    a: <>No. Claiming and updating your listing are free, and no card is needed. A paid plan with extra tools is optional. <Link href="/for-churches" className={linkClass}>Compare free and Enhanced</Link>.</>
  },
  {
    q: "What if my church is not listed?",
    a: <><Link href="/submit" className={linkClass}>Submit your church</Link> first. After it is added to the directory, you can claim it.</>
  },
  {
    q: "What if I only need one thing fixed?",
    a: <>You do not have to claim your church. Open its page and choose “Just send a correction.”</>
  },
  {
    q: "What if I do not get an email?",
    a: <>Check your spam or junk folder, and make sure you are looking in the inbox you used on the form. If it has been more than 2 business days, <Link href="/contact" className={linkClass}>send us a message</Link>.</>
  },
  {
    q: "Can someone else at my church help?",
    a: <>Yes. After you are approved, you can invite a colleague from your church’s dashboard.</>
  }
];

export default function ChurchResourcesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Resources for churches"
        title="How to claim your church"
        description="Follow these six steps to manage your church’s free listing. The numbers on each picture show you where to tap."
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/directory">Find your church</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/login">Already approved? Sign in</Link>
        </Button>
      </div>

      <ol className="mt-10 space-y-8">
        {STEPS.map((step, i) => (
          <li key={step.title} className="grid items-center gap-6 rounded-[28px] border border-line bg-white p-5 shadow-card sm:p-8 md:grid-cols-[1fr_340px] md:gap-10">
            <div className="md:self-start md:pt-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Step {i + 1} of {STEPS.length}</p>
              <h2 className="mt-2 font-display text-3xl text-ink">{step.title}</h2>
              <p className="mt-3 leading-7 text-stone-700">{step.body}</p>
              <ol className="mt-5 space-y-3">
                {step.points.map((point, n) => (
                  <li key={point} className="flex gap-3 leading-7 text-ink">
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#b4431f] text-sm font-bold text-white">{n + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>
            <Image
              src={step.image}
              alt={step.alt}
              sizes="(min-width: 768px) 340px, 400px"
              quality={90}
              priority={i === 0}
              className="mx-auto h-auto w-full max-w-[400px] rounded-[20px] border border-line shadow-soft"
            />
          </li>
        ))}
      </ol>

      <section aria-labelledby="ready-heading" className="mt-10 rounded-[28px] bg-brand-900 p-6 text-white sm:p-8">
        <h2 id="ready-heading" className="font-display text-3xl">Ready to start?</h2>
        <p className="mt-2 text-white/85">It takes a few minutes, and it is free.</p>
        <Link href="/claim" className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-sm font-semibold text-brand-900 focus-ring">
          Claim your church
        </Link>
      </section>

      <section aria-labelledby="questions-heading" className="mt-12">
        <h2 id="questions-heading" className="font-display text-3xl text-ink">Common questions</h2>
        <dl className="mt-5 grid gap-4 md:grid-cols-2">
          {QUESTIONS.map((item) => (
            <div key={item.q} className="rounded-[20px] border border-line bg-white p-5">
              <dt className="font-semibold text-ink">{item.q}</dt>
              <dd className="mt-2 text-sm leading-6 text-stone-700">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
