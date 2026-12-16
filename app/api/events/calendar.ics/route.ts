import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { buildCalendar } from "@/lib/ics";
import { listUpcomingEvents } from "@/lib/services/engagement";
import { siteUrl } from "@/lib/site";

/** Subscribable county-wide calendar (optionally one city). */
export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city") || undefined;
  const occurrences = await listUpcomingEvents({ citySlug: city, days: 180 });
  const ids = [...new Set(occurrences.map((o) => o.eventId))];
  const prisma = await db();
  const events = await prisma.event.findMany({ where: { id: { in: ids } }, include: { church: { select: { slug: true, name: true, address1: true, city: true, state: true } }, cityRecord: { select: { name: true, state: true } } } });
  const body = buildCalendar(
    events.map((e) => {
      const hostName = e.church?.name ?? e.hostName ?? "Community event";
      return {
        ...e,
        location:
          e.location ??
          (e.church ? [e.church.name, e.church.address1, e.church.city, e.church.state] : [hostName, e.cityRecord?.name, e.cityRecord?.state]).filter(Boolean).join(", "),
        url: e.church ? `${siteUrl()}/churches/${e.church.slug}` : (e.hostUrl ?? `${siteUrl()}/events`),
        description: [e.description, `Hosted by ${hostName}`].filter(Boolean).join("\n\n")
      };
    }),
    new URL(siteUrl()).host,
    city ? `Church events — ${city}` : "Champaign County church events"
  );
  return new NextResponse(body, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="champaign-county-church-events.ics"', "Cache-Control": "public, max-age=900" }
  });
}
