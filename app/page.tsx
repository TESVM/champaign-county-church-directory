import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPinned, Music2, Search, ShieldCheck, Smartphone } from "lucide-react";
import { HeroSearch } from "@/components/directory/hero-search";
import { CityCard } from "@/components/directory/city-card";
import { ClaimSteps } from "@/components/directory/claim-steps";
import { ChurchOfTheWeek } from "@/components/directory/church-of-the-week";
import { FeaturedChurches } from "@/components/directory/featured-churches";
import { PinnedChurchSpotlight } from "@/components/directory/pinned-church-spotlight";
import { RecentlyUpdated } from "@/components/directory/recently-updated";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { getHomepageData } from "@/lib/services/churches";
import { siteUrl, SITE_ALTERNATE_NAME, SITE_NAME } from "@/lib/site";
import { musicianDirectoryUrl } from "@/lib/utils";

const featureItems = [
  {
    title: "Find a service that fits",
    description: "Filter by day and time of service, city, denomination, language, accessibility, children’s programs, and livestream.",
    icon: Search
  },
  {
    title: "Know how current a listing is",
    description: "Each listing says whether it was checked against a public source or confirmed by the church itself, and when.",
    icon: ShieldCheck
  },
  {
    title: "Plan your first visit",
    description: "Churches can share parking, accessibility, children’s check-in, and what to expect on Sunday.",
    icon: Smartphone
  }
];

const quickLinks = [
  {
    title: "Explore the map",
    description: "See every church on a map, filter by service time or ministry, and sort by what is near you.",
    href: "/map"
  },
  {
    title: "Worship Live & Next",
    description: "Churches streaming now, the next services across the county, and recent services online.",
    href: "/live"
  },
  {
    title: "Campus Faith",
    description: "Campus ministries, student-friendly churches, and student events for UIUC, Parkland, and other students.",
    href: "/campus"
  },
  {
    title: "Browse churches",
    description: "Open the full directory and scan church listings side by side.",
    href: "/directory"
  },
  {
    title: "Browse by city",
    description: "Start with Champaign, Urbana, Savoy, Mahomet, and nearby communities.",
    href: "/cities"
  },
  {
    title: "Community help",
    description: "Food pantries, meals, clothing, and support groups run by local churches.",
    href: "/resources"
  },
  {
    title: "Events calendar",
    description: "Upcoming events at churches across the county, with calendar downloads.",
    href: "/events"
  },
  {
    title: "Church Collaboration Board",
    description: "Volunteer needs, shared space, musicians, and partnerships between local churches.",
    href: "/collaborate"
  },
  {
    title: "Find musicians",
    description: "Open the companion musician directory for worship and event needs.",
    href: musicianDirectoryUrl("/")
  }
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const home = await getHomepageData();
  const cities = [...home.cities].sort((a, b) => b.churchCount - a.churchCount).slice(0, 6);
  const churchOfTheWeek = home.churchOfTheWeek;
  const pinnedChurch = home.pinned;
  const featuredChurches = home.featured;
  const recentlyUpdated = home.recentlyUpdated;

  return (
    <div className="pb-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          alternateName: SITE_ALTERNATE_NAME,
          url: siteUrl(),
          logo: `${siteUrl()}/icon.png`,
          areaServed: { "@type": "AdministrativeArea", name: "Champaign County, Illinois" }
        }}
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">Champaign County, Illinois</p>
          <h1 className="mt-5 font-display text-5xl leading-tight text-ink sm:text-6xl">
            Find churches by city, service style, ministries, and pastoral leadership.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
            A clean, searchable directory for residents, students, families, and visitors looking for a church home across Champaign County.
          </p>
          <HeroSearch />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/directory">
                Browse Churches
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/map">
                <MapPinned className="mr-2 h-4 w-4" />
                Explore the Map
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={musicianDirectoryUrl("/")} target="_blank" rel="noreferrer">
                <Music2 className="mr-2 h-4 w-4" />
                Need Musicians?
              </a>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              [String(home.totalChurches), "Church listings across the county"],
              [String(home.cities.length), "Communities with listed churches"],
              ["Dated", "Every listing shows when it was last checked"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-[24px] border border-white/80 bg-white/80 p-5 shadow-card">
                <p className="text-2xl font-semibold text-ink">{value}</p>
                <p className="mt-2 text-sm leading-7 text-stone-600">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section-strong rounded-[36px] border border-white/70 p-6 shadow-soft sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">Why this directory works</p>
          <div className="mt-6 space-y-4">
            {featureItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[24px] border border-white/70 bg-white/75 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-700 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-2xl text-ink">{item.title}</h2>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="church-quick-links-heading" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-white/70 bg-white/85 p-6 shadow-card sm:p-8">
          <h2 id="church-quick-links-heading" className="font-display text-3xl text-ink">
            Quick paths
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {quickLinks.map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/80 bg-brand-50/60 p-5">
                <h3 className="font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-stone-700">{item.description}</p>
                {item.href.startsWith("http") ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-brand-900 underline-offset-4 hover:underline focus-ring">
                    Open link
                  </a>
                ) : (
                  <Link href={item.href} className="mt-4 inline-flex text-sm font-semibold text-brand-900 underline-offset-4 hover:underline focus-ring">
                    Open link
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="church-leaders-heading" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-brand-100 bg-brand-50 p-6 sm:p-8">
          <h2 id="church-leaders-heading" className="font-display text-3xl text-ink">Is your church listed here? Claim it free.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-700">
            Your church knows its own details best. Claim your listing, sign in, and keep it right for the people looking for you.
          </p>
          <div className="mt-6">
            <ClaimSteps />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/claim">Claim your church</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/login">Church sign in</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/church-resources">See the steps with pictures</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/for-churches">Compare free and Enhanced</Link>
            </Button>
          </div>
        </div>
      </section>

      {pinnedChurch ? (
        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <PinnedChurchSpotlight church={pinnedChurch} />
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse by City"
          title="Start with the community you know"
          description="Explore churches in Champaign, Urbana, Savoy, Mahomet, Rantoul, and other Champaign County communities."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cities.map((city) => (
            <CityCard key={city.slug} {...city} />
          ))}
        </div>
      </section>

      {churchOfTheWeek ? (
        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <ChurchOfTheWeek church={churchOfTheWeek} />
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FeaturedChurches churches={featuredChurches} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Recently Updated"
          title="Freshly reviewed listings"
          description="A quick look at church records that were updated most recently."
        />
        <div className="mt-10">
          <RecentlyUpdated churches={recentlyUpdated} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-[36px] bg-[linear-gradient(135deg,#12363e,#1f5f63_55%,#8f4529)] px-8 py-10 text-white shadow-soft sm:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/90">Music Ministry</p>
            <h2 className="mt-4 font-display text-4xl">Need a worship musician or vocalist for your church?</h2>
            <p className="mt-4 text-lg leading-8 text-white/90">
              We now run a separate musician directory for churches, pastors, worship leaders, and event planners who need dependable local talent.
            </p>
          </div>
          <div className="mt-8">
            <Button asChild variant="secondary">
              <a href={musicianDirectoryUrl("/")} target="_blank" rel="noreferrer">
                Visit the Musician Directory
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
