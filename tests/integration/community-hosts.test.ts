import { beforeEach, describe, expect, it } from "vitest";
import { GET as eventIcsRoute } from "@/app/api/events/[id]/ics/route";
import { db } from "@/lib/db";
import { ForbiddenError, ValidationError } from "@/lib/errors";
import {
  cancelEvent,
  listResources,
  listStaffPostedEvents,
  listUpcomingEvents,
  removeResource,
  saveCommunityEvent,
  saveCommunityResource,
  saveEvent
} from "@/lib/services/engagement";
import { setComplimentary } from "@/lib/services/billing";
import { inviteTeamMember } from "@/lib/services/claims";
import { addDays, chicagoDateOf } from "@/lib/time/chicago";
import { actorFor, makeChurch, resetDatabase } from "./helpers";

const program = { category: "FOOD_PANTRY", title: "Weekday Food Pantry", description: "Groceries for anyone in the county who needs them.", schedule: "Tuesdays 1–3 PM" };

describe("Admin-posted community programs and events", () => {
  beforeEach(resetDatabase);

  it("lists a program for a non-church organization, published right away and searchable", async () => {
    const admin = await actorFor("admin@test.invalid", "ADMIN");
    const church = await makeChurch({ name: "Host Test Church" });
    const prisma = await db();
    const city = await prisma.city.findUniqueOrThrow({ where: { id: church.cityId } });

    await saveCommunityResource(admin, { ...program, hostName: "Test Community Food Bank", citySlug: city.slug, address: "1 Main St" });
    const [listed] = await listResources({ q: "food bank" });
    expect(listed).toMatchObject({ title: "Weekday Food Pantry", church: null, hostName: "Test Community Food Bank", address: "1 Main St", status: "APPROVED" });
    expect((await listResources({ citySlug: city.slug })).length).toBe(1);
    expect((await listResources({ citySlug: "nowhere" })).length).toBe(0);

    // A church host works too, and the two host kinds cannot be mixed.
    await saveCommunityResource(admin, { ...program, title: "Church Meal", category: "COMMUNITY_MEAL", churchSlug: church.slug });
    expect((await listResources({ churchId: church.id })).map((r) => r.title)).toEqual(["Church Meal"]);
    await expect(saveCommunityResource(admin, { ...program, churchSlug: church.slug, hostName: "Both" })).rejects.toBeInstanceOf(ValidationError);
    await expect(saveCommunityResource(admin, { ...program })).rejects.toBeInstanceOf(ValidationError);

    await removeResource(admin, listed.id);
    expect(await listResources({ q: "food bank" })).toEqual([]);
  });

  it("only the administrator can post or remove admin items", async () => {
    const admin = await actorFor("admin@test.invalid", "ADMIN");
    const church = await makeChurch({ name: "Free Listing Church" });
    const event = { hostName: "X", title: "Event", startDate: chicagoDateOf(new Date()) };
    for (const actor of [await actorFor("someone@test.invalid"), await actorFor("reviewer@test.invalid", "REVIEWER"), await actorFor("support@test.invalid", "SUPPORT")]) {
      await expect(saveCommunityResource(actor, { ...program, hostName: "X" })).rejects.toBeInstanceOf(ForbiddenError);
      await expect(saveCommunityEvent(actor, event)).rejects.toBeInstanceOf(ForbiddenError);
      await expect(listStaffPostedEvents(actor)).rejects.toBeInstanceOf(ForbiddenError);
    }
    await saveCommunityResource(admin, { ...program, hostName: "Org" });
    const [listed] = await listResources({ q: "Org" });
    await expect(removeResource(await actorFor("reviewer@test.invalid", "REVIEWER"), listed.id)).rejects.toBeInstanceOf(ForbiddenError);

    // Churches keep their own rules: a church on the free plan still cannot post events itself.
    await inviteTeamMember(admin, church.id, { email: "owner@church.test", role: "CHURCH_OWNER" });
    const owner = await actorFor("owner@church.test");
    await expect(saveEvent(owner, church.id, { title: "Own Event", startDate: chicagoDateOf(new Date()) })).rejects.toBeInstanceOf(ForbiddenError);
    await expect(saveCommunityEvent(owner, { churchSlug: church.slug, title: "Sneaky", startDate: chicagoDateOf(new Date()) })).rejects.toBeInstanceOf(ForbiddenError);
  });

  it("a paid (Enhanced) church still posts its own events", async () => {
    const admin = await actorFor("admin@test.invalid", "ADMIN");
    const church = await makeChurch({ name: "Paid Listing Church" });
    await setComplimentary(admin, church.id, { until: addDays(chicagoDateOf(new Date()), 60), reason: "Test" });
    await inviteTeamMember(admin, church.id, { email: "owner2@church.test", role: "CHURCH_OWNER" });
    const owner = await actorFor("owner2@church.test");
    await saveEvent(owner, church.id, { title: "Church Picnic", startDate: addDays(chicagoDateOf(new Date()), 2) });
    expect((await listUpcomingEvents({ days: 30 })).map((o) => o.title)).toEqual(["Church Picnic"]);
  });

  it("posts events for organizations and non-Enhanced churches to the public calendar", async () => {
    const admin = await actorFor("admin@test.invalid", "ADMIN");
    const church = await makeChurch({ name: "Basic Listing Church" });
    const start = addDays(chicagoDateOf(new Date()), 3);

    await saveCommunityEvent(admin, { hostName: "Test Library", hostUrl: "https://library.example.org", title: "Community Health Fair", startDate: start, startTime: "10:00", location: "200 W Green St" });
    await saveCommunityEvent(admin, { churchSlug: church.slug, title: "Neighborhood Cookout", startDate: start, startTime: "17:00" });

    const upcoming = await listUpcomingEvents({ days: 30 });
    expect(upcoming.map((o) => o.title)).toEqual(["Community Health Fair", "Neighborhood Cookout"]);
    expect(upcoming[0].church).toMatchObject({ slug: "", name: "Test Library", hostUrl: "https://library.example.org/" });
    expect((await listUpcomingEvents({ churchId: church.id })).map((o) => o.title)).toEqual(["Neighborhood Cookout"]);

    const response = await eventIcsRoute(new Request("http://localhost"), { params: Promise.resolve({ id: upcoming[0].eventId }) });
    const ics = await response.text();
    expect(ics).toContain("Hosted by Test Library");
    expect(ics).toContain("200 W Green St");

    const posted = await listStaffPostedEvents(admin);
    expect(posted.length).toBe(2);
    await cancelEvent(admin, upcoming[0].eventId);
    expect((await listUpcomingEvents({ days: 30 })).map((o) => o.title)).toEqual(["Neighborhood Cookout"]);
  });
});
