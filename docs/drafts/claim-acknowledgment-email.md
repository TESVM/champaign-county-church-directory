# Draft: claim request acknowledgment email (not live)

Status: **approved by the owner 2026-12-16 and wired into `submitClaim`.** This file keeps the reviewed text.

Today, when someone asks to claim a church, `submitClaim` in
`lib/services/claims.ts` already sends them a short plain-text note saying a
reviewer will verify it "usually within a few business days". This draft
replaces that wording with a "1 to 2 business days" promise (owner's choice,
2026-12-16, over 24–48 hours, because it does not commit to weekends). Nothing changes until the
owner approves it and the text is swapped into `submitClaim`.

---

**To:** the email address the person entered on the claim form
**Subject:** We received your request to manage {Church name}

Hello {Contact name},

Thank you for asking to manage the {Church name} listing on Champaign County
Churches. We received your request on {date}.

What happens next:

- A member of our team will review your request and get back to you within
  1 to 2 business days.
- To protect every church's listing, we confirm that you are connected to
  {Church name} before giving you access. We may call the church's public
  phone number or ask you for one more detail.
- Once approved, you will get an email with a link to sign in and update your
  listing: service times, photos, events and community programs.

If you have a question in the meantime, reply to this email.

Grace and peace,
The Champaign County Churches team
https://www.champaigncountychurches.com

---

## Notes for approval

- {Contact name}, {Church name} and {date} come from the claim form; nothing
  else is filled in automatically.
- "1 to 2 business days" is a promise the review queue must keep: check
  Admin → Claim requests every weekday.
- The email is sent once per request. A second request from the same person
  for the same church updates the open one and would send it again.
