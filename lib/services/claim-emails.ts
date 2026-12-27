import { ENHANCED_ANNUAL_PRICE_DOLLARS, ENHANCED_ANNUAL_SAVINGS_DOLLARS, ENHANCED_PRICE_DOLLARS } from "@/lib/plans";
import { SITE_NAME, siteUrl } from "@/lib/site";

/**
 * The emails sent when staff approve, question, or decline a claim.
 *
 * Every feature named here must exist in lib/plans.ts. Do not promise results
 * (more visitors, higher attendance): the directory cannot guarantee them.
 */

export type ClaimEmail = { subject: string; text: string };

type ClaimEmailInput = {
  applicantName: string;
  churchName: string;
  churchSlug: string;
};

const SIGN_OFF = ["With gratitude and blessings,", "", "Staff at ChampaignCountyChurches.com", "Helping neighbors find a church home"];

const signInTo = (path: string) => `${siteUrl()}/login?next=${encodeURIComponent(path)}`;

/** Approved: a warm welcome. Free churches also hear what the Enhanced profile adds. */
export function claimApprovedEmail(input: ClaimEmailInput & { enhanced: boolean; annualPlan: boolean }): ClaimEmail {
  const { applicantName, churchName, churchSlug, enhanced, annualPlan } = input;
  const dashboard = `/dashboard/churches/${churchSlug}`;

  const welcome = [
    `Dear ${applicantName},`,
    "",
    `Welcome to the ${SITE_NAME} family! Your request has been approved, and you can now manage the page for ${churchName}. We are so glad you are here.`,
    "",
    "Someone new to town, or simply looking for a church home, may meet your church here first. Thank you for helping us give them a warm and accurate welcome.",
    "",
    "GETTING STARTED",
    "",
    `1. Sign in with this email address: ${signInTo(dashboard)}`,
    "2. Open the one-time link we email you. There is no password to remember.",
    "3. Check your service times, contact details and pastor, then save to confirm your page.",
    ""
  ];

  const plan = enhanced
    ? [
        "YOUR ENHANCED CHURCH PROFILE IS ALREADY ON",
        "",
        "Good places to begin:",
        "",
        "- Add your next event to the county calendar",
        "- Add your livestream link so people can watch online",
        "- Upload photos of your church, pastor and church life",
        "- Introduce your ministries and leadership team",
        ""
      ]
    : [
        "YOUR FREE PAGE",
        "",
        "Your page is free and stays free. You can keep your service times and contact details current, help first-time guests plan their visit, and share community help such as a food pantry or meal.",
        "",
        "WHEN YOU ARE READY TO SHARE MORE",
        "",
        "Some people like to get to know a church before they walk through the door. The Enhanced Church Profile helps you show them more of who you are:",
        "",
        "- Invite the community: put your events, including weekly ones, on the county calendar.",
        "- Welcome people from home: add a \"Watch online\" button, and show when you are live.",
        "- Show the life of your church: upload your church, pastor and gallery photos directly.",
        "- Help people find their place: highlight your ministries and introduce your full leadership team.",
        "- Stay connected all week: add your social media and church app buttons.",
        "- Make it easy to find you: add an interactive map to your page.",
        "- See what people respond to: get a 90-day view of visits to your page and clicks on your directions, website and livestream.",
        "",
        annualPlan
          ? `It is $${ENHANCED_PRICE_DOLLARS} a month, or $${ENHANCED_ANNUAL_PRICE_DOLLARS} a year, which saves you $${ENHANCED_ANNUAL_SAVINGS_DOLLARS}. You can cancel any time, and your free page stays either way.`
          : `It is $${ENHANCED_PRICE_DOLLARS} a month. You can cancel any time, and your free page stays either way.`,
        "",
        `See your options: ${signInTo(`${dashboard}/billing`)}`,
        "",
        "There is no pressure at all. You are a welcome part of this community on either plan.",
        ""
      ];

  return {
    subject: `Welcome! You can now manage ${churchName}`,
    text: [
      ...welcome,
      ...plan,
      `This picture guide can help as you get started: ${siteUrl()}/church-resources`,
      "",
      "If you have a question or would like a hand, just reply to this email. We are happy to help.",
      "",
      ...SIGN_OFF
    ].join("\n")
  };
}

/** Staff need one more detail. The note is what they typed in the claim queue. */
export function claimMoreInfoEmail(input: ClaimEmailInput & { note: string }): ClaimEmail {
  const { applicantName, churchName, churchSlug, note } = input;
  return {
    subject: `One more step for ${churchName}`,
    text: [
      `Dear ${applicantName},`,
      "",
      `Thank you for offering to care for the ${churchName} page on ${SITE_NAME}. We appreciate your heart for your church, and we would love to help you finish.`,
      "",
      "Before we can approve your request, we need a little more information:",
      "",
      note,
      "",
      "We ask because we want to protect every church's page and be sure it is in the right hands. It is no reflection on you.",
      "",
      "HOW TO SEND IT",
      "",
      `Please fill out the claim form again with this same email address, and add the details there: ${siteUrl()}/claim?church=${encodeURIComponent(churchSlug)}`,
      "",
      "Your request is still open, so you will not lose your place. Once we hear from you, we will get back to you within 1 to 2 business days.",
      "",
      "If anything is unclear, just reply to this email and we will gladly walk through it with you.",
      "",
      ...SIGN_OFF
    ].join("\n")
  };
}

/** Declined, with the reason staff typed in the claim queue. */
export function claimDeclinedEmail(input: ClaimEmailInput & { note: string }): ClaimEmail {
  const { applicantName, churchName, churchSlug, note } = input;
  return {
    subject: `About your request to manage ${churchName}`,
    text: [
      `Dear ${applicantName},`,
      "",
      `Thank you for reaching out about the ${churchName} page, and for the time you put into your request. We are grateful for your care for the church.`,
      "",
      "After reviewing it, we are not able to approve your request at this time. We want to be open with you about the reason:",
      "",
      note,
      "",
      "We know this may be disappointing. We review every request carefully so that each church can trust who is managing its page.",
      "",
      "YOU ARE STILL WELCOME HERE",
      "",
      `- If something changes or you have new information, please send a new request: ${siteUrl()}/claim?church=${encodeURIComponent(churchSlug)}`,
      `- If you see something on the page that needs correcting, anyone can let us know: ${siteUrl()}/churches/${churchSlug}`,
      "- If you think we misunderstood, or you would like to talk it through, just reply to this email. We are glad to take another look.",
      "",
      "Thank you again for reaching out. We wish you and your church every blessing.",
      "",
      ...SIGN_OFF
    ].join("\n")
  };
}
