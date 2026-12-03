# Restoring Wellness Solutions Landing Page

Lead-generation landing page for **Restoring Wellness Solutions** (1411 Old Mill Circle, Winston-Salem, NC 27103), advertising Spravato®, IV ketamine infusion therapy, and the new Women's Health Care service line (PMDD, perimenopause, menopause).

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 4
- GoHighLevel form embed (`go.4tms.com`)

## Brand

Every color comes from the RW logo: copper mark `#A25535`, champagne gold gradient `#E1B081` to `#E8C79B`, and the mauve-brown wordmark `#765856` (deepened to `#4A3532` for text), on warm cream backgrounds. Type: Fraunces (display) + Mulish (body, as on the client site). Photography and insurer logos come from the client's site.

## Page structure

Sections 1 to 6 follow the brief's page structure in order. Additions requested by the client team: insurance logos, What to expect, FAQ and Visit.

1. Hero: headline, Qualify + Call CTAs
2. Spravato®: benefits, FDA approval, supervised in-office treatment, insurance coverage
3. IV Ketamine: conditions treated, clinical and compassionate care
4. Women's Health (new): PMDD, perimenopause, menopause; HRT (estrogen, progesterone, testosterone) or nonhormonal options; no mental health diagnosis needed; collaborative care with the psychiatric NP
5. Why Us: women-led, collaborative care, warm and respectful environment, real patient testimonials, plus insurance plan logos *(addition)*
6. What to expect: 4 steps from first call to treatment *(addition)*
7. Find out if you Qualify form, then Call
8. FAQ *(addition)*
9. Visit: address, hours and closing CTAs *(addition)*

## CTAs

- Primary: Find out if you Qualify → `#qualify` (form `faRjwVzjZfrz4M8O9zJD`, "TMS: New Web Inquiry + Params"), with SMS consent text under the form
- Primary: Call → `(336) 729-0588` (Twilio tracking number from the brief)

## Before launch

- Confirm `(336) 729-0588` is the Twilio tracking number. The client's own site lists 336-800-3955.
- Have the client approve the SMS consent wording under the form (`src/components/QualifyForm.tsx`).
- Women's Health copy follows the client's page `/womens-health-perimenopause-menopause-pmdd`. The provider is named as Kari McChesney, MSN, FNP-C (from the Our Team page); the client should confirm.
- Testimonials are short quotes from the client's homepage. Confirm the patients agreed to have them used in ads.
- Stats with outside sources (STAR*D, NIMH, VA, NIA, FDA) are cited on the page. Practice figures ($225 evaluation, 1.5 to 2 hour ketamine appointments with a 40 minute infusion, 2-hour Spravato visits) come from the client's site.

## Develop

```bash
npm install
npm run dev
```

To verify a production build while `next dev` is running:

```bash
NEXT_DIST_DIR=.next-verify npx next build
```
