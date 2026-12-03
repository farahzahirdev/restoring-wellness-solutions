import insaetna from "../../public/images/insurance/aetna.png";
import insbcbs from "../../public/images/insurance/bcbs.png";
import inscarolina from "../../public/images/insurance/carolina.png";
import inscigna from "../../public/images/insurance/cigna.png";
import insmedcost from "../../public/images/insurance/medcost.png";
import instrillium from "../../public/images/insurance/trillium.png";
import insuhc from "../../public/images/insurance/uhc.png";
import insuhc_community from "../../public/images/insurance/uhc-community.png";
import entranceImg from "../../public/images/entrance.webp";
import heroImg from "../../public/images/hero.webp";
import whTogetherImg from "../../public/images/wh-together.webp";
import whHrtImg from "../../public/images/wh-hrt.webp";
import consultationImg from "../../public/images/consultation.webp";
import ketamineImg from "../../public/images/ketamine.webp";
import renewalImg from "../../public/images/renewal.webp";
import spravatoImg from "../../public/images/spravato.webp";
import teamImg from "../../public/images/team.webp";
import womensFeatureImg from "../../public/images/womens-feature.webp";

export const SITE_NAME = "Restoring Wellness Solutions";
export const SITE_SHORT = "Restoring Wellness";
export const SITE_URL = "https://restoringwellnesssolutions.com";
export const WOMENS_HEALTH_URL = `${SITE_URL}/womens-health-perimenopause-menopause-pmdd`;

/** Header copy of logo.png with the light "SOLUTIONS" line recolored to the brand mauve, so it reads on the white nav. */
export const LOGO_URL = "/images/logo-header.png";
export const LOGO_LIGHT_URL = "/images/logo-light.png";

/**
 * Imported (not referenced by path) so every image URL carries a content hash.
 * Replace a file in public/images and the page picks up the new one.
 */
export const IMAGES = {
  womensHrt: whHrtImg,
  womensTogether: whTogetherImg,
  consultation: consultationImg,
  renewal: renewalImg,
  hero: heroImg,
  spravato: spravatoImg,
  ketamine: ketamineImg,
  womensFeature: womensFeatureImg,
  team: teamImg,
  entrance: entranceImg,
} as const;

export const FORM_SECTION_ID = "qualify";
export const SPRAVATO_SECTION_ID = "spravato";
export const KETAMINE_SECTION_ID = "iv-ketamine";
export const WOMENS_SECTION_ID = "womens-health";
export const WHY_SECTION_ID = "why-us";
export const FAQ_SECTION_ID = "faq";
export const VISIT_SECTION_ID = "visit";

export const FORM_ID = "faRjwVzjZfrz4M8O9zJD";
export const FORM_IFRAME_ID = "inline-faRjwVzjZfrz4M8O9zJD";
export const FORM_NAME = "TMS: New Web Inquiry + Params";
/** The supplied embed has data-height="undefined"; the iframe resizer sets the real height. */
export const FORM_HEIGHT = "900";

/** Twilio call-tracking number from the brief. */
export const PHONE_NUMBER = "(336) 729-0588";
export const PHONE_HREF = "tel:+13367290588";

export const HOURS = [
  { days: "Monday to Thursday", time: "8 am to 5 pm" },
  { days: "Friday", time: "9 am to 3 pm" },
] as const;
export const HOURS_LABEL = "Mon to Thu 8 am to 5 pm · Fri 9 am to 3 pm";

export const ADDRESS_LINES = ["1411 Old Mill Circle", "Winston-Salem, NC 27103"] as const;
/** The clinic's Google Maps listing (client-provided link). */
export const MAPS_URL = "https://maps.app.goo.gl/Y2F8FqTexiKYGnEq7";

/** Keyless embed centered on that listing (36.0767022, -80.3092402) and pinned by its business name. */
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  "Restoring Wellness Solutions, 1411 Old Mill Cir, Winston-Salem, NC 27103",
)}&ll=36.0767022,-80.3092402&z=16&output=embed`;

export const NAV_LINKS = [
  { label: "Spravato®", href: `#${SPRAVATO_SECTION_ID}` },
  { label: "IV Ketamine", href: `#${KETAMINE_SECTION_ID}` },
  { label: "Women’s Health", href: `#${WOMENS_SECTION_ID}` },
  { label: "Why us", href: `#${WHY_SECTION_ID}` },
  { label: "FAQ", href: `#${FAQ_SECTION_ID}` },
] as const;

export const HERO_CHIPS = [
  { icon: "shield", label: "FDA-approved Spravato®" },
  { icon: "drop", label: "IV ketamine in private rooms" },
  { icon: "leaf", label: "New: Women’s Health Care" },
] as const;








export const TESTIMONIALS = [
  {
    quote: "After 3rd treatment noticed a significant decrease (50%) in my anxiety and depression.",
    name: "Melissa H.",
  },
  {
    quote: "Restoring Wellness, specifically Anna, has taken amazing care of me in my journey.",
    name: "Jennifer B.",
  },
  {
    quote: "Restore wellness solutions has really changed my life and my well being.",
    name: "Kelly M.",
  },
  {
    quote: "Very friendly staff and top notch care!",
    name: "D. V.",
  },
] as const;



export const FAQS = [
  {
    q: "What’s the difference between Spravato® and IV ketamine?",
    a: "Spravato® (esketamine) is an FDA-approved nasal spray for treatment-resistant depression. It is a different form of ketamine than the one used in IV infusions, and it is covered by many insurance plans. IV ketamine is a low-dose infusion used for depression, anxiety, PTSD and other mood disorders. Your evaluation will help decide which, if either, is right for you.",
  },
  {
    q: "Do I need a mental health diagnosis to be seen for women’s health?",
    a: "No. You don’t need to be experiencing anxiety, depression or another mental health concern to seek care. Many women come to us for physical symptoms like hot flashes, night sweats, sleep problems or cycle changes, for preventive care, or for a mix of physical and emotional concerns.",
  },
  {
    q: "Is hormone therapy right for everyone?",
    a: "No. Hormone therapy (estrogen, progesterone and, in some cases, testosterone) can help many women, but it isn’t appropriate for every patient. We also offer nonhormonal treatments, medication management and lifestyle guidance, and we’ll talk through the benefits and risks of each option with you.",
  },
  {
    q: "What happens at a Spravato® visit?",
    a: "You take the nasal spray yourself in a private room while our team supervises. You stay with us for about two hours so we can monitor you. Treatment usually starts twice a week for four weeks, then weekly or every other week. You’ll need someone to drive you home.",
  },
  {
    q: "What is an IV ketamine appointment like?",
    a: "You rest in a recliner in a private room while a low dose is given through an IV, and a clinician monitors you throughout. Plan for a 1.5 to 2 hour appointment, with the infusion itself lasting about 40 minutes. Your provider will recommend a treatment plan and go over what to expect and any side effects before you start. Referrals for ketamine-assisted psychotherapy are available if you’d like therapy alongside your infusions.",
  },
  {
    q: "Will my insurance cover treatment?",
    a: "Spravato® is covered by many insurance plans, and we help you verify benefits and navigate coverage. We work with plans including Aetna, Blue Cross Blue Shield, Cigna, MedCost, UnitedHealthcare and others. A new patient women’s health evaluation is $225, and in-network costs may differ. We always explain costs before anything is booked.",
  },
  {
    q: "How do I get started?",
    a: "Fill in the short form on this page or call us. Every patient begins with a new patient evaluation, which can be done in person at our Winston-Salem office or by video.",
  },
] as const;


export const SPRAVATO_BENEFITS = [
  {
    icon: "shield",
    title: "FDA-approved",
    text: "Approved for adults with treatment-resistant depression.",
  },
  {
    icon: "users",
    title: "Supervised in-office",
    text: "You take it yourself in a private room while our team watches over you.",
  },
  {
    icon: "check",
    title: "Covered by many plans",
    text: "We verify your benefits and help you through the coverage process.",
  },
  {
    icon: "drop",
    title: "No IV, no needles",
    text: "A nasal spray that targets the NMDA receptor, key to mood regulation.",
  },
] as const;

export const KETAMINE_CONDITIONS = [
  {
    name: "Severe depression",
    text: "For depression that hasn’t lifted with antidepressants or therapy alone.",
  },
  {
    name: "Anxiety",
    text: "When constant worry and tension affect sleep, work and relationships.",
  },
  {
    name: "PTSD",
    text: "For nightmares, being on edge and memories that won’t loosen their grip.",
  },
  {
    name: "Suicidal ideation",
    text: "Close clinical care when dark thoughts keep returning. In crisis now? Call or text 988.",
  },
  {
    name: "Substance use",
    text: "Support alongside your wider treatment plan, with psychiatric follow-up.",
  },
  {
    name: "Other mood disorders",
    text: "Including OCD and bipolar depression, after a careful evaluation.",
  },
] as const;

export const WOMENS_CONDITIONS = [
  {
    name: "PMDD",
    icon: "drop",
    stage: "Before your period",
    text: "More severe than typical PMS. Symptoms build in the week or two before your period and ease once it starts.",
    signs: ["Intense irritability", "Anxiety", "Low mood", "Poor sleep", "Trouble concentrating"],
  },
  {
    name: "Perimenopause",
    icon: "moon",
    stage: "The years before menopause",
    text: "The years leading up to menopause, when cycles become unpredictable and new symptoms can begin.",
    signs: ["Unpredictable cycles", "Hot flashes", "Night sweats", "Broken sleep", "New mood changes"],
  },
  {
    name: "Menopause",
    icon: "sun",
    stage: "After your final period",
    text: "Ongoing symptoms after your final period, along with questions about long-term health and prevention.",
    signs: ["Hot flashes", "Night sweats", "Sleep disruption", "Vaginal dryness", "Bladder changes", "Bone health"],
  },
] as const;

export const WOMENS_OPTIONS = {
  hormonal: {
    title: "Hormone replacement therapy",
    text: "When it is appropriate for you, after a careful review of benefits and risks. Hormone therapy is not right for everyone.",
    items: ["Estrogen", "Progesterone", "Testosterone"],
  },
  nonhormonal: {
    title: "Nonhormonal options",
    text: "For women who can’t or prefer not to use hormones, or who want more support alongside them.",
    items: [
      "Nonhormonal treatments",
      "Medication management",
      "Lifestyle and nutrition guidance",
      "Preventive screening",
    ],
  },
} as const;

export const WHY_PILLARS = [
  {
    title: "Women-led",
    text: "Founded in 2020 by nurse anesthetist Anna Plummer-Roberts, MSN, CRNA, and led by women ever since.",
  },
  {
    title: "Collaborative care",
    text: "Psychiatric NP Amy Main and women’s health provider Kari McChesney plan your care together, alongside our CRNAs and nurses.",
  },
  {
    title: "Warm and respectful",
    text: "Private treatment rooms, unhurried visits and a team that listens before recommending anything.",
  },
] as const;

export const INSURERS = [
  { name: "Aetna", logo: insaetna },
  { name: "Cigna", logo: inscigna },
  { name: "Blue Cross Blue Shield", logo: insbcbs },
  { name: "UnitedHealthcare", logo: insuhc },
  { name: "UnitedHealthcare Community Plan", logo: insuhc_community },
  { name: "Carolina Complete Health", logo: inscarolina },
  { name: "MedCost", logo: insmedcost },
  { name: "Trillium Health Resources", logo: instrillium },
] as const;

export const EXPECT_STEPS = [
  {
    title: "Reach out",
    text: "Fill in the short form or call us. A real person on our team gets back to you to talk it through.",
    meta: "About 2 minutes",
  },
  {
    title: "We check your coverage",
    text: "Before anything is booked, we verify your insurance benefits and explain any costs, so there are no surprises.",
    meta: "Done for you",
  },
  {
    title: "New patient evaluation",
    text: "Meet with our psychiatric NP or women’s health provider. We listen to your history and goals, and talk through what fits you.",
    meta: "In person, in Winston-Salem",
  },
  {
    title: "Your plan and treatment",
    text: "Start Spravato®, IV ketamine or women’s health care with regular follow-ups, and adjustments as you go.",
    meta: "Care that adapts with you",
  },
] as const;
