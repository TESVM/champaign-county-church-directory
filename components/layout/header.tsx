import Link from "next/link";
import Image from "next/image";
import { Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getActor } from "@/lib/auth";
import { musicianDirectoryUrl } from "@/lib/utils";

const nav = [
  { href: "/directory", label: "Directory" },
  { href: "/map", label: "Explore the Map" },
  { href: "/campus", label: "Campus Faith" },
  { href: "/live", label: "Live & Next" },
  { href: "/find-a-service", label: "Find a Service" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Community Help" },
  { href: "/church-resources", label: "How to Claim" },
  { href: "/saved", label: "Saved" }
];
const mobileOnly = [
  { href: "/collaborate", label: "Collaboration Board" },
  { href: "/cities", label: "Cities" }
];

export async function Header() {
  const actor = await getActor();
  const signedIn = actor.kind === "user";
  const account = signedIn
    ? { href: actor.staffRole ? "/admin" : "/dashboard", label: actor.staffRole ? "Admin" : "My church" }
    : { href: "/login", label: "Church sign in" };

  const churchLink = signedIn ? { href: "/for-churches", label: "For churches" } : { href: "/claim", label: "Claim your church" };

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 min-[1460px]:max-w-[1460px] min-[1460px]:gap-4">
        <Link href="/" className="shrink-0 rounded-xl focus-ring">
          <Image src="/brand/logo.png" alt="Champaign County Churches home" width={465} height={128} priority className="h-11 w-auto sm:h-12 min-[1460px]:h-14" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-2.5 xl:flex min-[1460px]:gap-4">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-[13px] font-medium text-stone-700 min-[1460px]:text-sm hover:text-brand-900 focus-ring">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 xl:flex min-[1460px]:gap-2">
          <Button asChild variant="ghost" className="whitespace-nowrap px-3 min-[1460px]:px-5">
            <Link href={churchLink.href}>{churchLink.label}</Link>
          </Button>
          <Button asChild variant="secondary" className="whitespace-nowrap px-4 min-[1460px]:px-5">
            <Link href={account.href}>{account.label}</Link>
          </Button>
        </div>

        <details className="xl:hidden">
          <summary className="focus-ring flex min-h-[44px] cursor-pointer list-none items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink">
            Menu
          </summary>
          <div className="absolute right-4 top-[68px] max-h-[80vh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-[24px] border border-line bg-white p-4 shadow-soft">
            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {[...nav, ...mobileOnly, ...(signedIn ? [] : [churchLink]), account, { href: "/for-churches", label: "Church plans" }, { href: "/submit", label: "Submit a church" }].map((item) => (
                <Link key={item.href + item.label} href={item.href} className="rounded-2xl px-4 py-3 text-sm font-medium text-stone-700 hover:bg-brand-50 focus-ring">
                  {item.label}
                </Link>
              ))}
              <a href={musicianDirectoryUrl("/")} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-stone-700 hover:bg-brand-50 focus-ring">
                <Music2 className="h-4 w-4" aria-hidden="true" /> Find musicians
              </a>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
