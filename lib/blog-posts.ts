// lib/blog-posts.ts
// Central place to add/edit blog posts. Swap this for a Supabase query later
// without touching the page components below.

// Text in blocks supports **bold** and [link text](/path) inline.
export type BlogBlock =
  | { type: "h2"; text: string; id?: string } // id defaults to a slug of the text
  | { type: "h3"; text: string }
  | { type: "toc" } // lists every h2 in the post, linked by id
  | { type: "p"; text: string }
  | { type: "callout"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "faq"; items: { q: string; a: string }[] }; // also emitted as FAQPage schema

export interface BlogPost {
  slug: string;
  title: string; // the on-page H1 and card title
  metaTitle?: string; // used as-is for <title> and og:title; defaults to "{title} | Acquirely"
  metaDescription?: string; // defaults to excerpt
  excerpt: string;
  date: string; // e.g. "2026-09-01"
  author: string;
  authorRole?: string;
  authorBio?: string; // one or two sentences, shown in the author box under the role
  authorUrl?: string;
  authorImage?: string;
  archived?: boolean; // listed under "Archive" on /blog; the post URL stays live
  coverImage: string; // path under /public or a full URL
  // shown in the article body; title/description also become the post's og:image metadata
  image?: {
    src: string;
    alt: string;
    title: string;
    description: string;
    width: number;
    height: number;
  };
  content: (string | BlogBlock)[]; // a plain string is one paragraph
}

// Author bios (same facts as the About page).
const MAUSAM_BIO =
  "Mausam spent 12 years building education businesses, from 300+ books to distribution across 2,000+ schools. At Acquirely he leads funnel strategy and go-to-market, turning ad spend into acquisition systems that compound.";
const KUNAL_BIO =
  "₹30Cr+ managed across 30+ brands in ecommerce and leadgen. A hands-on Meta strategist who runs full-funnel systems across Meta and Google.";

const BOOKING_URL = "https://booknow.acquirely.in/D2CFRC";

const STRUCTURE_POST = "/blog/best-meta-ad-structure-after-andromeda-update";
const ANDROMEDA_POST = "/blog/meta-andromeda-update-explained";
const TARGETING_POST = "/blog/broad-targeting-vs-interest-targeting-meta";
const NOT_SPENDING_POST = "/blog/meta-ads-not-spending";
const ABO_CBO_POST = "/blog/abo-vs-cbo-meta-ads";
const OVERLAP_POST = "/blog/audience-overlap-meta-ads";
const ROAS_DROP_POST = "/blog/stop-roas-drop-winning-ad-fatigue";
const DAY_BUDGET_POST = "/blog/day-of-week-budgeting-meta-ads";
const CREATIVE_TEST_POST = "/blog/how-to-test-meta-ad-creatives";
const AD_LIBRARY_POST = "/blog/meta-ad-library-competitor-research";
const FATIGUE_POST = "/blog/creative-fatigue-meta-ads";
const HOOKS_POST = "/blog/meta-ad-hook-examples-d2c";
const BREAK_EVEN_POST = "/blog/break-even-roas";
const RETENTION_POST = "/blog/meta-ads-retention-campaign";
const CLICKS_NO_SALES_POST = "/blog/meta-ads-clicks-no-sales";
const LEAD_QUALITY_POST = "/blog/improve-lead-quality-meta-lead-ads";
const CALCULATOR_URL = "/ecommerce-calculator";

export const blogPosts: BlogPost[] = [
  {
    slug: "improve-lead-quality-meta-lead-ads",
    title: "How to Improve Lead Quality from Meta Lead Ads",
    metaTitle: "How to Improve Lead Quality from Meta Lead Ads (10% to 50%)",
    metaDescription:
      "Getting junk leads from Meta lead ads? Learn 7 fixes for lead quality, from form settings to CRM, and how one client hit 50% qualified leads.",
    excerpt:
      "If your sales team keeps calling Meta leads who don't pick up or were never going to buy, cheap leads may be your most expensive ones. Here are 7 fixes for better leads, and how one client went from 10% to 50% qualified.",
    date: "2026-12-30",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/improve-lead-quality-meta-lead-ads.webp",
    image: {
      src: "/blog/improve-lead-quality-meta-lead-ads.webp",
      alt: "How to improve lead quality from Meta lead ads",
      title: "How to Improve Lead Quality from Meta Lead Ads",
      description: "7 fixes for better leads from Meta lead ads, from form settings and ad copy to CRM feedback and fast follow-up.",
      width: 1200,
      height: 628,
    },
    content: [
      "If your sales team keeps calling Meta leads who don't pick up, don't remember filling the form or were never going to buy, keep reading, because cheap leads are often the most expensive ones.",
      {
        type: "callout",
        text: "**Quick answer:** To **improve lead quality from Meta lead ads**, add a little friction in the right places. Use a **Higher intent** form, ask one or two qualifying questions, and make the ad clear about who it is for. Then send lead outcomes from your CRM back to Meta and optimise for **conversion leads**, not just form fills. Call new leads fast.",
      },
      "**The proof that it's fixable:** for one Acquirely client, we raised the **qualified lead rate from 10% to 50%**. Five times more of their leads became worth a sales call.",
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "Why Meta lead ads often bring low-quality leads",
          "How to define a \"qualified lead\" for your business",
          "The form settings, questions and ad copy that filter out junk leads",
          "How to teach Meta which leads actually turn into customers",
          "How to measure lead quality properly",
        ],
      },
      "This is part of how we run [lead generation at Acquirely](/lead-gen), for B2B and B2C brands in education, [EdTech](/edtech), fintech, real estate and healthcare.",
      { type: "toc" },

      { type: "h2", text: "Why Meta lead ads bring low-quality leads" },
      "Meta lead ads make it very easy to submit a form. That is their strength, and their biggest weakness.",
      {
        type: "ul",
        items: [
          "**Autofill does the work.** Meta fills in names, emails and phone numbers automatically, so people can submit in two taps without really thinking.",
          "**Meta optimises for what you ask for.** If your goal is \"leads\", Meta finds people who fill in forms, not people who buy.",
          "**The ad doesn't filter.** A vague ad like \"Get a free consultation\" attracts everyone, including people who will never qualify.",
          "**Slow follow-up.** A lead who filled in a form an hour ago may have already forgotten about you, or spoken to a competitor.",
        ],
      },
      "The result: low cost per lead in Ads Manager, but a sales team chasing people who were never real prospects.",

      { type: "h2", text: "First, define what a \"qualified lead\" means for you" },
      "You can't improve lead quality if nobody agrees what quality means. Sit down with the sales team and write it down.",
      {
        type: "table",
        head: ["Criteria", "Example: an EdTech company selling to schools", "Example: a home loan provider"],
        rows: [
          ["Right person", "School principal, owner or academic head", "Salaried applicant in the right income range"],
          ["Right need", "Looking for a solution this academic year", "Planning to buy a home in the next 6 months"],
          ["Reachable", "Answers the phone and confirms interest", "Picks up and confirms details"],
          ["Next step", "Books a demo", "Submits documents"],
        ],
      },
      "Then track one simple number: **qualified lead rate = qualified leads ÷ total leads**. This is the number that went from 10% to 50% for our client.",

      { type: "h2", text: "How to improve lead quality: 7 fixes" },
      { type: "h3", text: "Fix 1: Use the Higher intent form type" },
      "Meta's instant forms come in three types: **More volume** (the default), **Higher intent** and **Rich creative**.",
      "Higher intent adds a **review screen**, where people check their details before they submit. That one extra step filters out many accidental and careless submissions.",
      "One thing to know: Higher intent forms only show on Facebook and Instagram feeds on mobile, not desktop.",
      { type: "h3", text: "Fix 2: Ask one or two qualifying questions" },
      "Add questions that only a real prospect can answer well. Keep it to one or two, so you don't lose good leads too.",
      {
        type: "table",
        head: ["Type of business", "Example qualifying question"],
        rows: [
          ["EdTech for schools", "\"What is your role at the school?\" (multiple choice)"],
          ["Real estate", "\"When are you planning to buy?\" (Within 3 months / 3 to 6 months / Just exploring)"],
          ["Fintech or loans", "\"What is your monthly income range?\" (multiple choice)"],
          ["Healthcare", "\"Which treatment are you interested in?\" (multiple choice)"],
          ["B2B services", "\"What is your monthly marketing budget?\" (ranges)"],
        ],
      },
      "Use **multiple-choice answers** where you can. They are faster to answer, and you can use the answers to route or score leads.",
      { type: "h3", text: "Fix 3: Use short-answer questions for intent" },
      "A short-answer question, such as \"What's the main challenge you want help with?\", takes a little effort. People who bother to answer are usually more serious. Use it on high-value offers only, because it does reduce volume.",
      { type: "h3", text: "Fix 4: Make the ad say who it's for, and who it isn't for" },
      "Your ad copy is your first filter. Be specific:",
      {
        type: "ul",
        items: [
          "❌ \"Get a free consultation today!\"",
          "✅ \"For school principals planning a new curriculum for next academic year. Book a 20-minute walkthrough.\"",
        ],
      },
      "Naming the right person, a price point or a requirement in the ad stops many of the wrong people from clicking at all.",
      { type: "h3", text: "Fix 5: Set expectations on the form" },
      "On the form's intro and thank-you screens, say clearly what happens next: \"Our team will call you within 30 minutes from a +91 number.\" People who know a call is coming are more likely to answer it.",
      { type: "h3", text: "Fix 6: Teach Meta which leads actually convert" },
      "This is the most powerful fix, and the one most advertisers skip.",
      "By default, Meta optimises for **form submissions**. It has no idea which of those leads your sales team qualified, and which were junk. So it keeps finding more people like your average lead, good and bad.",
      "The fix is to **send lead outcomes from your CRM back to Meta** using the **Conversions API for CRM**, and then switch your campaign to the **Conversion Leads** performance goal. Meta then optimises for people likely to reach the stage you care about, not just anyone who fills in a form.",
      "How to set it up:",
      {
        type: "ol",
        items: [
          "**Map your sales stages** in your CRM, for example: New lead → Contacted → Qualified → Demo booked → Customer.",
          "**Choose the stage to optimise for.** Pick one that predicts revenue, and that most leads reach fairly quickly after submitting, usually within a few weeks. \"Qualified\" or \"Demo booked\" often works well.",
          "**Connect your CRM to Meta** through the Conversions API, directly or through an integration tool.",
          "**Update lead stages consistently.** The sales team must mark leads correctly in the CRM, or Meta learns from bad data.",
          "**Switch the performance goal** to Conversion Leads once enough stage events are flowing back.",
        ],
      },
      "Note that the Conversion Leads goal currently works with **instant forms** (lead ads), not with forms on your own website.",
      "Depending on your account, Meta may also offer extra quality features in the form settings, such as turning off autofill or adding SMS verification for phone numbers. Test them on campaigns where junk leads are a big problem.",
      { type: "h3", text: "Fix 7: Call new leads fast" },
      "Lead quality isn't only about who fills in the form. It's also about how quickly you reach them.",
      {
        type: "ul",
        items: [
          "**Send leads straight to your CRM** or sales team, not into a spreadsheet someone checks once a day",
          "**Call or WhatsApp within minutes**, while the person still remembers your ad",
          "**Use an instant auto-reply**, such as an SMS or WhatsApp message confirming you'll call shortly",
          "**Track contact rate**: the share of leads your team actually speaks to",
        ],
      },
      "A good lead who is called the next day can easily look like a bad lead in your CRM.",

      { type: "h2", text: "Case study: from 10% to 50% qualified leads" },
      {
        type: "table",
        head: ["", "Before", "After"],
        rows: [
          ["Qualified lead rate", "10%", "50%"],
          ["Qualified leads per 100 leads", "10", "50"],
          ["Cost per qualified lead", "₹1,500", "₹300"],
        ],
      },
      "**The client:** RSA Aviation, a pilot training academy in Mumbai.",
      "**The problem:** pilot training is a high-ticket decision, and most leads were students who couldn't fund it. The sales team was flooded with calls that went nowhere.",
      "**What we changed:** we moved lead capture from WhatsApp to a website form, so the extra step filtered out casual enquiries. We also rebuilt targeting around who can actually enrol, with income-screened audiences and Grade 9 and 10 students excluded. The form was on their website, not a Meta instant form, but the principle is the same: the right friction filters out the wrong people.",
      "**The result:** the qualified lead rate rose from 10% to 50%, while cost per lead stayed around ₹150. You can see this and other client results on our [lead generation page](/lead-gen).",

      { type: "h2", text: "Why a higher cost per lead can be a good thing" },
      "When you add friction, your **cost per lead usually goes up**. That scares many advertisers into undoing the changes. Look at **cost per qualified lead** instead.",
      "An illustration with round numbers, using the same ₹2,00,000 budget:",
      {
        type: "table",
        head: ["", "Before (easy form)", "After (quality setup)"],
        rows: [
          ["Leads", "1,000", "500"],
          ["Cost per lead", "₹200", "₹400"],
          ["Qualified lead rate", "10%", "50%"],
          ["Qualified leads", "100", "250"],
          ["Cost per qualified lead", "₹2,000", "₹800"],
        ],
      },
      "The cost per lead doubled, but the cost per qualified lead fell by 60%, and the sales team had 150 more good conversations from the same budget.",

      { type: "h2", text: "How to measure lead quality" },
      "Track these every week, together:",
      {
        type: "ul",
        items: [
          "**Qualified lead rate:** qualified leads ÷ total leads",
          "**Cost per qualified lead:** ad spend ÷ qualified leads",
          "**Contact rate:** the share of leads your team actually speaks to",
          "**Lead-to-customer rate:** the share of leads that become paying customers",
        ],
      },
      "Ads Manager shows cost per lead. Only your CRM shows the rest, which is why the CRM connection matters so much.",

      { type: "h2", text: "5 mistakes that keep lead quality low" },
      {
        type: "ol",
        items: [
          "**Judging campaigns on cost per lead alone.** The cheapest leads are often the worst.",
          "**Asking too many questions.** One or two good qualifying questions beat a long form that scares off real prospects too.",
          "**Using vague ad copy.** If the ad speaks to everyone, the form will be filled by everyone.",
          "**Leaving the CRM disconnected.** Meta can't find more good leads if it never learns which leads were good.",
          "**Following up slowly.** A great lead called a day later can look like a junk lead.",
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Why are my Meta lead ads giving bad leads?",
            a: "Meta lead ads often give bad leads because the forms are very easy to submit, autofill does most of the work, and Meta optimises for form fills rather than real prospects. Vague ad copy and slow follow-up make it worse. Adding the right friction and connecting your CRM usually improves quality.",
          },
          {
            q: "What is the Higher intent form on Meta?",
            a: "The Higher intent form is a Meta instant form type that adds a review screen before people submit. They have to check their details first, which filters out many accidental or careless submissions. It usually lowers lead volume slightly but improves quality. It shows only on Facebook and Instagram feeds on mobile.",
          },
          {
            q: "What is the Conversion Leads performance goal?",
            a: "Conversion Leads is a Meta performance goal for lead ads that optimises for leads likely to reach a later sales stage, such as qualified or demo booked, instead of just form submissions. To use it, you connect your CRM to Meta with the Conversions API for CRM, so Meta learns which leads actually convert.",
          },
          {
            q: "How many questions should a Meta lead form have?",
            a: "Most Meta lead forms work best with contact details plus one or two qualifying questions. Use multiple-choice answers where possible, because they are quick to answer and easy to score. Add a short-answer question only for high-value offers, since it filters harder but also reduces lead volume.",
          },
          {
            q: "Is a higher cost per lead bad?",
            a: "Not always. A higher cost per lead can be a good sign if more of those leads are qualified. Judge campaigns on cost per qualified lead instead. For example, paying twice as much per lead is worthwhile if five times as many leads turn out to be real prospects.",
          },
        ],
      },

      { type: "h2", text: "Tired of chasing junk leads?" },
      "We help B2B and B2C lead-gen brands fix lead quality, from the ad and form to the CRM connection.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your lead ads, forms and follow-up process, and show you where lead quality is being lost.`,
    ],
  },
  {
    slug: "meta-ads-clicks-no-sales",
    title: "Why Your Meta Ads Get Clicks but No Sales: A Funnel Checklist",
    metaTitle: "Meta Ads Getting Clicks but No Sales? A Funnel Checklist",
    metaDescription:
      "Getting clicks on Meta Ads but no sales? Use this 30-point funnel checklist to find the leak, from tracking and landing pages to offer and checkout.",
    excerpt:
      "If your Meta Ads get plenty of clicks but hardly any sales, the problem usually isn't your ads. Use this 30-point checklist to find where your funnel is leaking, and what to fix first.",
    date: "2026-12-28",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/meta-ads-clicks-no-sales.webp",
    image: {
      src: "/blog/meta-ads-clicks-no-sales.webp",
      alt: "Why Meta ads get clicks but no sales: funnel checklist",
      title: "Why Your Meta Ads Get Clicks but No Sales: A Funnel Checklist",
      description: "A 30-point checklist to find where Meta Ads traffic leaks between the click and the sale.",
      width: 1200,
      height: 628,
    },
    content: [
      "If your Meta Ads are getting plenty of clicks but hardly any sales, read this before you change another ad, because the problem usually isn't your ads at all.",
      {
        type: "callout",
        text: "**Quick answer:** When **Meta ads get clicks but no sales**, the leak is usually after the click: broken tracking, low-quality clicks, a landing page that doesn't match the ad, a slow mobile page, an unclear offer or a checkout with too much friction. Check each funnel stage in order, starting with tracking, to find exactly where buyers drop off.",
      },
      "At Acquirely, we say it plainly to founders: **you don't have an ads problem, you have a funnel problem.** Ads can only bring people to the door. What happens next decides whether they buy.",
      "In this guide, you will get:",
      {
        type: "ul",
        items: [
          "A simple way to find which stage of your funnel is leaking",
          "A 30-point checklist across tracking, traffic, landing page, offer, trust and checkout",
          "The order to fix things in, so you don't waste time",
          "A worked example of diagnosing a real-style funnel",
        ],
      },
      "Run through this checklist before you blame the creative, change targeting or cut budget.",
      { type: "toc" },

      { type: "h2", text: "First, find where your funnel is leaking" },
      "Before fixing anything, find the stage where people drop off. In Ads Manager, add these columns for your prospecting campaign over the last 14 to 30 days:",
      {
        type: "ol",
        items: [
          "**Link clicks**",
          "**Landing page views**",
          "**Adds to cart**",
          "**Checkouts initiated**",
          "**Purchases**",
        ],
      },
      "Then look at the biggest drop between two steps. That is where to start.",
      {
        type: "table",
        head: ["Where the big drop is", "What it usually means", "Start with"],
        rows: [
          ["Link clicks → Landing page views", "People click but leave before the page loads, or clicks are accidental", "Page speed, traffic quality"],
          ["Landing page views → Adds to cart", "People arrive but aren't convinced", "Ad-to-page match, landing page, offer"],
          ["Adds to cart → Checkouts initiated", "Interest is there, but something stops them", "Price, shipping cost, trust"],
          ["Checkouts initiated → Purchases", "They want to buy, but checkout is failing them", "Checkout friction, payment options, tracking"],
          ["Clicks and carts look fine, but no purchases appear at all", "Sales may be happening but not being tracked", "Tracking"],
        ],
      },
      "Also compare your **store's own orders** with the purchases Meta reports. If your store shows sales that Meta doesn't, the problem may be tracking, not your funnel.",

      { type: "h2", text: "The 30-point funnel checklist" },
      "Work through it in order. Each stage depends on the one before it.",
      { type: "h3", text: "Stage 1: Tracking (points 1 to 5)" },
      "If tracking is broken, you might be getting sales and not seeing them, and Meta can't optimise for buyers it can't see.",
      {
        type: "ul",
        items: [
          "☐ **1.** The Meta Pixel fires on every key page: product, cart, checkout and thank-you page",
          "☐ **2.** The Purchase event fires once per order, with the correct order value and currency",
          "☐ **3.** Conversions API is set up, so purchases are still tracked when browsers block the pixel",
          "☐ **4.** Purchases aren't counted twice, for example by both a theme and an app",
          "☐ **5.** Your campaign is optimising for Purchase, not for link clicks or landing page views",
        ],
      },
      "**Quick test:** place a test order yourself and check that it shows up correctly in Events Manager.",
      { type: "h3", text: "Stage 2: Traffic quality (points 6 to 10)" },
      "Not all clicks are equal. Some clicks come from people who were never going to buy.",
      {
        type: "ul",
        items: [
          "☐ **6.** Landing page views are reasonably close to link clicks. A big gap means people leave before the page even loads.",
          "☐ **7.** Your campaign objective is Sales, not Traffic. Traffic campaigns find people who click, not people who buy.",
          "☐ **8.** Check results by placement. If one placement brings lots of cheap clicks but no sales, look closer at it.",
          "☐ **9.** Past buyers are excluded from prospecting, so you can see true new-customer performance",
          "☐ **10.** Your audience location matches where you actually ship",
        ],
      },
      { type: "h3", text: "Stage 3: Ad-to-page match (points 11 to 14)" },
      "The ad makes a promise. The page has to keep it within seconds.",
      {
        type: "ul",
        items: [
          "☐ **11.** The product in the ad is the first thing people see on the landing page",
          "☐ **12.** The offer in the ad, such as a discount or bundle, appears clearly on the page",
          "☐ **13.** The headline on the page continues the message of the ad, not a generic homepage line",
          "☐ **14.** The ad links to a product or landing page, not your homepage, unless the ad is about your whole range",
        ],
      },
      "**Example:** an ad promises \"Buy 2, get 1 free\" on a skincare serum, but the link goes to the homepage, with a different hero product and no mention of the offer. Most people leave.",
      { type: "h3", text: "Stage 4: Landing page (points 15 to 19)" },
      "Most Meta traffic is on mobile. Test every point on your own phone, on mobile data, not office Wi-Fi.",
      {
        type: "ul",
        items: [
          "☐ **15.** The page loads fast on mobile. Slow pages lose people before they see anything.",
          "☐ **16.** Price, main benefit and the \"Add to cart\" button are visible without scrolling far",
          "☐ **17.** Product photos and videos clearly show what people get, including size and scale",
          "☐ **18.** The page answers the obvious questions: who it's for, how to use it, what's included",
          "☐ **19.** No pop-ups block the page in the first few seconds",
        ],
      },
      { type: "h3", text: "Stage 5: Offer and price (points 20 to 23)" },
      "Sometimes the page works fine, but the offer doesn't give people enough reason to buy now.",
      {
        type: "ul",
        items: [
          "☐ **20.** The price is clear, with no surprises later",
          "☐ **21.** Shipping costs are shown early. Unexpected shipping fees at checkout are a classic reason people leave.",
          "☐ **22.** There is a clear reason to buy now, such as a bundle, a gift or a limited-time offer, used honestly",
          "☐ **23.** Your price makes sense next to similar products, or the page explains why it is worth more",
        ],
      },
      { type: "h3", text: "Stage 6: Trust (points 24 to 26)" },
      "Cold traffic from Meta often hasn't heard of you. They need reasons to trust a new brand.",
      {
        type: "ul",
        items: [
          "☐ **24.** Real reviews, ratings or customer photos are visible on the product page",
          "☐ **25.** The return, exchange and refund policy is easy to find and easy to understand",
          "☐ **26.** Contact details are clear: a phone number, WhatsApp, email or an address",
        ],
      },
      { type: "h3", text: "Stage 7: Checkout (points 27 to 30)" },
      "People who reach checkout already want to buy. Don't lose them now.",
      {
        type: "ul",
        items: [
          "☐ **27.** Guest checkout is allowed. Forcing account creation adds friction.",
          "☐ **28.** Popular payment options are available, such as UPI, cards and, where it makes sense for you, cash on delivery",
          "☐ **29.** The checkout has as few steps and form fields as possible",
          "☐ **30.** You have tested the full checkout yourself recently, on mobile, from ad click to thank-you page",
        ],
      },
      `And for brands that see lots of abandoned carts: make sure you have a [Retention](${RETENTION_POST}) or remarketing setup, plus email or WhatsApp follow-ups, so interested visitors get a reminder.`,

      { type: "h2", text: "What to fix first" },
      "Don't try to fix all 30 points at once. Work in this order:",
      {
        type: "ol",
        items: [
          "**Tracking.** If it is broken, every other number is wrong. Fix it first.",
          "**The biggest leak.** Use the stage table above, and fix the step with the largest drop.",
          "**Quick wins.** Shipping cost shown early, guest checkout, reviews on the page and ad-to-page match are usually fast to fix.",
          "**Bigger projects.** Page speed, a new landing page or a new offer take longer, but often have the biggest impact.",
          "**Then the ads.** Once the funnel works, new creatives and more budget actually turn into sales.",
        ],
      },

      { type: "h2", text: "Worked example: diagnosing a leaking funnel" },
      "An illustration with round numbers.",
      "A D2C brand sees 2,000 link clicks in 30 days, but only 8 sales. Here is its funnel:",
      {
        type: "table",
        head: ["Step", "Number", "Kept from previous step"],
        rows: [
          ["Link clicks", "2,000", ""],
          ["Landing page views", "1,300", "65%"],
          ["Adds to cart", "120", "9%"],
          ["Checkouts initiated", "60", "50%"],
          ["Purchases", "8", "13%"],
        ],
      },
      "**What stands out:** half of the people who add to cart start checkout, which is healthy. But only 8 of 60 people who start checkout finish it. Most visitors never add to cart, so a low number there is expected. Losing 52 of 60 people who were ready to pay is the leak to fix first.",
      "**What the team found when testing checkout on a phone:**",
      {
        type: "ul",
        items: [
          "A shipping fee appeared only on the last step",
          "Cash on delivery was not available, even though many of their customers prefer it",
          "The checkout forced people to create an account",
        ],
      },
      "**What they changed:** showed shipping cost on the product page, added cash on delivery, and turned on guest checkout.",
      "The ads didn't change at all. The funnel did.",

      { type: "h2", text: "5 mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Blaming the ads first.** If people click but don't buy, the ad has already done its job of getting attention.",
          "**Changing everything at once.** Fix one stage at a time, so you know what worked.",
          "**Testing on desktop only.** Most of your Meta traffic is on mobile.",
          "**Optimising campaigns for clicks.** Meta will find you people who click, not people who buy.",
          "**Ignoring tracking.** A broken Purchase event can make a working funnel look broken, and stop Meta from learning who your buyers are.",
        ],
      },
      `Once your funnel is fixed, check that each sale is profitable with [what is break-even ROAS](${BREAK_EVEN_POST}), and keep feeding it fresh ads with [how to test Meta ad creatives](${CREATIVE_TEST_POST}).`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Why are my Meta ads getting clicks but no sales?",
            a: "Your Meta ads are likely getting clicks but no sales because something after the click is stopping people. Common causes are broken purchase tracking, low-quality clicks, a landing page that doesn't match the ad, a slow mobile page, unclear pricing or shipping costs, and a complicated checkout. Check tracking first.",
          },
          {
            q: "How do I check if my Meta Pixel is tracking purchases?",
            a: "Check your Meta Pixel by placing a test order and confirming the Purchase event appears in Events Manager with the correct value. Then compare your store's orders with the purchases Meta reports for the same period. If your store shows sales that Meta doesn't, your tracking needs fixing, ideally with Conversions API as well.",
          },
          {
            q: "What is a good conversion rate for Meta Ads traffic?",
            a: "There is no single good conversion rate for Meta Ads traffic, because it depends on your product, price and audience. Instead of chasing a benchmark, compare each funnel step with your own history, and find the step with the biggest drop. That step is where improvements will have the most impact.",
          },
          {
            q: "Should I change my ads if I'm getting clicks but no sales?",
            a: "Not first. If people are clicking, your ads are already doing the job of getting attention. Check tracking, landing page, offer, trust and checkout before changing creatives. Only change the ads if they promise something the page doesn't deliver, or if they attract the wrong people.",
          },
          {
            q: "Why do people add to cart but not buy?",
            a: "People usually add to cart but don't buy because of a surprise or friction at checkout. Common causes include shipping costs shown too late, missing payment options such as UPI or cash on delivery, forced account creation, too many form fields, or not enough trust in a brand they don't know yet.",
          },
        ],
      },

      { type: "h2", text: "Want a second pair of eyes on your funnel?" },
      "We check the full funnel, not just the ads, in every account review.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will find where your Meta traffic is leaking, from click to checkout, and show you what to fix first.`,
    ],
  },
  {
    slug: "meta-ads-retention-campaign",
    title: "Meta Ads Retention Campaigns: How to Get More Repeat Purchases",
    metaTitle: "Meta Ads Retention Campaigns: How to Get Repeat Purchases",
    metaDescription:
      "Learn how to set up a Meta Ads retention campaign for past buyers, what ads to run, and how to measure it, so customers come back and buy again.",
    excerpt:
      "The people who already bought from you are often your cheapest next sale. Here is how to set up a Meta Ads retention campaign, five ad types to run in it, and how to measure what it is really worth.",
    date: "2026-12-25",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/meta-ads-retention-campaign.webp",
    image: {
      src: "/blog/meta-ads-retention-campaign.webp",
      alt: "Meta Ads retention campaign for repeat purchases",
      title: "Meta Ads Retention Campaigns: How to Get More Repeat Purchases",
      description: "How to set up, run and measure a Meta Ads retention campaign for past buyers.",
      width: 1200,
      height: 628,
    },
    content: [
      "If most of your Meta budget goes into finding new customers, keep reading, because the people who already bought from you are often your cheapest next sale.",
      {
        type: "callout",
        text: "**Quick answer:** A **Meta Ads retention campaign** targets only people who have already bought from your brand, to get them to buy again. Keep it separate from prospecting, build it on a customer list or purchaser audience, and show past buyers different ads: exclusive offers, new arrivals, bundles, cross-sells and repeat-purchase reminders.",
      },
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "Why retention needs its own campaign",
          "How to set up the audiences and structure, step by step",
          "Five types of retention ads, with examples",
          "How to time your ads to your customers' buying cycle",
          "How to measure what retention is really worth",
        ],
      },
      `This is the second foundation campaign in our A3 Flywheel, which we run across the 20+ ad accounts we manage at Acquirely. The first is a Prospecting CBO campaign for new customers. See the full setup in our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is a Meta Ads retention campaign?" },
      "A **Meta Ads retention campaign** is a campaign that only shows ads to your **existing customers**. Its goal is not to find new buyers, but to generate more revenue from people who already trust your brand, by getting them to buy again, buy more, or try another product.",
      "The objective is simple: **bring past customers back and increase their lifetime value.**",

      { type: "h2", text: "Why retention needs its own campaign" },
      "In our setup, Prospecting and Retention have completely different jobs:",
      {
        type: "table",
        head: ["", "🎯 Prospecting CBO", "🔁 Retention"],
        rows: [
          ["Who it reaches", "Net-new customers only", "Past buyers only"],
          ["Audience", "Broad, with all past buyers excluded", "Customer list and purchaser audiences"],
          ["Goal", "Acquire new customers", "Repeat purchases and higher lifetime value"],
          ["Typical ads", "New creative Packs, problem and proof hooks", "Exclusive offers, new arrivals, bundles, cross-sells"],
          ["Key metric", "Cost of acquiring a new customer", "Repeat revenue and returning-customer ROAS"],
        ],
      },
      "Keeping them apart matters for three reasons:",
      {
        type: "ol",
        items: [
          "**Prospecting stays focused on new customers.** If past buyers sit in prospecting, Meta spends acquisition budget on people who already bought, because they are the easiest sales.",
          "**You see your real acquisition cost.** Mixing repeat buyers into prospecting makes it look cheaper to acquire customers than it really is.",
          "**Past buyers get the right message.** Someone who already owns your product doesn't need the same ad as someone who has never heard of you.",
        ],
      },

      { type: "h2", text: "How to set up a Meta retention campaign in 5 steps" },
      { type: "h3", text: "Step 1: Build your customer audiences" },
      "You need an audience made up of people who have bought from you. Use two sources together:",
      {
        type: "ul",
        items: [
          "**Customer list:** export your past buyers' emails and phone numbers from Shopify, your CRM or your order system, and upload them as a **Custom Audience** in Ads Manager. This covers all-time buyers, including offline or marketplace customers you can contact.",
          "**Website purchasers:** create a **website Custom Audience** of people who completed a purchase, using your Meta Pixel and Conversions API data. Website audiences can only look back a limited time, so the customer list is what keeps older buyers included.",
        ],
      },
      "Combine both into one \"All past buyers\" audience. Refresh the customer list regularly, at least once a month, so new buyers are added.",
      { type: "h3", text: "Step 2: Exclude this audience from prospecting" },
      "Use the same \"All past buyers\" audience as an **exclusion** in your Prospecting campaign. This is what keeps acquisition and retention cleanly separated.",
      { type: "h3", text: "Step 3: Create the Retention campaign" },
      {
        type: "ul",
        items: [
          "**Objective:** Sales, optimised for purchases",
          "**Audience:** your past buyers only",
          "**Placements:** Advantage+ placements usually work fine",
          "**Structure:** start with one ad set. If your customer base is large, split it by how recently people bought (see Step 5).",
        ],
      },
      { type: "h3", text: "Step 4: Set a sensible budget" },
      "Your retention audience is much smaller than your prospecting audience, so it needs much less budget. Spend too much, and the same customers see your ads over and over.",
      "Start modestly, and increase only while frequency stays reasonable and returning-customer results hold up. Your audience size, not your ambition, sets the ceiling.",
      { type: "h3", text: "Step 5: Segment by recency (once you have scale)" },
      "Larger brands can split past buyers by how recently they bought, and show each group a different message:",
      {
        type: "table",
        head: ["Segment", "Who", "What to show"],
        rows: [
          ["🆕 Recent buyers", "Bought in the last 30 days", "How-to content, cross-sells, \"complete the set\""],
          ["⏳ Due to buy again", "Bought around one buying cycle ago", "Replenishment reminders, new arrivals"],
          ["💤 Lapsed buyers", "Haven't bought in a long time", "Exclusive comeback offers, \"what's new since you've been away\""],
        ],
      },
      "If your customer list is small, keep it as one ad set. Splitting a small audience too far makes each ad set too small to deliver well.",

      { type: "h2", text: "What to run in a retention campaign: 5 ad types" },
      "Past buyers already know your brand, so the message has to change. These are the five types of retention ads we use most.",
      { type: "h3", text: "1. Exclusive or custom offers for existing customers" },
      "Make past buyers feel like insiders, not like everyone else in the feed.",
      "**Example:** \"You're one of our first 5,000 customers. Here's early access to the winter collection, 48 hours before anyone else.\"",
      { type: "h3", text: "2. New arrival creatives" },
      "Give customers a reason to come back by showing them what's new since their last order.",
      "**Example:** \"New in: the two scents you asked for. Same formula, new fragrance.\"",
      { type: "h3", text: "3. Bundle offers" },
      "Bundles raise order value and introduce customers to more of your range.",
      "**Example:** \"Loved the cleanser? Add the serum and SPF, and save 15% on the full routine.\"",
      { type: "h3", text: "4. Cross-sell and upsell offers" },
      "Show products that naturally go with what they already bought, or a premium upgrade.",
      "**Example:** \"You bought the sofa. Here are the cushion covers made to match it.\"",
      { type: "h3", text: "5. Repeat-purchase messaging" },
      "For products that run out, remind customers at the right time to reorder.",
      "**Example:** \"Your 30-day supply is probably running low. Reorder in two taps.\"",
      "All examples are illustrations. Adapt them to your products and customers.",

      { type: "h2", text: "Time your ads to your buying cycle" },
      "Retention works best when the ad arrives around the time a customer is ready to buy again.",
      {
        type: "table",
        head: ["Product type", "Typical buying pattern", "Best retention angle"],
        rows: [
          ["Consumables (skincare, supplements, coffee, pet food)", "Regular, predictable reorders", "Replenishment reminders, subscriptions"],
          ["Fashion and accessories", "Seasonal, driven by new styles", "New arrivals, early access, styling ideas"],
          ["Kids' products and toys", "Changes as the child grows", "Next-stage products, gifting occasions"],
          ["Home and furniture", "Infrequent, high value", "Cross-sells, accessories, room completion"],
          ["Gifting brands", "Around festivals and occasions", "Occasion reminders: Diwali, Rakhi, birthdays"],
        ],
      },
      "Work out your own average time between first and second purchase from your order data. That number tells you when your \"due to buy again\" segment starts.",

      { type: "h2", text: "How to measure a retention campaign" },
      "Retention ROAS usually looks much higher than prospecting ROAS, because past buyers are easier to convert. That is normal, but it can also be misleading. Some of those customers would have bought again anyway.",
      "Track these metrics together:",
      {
        type: "table",
        head: ["Metric", "Why it matters"],
        rows: [
          ["Retention campaign ROAS", "How efficient the campaign is on Meta's reported numbers"],
          ["Repeat purchase rate", "The share of customers who buy more than once, across your whole store"],
          ["Average time to second purchase", "Whether customers come back faster"],
          ["Average order value of returning customers", "Whether bundles and cross-sells are working"],
          ["Frequency", "Whether you are showing the same customers too many ads"],
        ],
      },
      "The real test is whether your **overall repeat purchase rate and returning-customer revenue go up** after you start the campaign, not just whether Ads Manager shows a high ROAS.",
      "If you want to go further, Meta's lift tests can measure how many extra purchases your ads actually caused, compared with a group that didn't see them.",

      { type: "h2", text: "6 retention campaign mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Leaving past buyers in prospecting.** Your prospecting budget drifts to easy repeat sales, and your acquisition cost looks better than it is.",
          "**Showing customers the same ads as new prospects.** They already know who you are. Show them what's new, what's next, or what goes with what they bought.",
          "**Overspending on a small audience.** Frequency climbs fast and customers get annoyed. Let audience size set the budget.",
          "**Discounting every repeat order.** Constant discounts train customers to wait for them. Use exclusivity, early access and bundles too.",
          "**Never refreshing the customer list.** New buyers won't be in the audience, and they will keep seeing prospecting ads instead.",
          "**Judging it on ROAS alone.** Check repeat purchase rate and returning-customer revenue across the whole store.",
        ],
      },
      `Working out how much you can afford to spend per order? Read [what is break-even ROAS](${BREAK_EVEN_POST}).`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is a retention campaign in Meta Ads?",
            a: "A retention campaign in Meta Ads is a campaign that shows ads only to people who have already bought from your brand. Its goal is to get them to buy again, buy more or try another product. It runs separately from prospecting, which focuses only on finding new customers.",
          },
          {
            q: "How do you target past customers on Meta?",
            a: "Target past customers on Meta with Custom Audiences. Upload your customer list of emails and phone numbers, and create a website Custom Audience of people who purchased, using your Meta Pixel. Combine both into one past-buyers audience, and refresh the customer list at least once a month.",
          },
          {
            q: "How much should you spend on retention ads?",
            a: "Spend on retention ads should be much lower than on prospecting, because your customer audience is much smaller. Start modestly and increase only while frequency stays reasonable and returning-customer results hold up. Overspending on a small audience shows the same customers too many ads and wastes budget.",
          },
          {
            q: "Should you exclude past buyers from prospecting campaigns?",
            a: "Yes, you should exclude past buyers from prospecting campaigns. Otherwise Meta spends acquisition budget on people who already bought, because they are easier to convert. Excluding them keeps prospecting focused on new customers and shows you your true acquisition cost, while retention handles past buyers.",
          },
          {
            q: "What ads work best for repeat purchases?",
            a: "The ads that work best for repeat purchases give past buyers a new reason to come back. Exclusive offers, early access to new arrivals, bundles, cross-sells that match their first purchase, and well-timed reorder reminders usually work better than the same ads you show to new prospects.",
          },
        ],
      },

      { type: "h2", text: "Want more revenue from customers you already have?" },
      "Most brands we audit are either missing a retention campaign or mixing past buyers into prospecting.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your account and set up a Prospecting and Retention structure based on the A3 Flywheel.`,
    ],
  },
  {
    slug: "break-even-roas",
    title: "What Is Break-Even ROAS? (With Examples)",
    metaTitle: "What Is Break-Even ROAS? Formula and Examples (2027)",
    metaDescription:
      "Learn what break-even ROAS is, how to calculate it with a simple formula, and see worked examples, including GST and COD adjustments for India.",
    excerpt:
      "A \"good\" ROAS can still lose you money on every order. Here is the break-even ROAS formula, three worked D2C examples, and the GST, COD and returns adjustments most brands forget.",
    date: "2026-12-23",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/break-even-roas.webp",
    image: {
      src: "/blog/break-even-roas.webp",
      alt: "Break-even ROAS formula and examples",
      title: "What Is Break-Even ROAS? (With Examples)",
      description: "Break-even ROAS = 1 ÷ profit margin, with worked examples for D2C brands.",
      width: 1200,
      height: 628,
    },
    content: [
      "If you are judging your Meta Ads by ROAS alone, read this first, because a \"good\" ROAS can still lose you money on every order.",
      {
        type: "callout",
        text: "**Quick answer:** **Break-even ROAS** is the minimum return on ad spend you need to cover all your costs and make zero profit. The formula is **Break-even ROAS = 1 ÷ profit margin before ad spend**. For example, if you keep 40% of each sale after product, shipping and other costs, your break-even ROAS is 1 ÷ 0.40 = **2.5**.",
      },
      "Anything above your break-even ROAS is profit. Anything below it means your ads are losing money, even if the ROAS number looks healthy.",
      `**Want your number in 30 seconds?** Use our free [ecommerce calculator](${CALCULATOR_URL}). Enter your price and costs, and it works out your margin for you.`,
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "What break-even ROAS means, and how it differs from ROAS",
          "The simple formula, step by step",
          "Three worked examples for different D2C products",
          "The adjustments most Indian D2C brands forget: GST, COD and returns",
          "How to use break-even ROAS to make better Meta Ads decisions",
        ],
      },
      { type: "toc" },

      { type: "h2", text: "What is break-even ROAS?" },
      "**Break-even ROAS** is the return on ad spend at which your ads pay for themselves exactly. At this point, the profit from each sale covers the ad cost, but nothing is left over. Above it, you make money. Below it, you lose money.",
      { type: "h3", text: "ROAS vs break-even ROAS" },
      {
        type: "table",
        head: ["", "ROAS", "Break-even ROAS"],
        rows: [
          ["What it is", "Revenue ÷ ad spend", "1 ÷ profit margin before ads"],
          ["What it tells you", "How much revenue each ₹1 of ads brings in", "The minimum ROAS you need to avoid losing money"],
          ["Where it comes from", "Ads Manager", "Your own costs and margins"],
          ["Changes with", "Ad performance", "Your pricing and costs"],
        ],
      },
      "ROAS on its own means very little. A ROAS of 2.5 is excellent for a product with a 70% margin, and a loss for a product with a 30% margin. You only know if your ROAS is good when you compare it with your break-even ROAS.",

      { type: "h2", text: "The break-even ROAS formula" },
      {
        type: "callout",
        text: "**Break-even ROAS = 1 ÷ profit margin before ad spend**",
      },
      "Where **profit margin before ad spend = (selling price − all costs except ads) ÷ selling price**.",
      "\"All costs except ads\" usually includes:",
      {
        type: "ul",
        items: [
          "Product cost (manufacturing or purchase price)",
          "Packaging",
          "Shipping and fulfilment",
          "Payment gateway fees",
          "Returns, refunds and exchanges",
          "Any discount you give on the order",
        ],
      },
      { type: "h3", text: "Break-even CPA: the same idea as a cost" },
      "If you prefer to think in cost per purchase, use this:",
      "**Break-even CPA = selling price − all costs except ads**",
      "That is the most you can pay Meta for one sale before you start losing money.",

      { type: "h2", text: "How to calculate break-even ROAS: 4 steps" },
      {
        type: "ol",
        items: [
          "**Start with your selling price** per order, after any discount, and without GST.",
          "**Add up every cost except ads:** product, packaging, shipping, payment gateway fees and an allowance for returns.",
          "**Work out your profit margin:** (price − costs) ÷ price.",
          "**Divide 1 by that margin.** The result is your break-even ROAS.",
        ],
      },
      `Or skip the maths: enter your numbers in our free [ecommerce calculator](${CALCULATOR_URL}).`,

      { type: "h2", text: "Break-even ROAS examples" },
      "These are illustrative numbers for three common D2C products. Use your own costs.",
      { type: "h3", text: "Example 1: A skincare serum (high margin)" },
      {
        type: "table",
        head: ["Item", "Amount"],
        rows: [
          ["Selling price (without GST)", "₹1,000"],
          ["Product cost", "₹200"],
          ["Packaging", "₹40"],
          ["Shipping", "₹80"],
          ["Payment gateway (2%)", "₹20"],
          ["**Total costs before ads**", "**₹340**"],
          ["**Profit before ads**", "**₹660**"],
          ["**Profit margin**", "**66%**"],
          ["**Break-even ROAS**", "**1 ÷ 0.66 = 1.52**"],
          ["**Break-even CPA**", "**₹660**"],
        ],
      },
      "This brand starts making profit at any ROAS above about 1.5.",
      { type: "h3", text: "Example 2: A sofa (low margin, high price)" },
      {
        type: "table",
        head: ["Item", "Amount"],
        rows: [
          ["Selling price (without GST)", "₹20,000"],
          ["Product cost", "₹11,000"],
          ["Shipping and installation", "₹2,500"],
          ["Payment gateway (2%)", "₹400"],
          ["**Total costs before ads**", "**₹13,900**"],
          ["**Profit before ads**", "**₹6,100**"],
          ["**Profit margin**", "**30.5%**"],
          ["**Break-even ROAS**", "**1 ÷ 0.305 = 3.28**"],
          ["**Break-even CPA**", "**₹6,100**"],
        ],
      },
      "Here, a ROAS of 3 looks fine in Ads Manager, but it is actually losing money.",
      { type: "h3", text: "Example 3: A kurta (with returns)" },
      {
        type: "table",
        head: ["Item", "Amount"],
        rows: [
          ["Selling price (without GST)", "₹1,500"],
          ["Product cost", "₹600"],
          ["Packaging", "₹30"],
          ["Shipping", "₹100"],
          ["Payment gateway (2%)", "₹30"],
          ["Returns allowance (10% of price)", "₹150"],
          ["**Total costs before ads**", "**₹910**"],
          ["**Profit before ads**", "**₹590**"],
          ["**Profit margin**", "**39.3%**"],
          ["**Break-even ROAS**", "**1 ÷ 0.393 = 2.54**"],
          ["**Break-even CPA**", "**₹590**"],
        ],
      },
      "Without the returns allowance, this brand would think its break-even ROAS was about 2.0, and underestimate it.",
      { type: "h3", text: "The three examples side by side" },
      {
        type: "table",
        head: ["Product", "Margin", "Break-even ROAS"],
        rows: [
          ["Skincare serum", "66%", "1.52"],
          ["Kurta", "39.3%", "2.54"],
          ["Sofa", "30.5%", "3.28"],
        ],
      },
      "The same ROAS of 2.5 is a healthy profit for the serum, almost exactly break-even for the kurta, and a loss for the sofa.",

      { type: "h2", text: "3 adjustments most Indian D2C brands forget" },
      { type: "h3", text: "1. GST in your purchase value" },
      "Many stores send the **GST-inclusive** order value to Meta. If so, the ROAS in Ads Manager is higher than your real ROAS, because part of that revenue goes to tax, not to you.",
      "**Fix:** either send purchase values without GST, or raise your break-even ROAS to match what Meta reports.",
      "Example with 18% GST: the serum's break-even ROAS of 1.52 becomes **1.52 × 1.18 = 1.79** when you compare it with GST-inclusive ROAS in Ads Manager. Check the GST rate for your own products with your accountant.",
      { type: "h3", text: "2. COD orders that never get delivered (RTO)" },
      "Meta counts a purchase when the order is placed. But if a cash-on-delivery order is refused or returned to origin, you never get paid, and you often pay shipping both ways.",
      "**Simple adjustment:** divide your break-even ROAS by the share of orders that actually get delivered.",
      "Example: with 20% RTO, the serum's break-even ROAS of 1.52 becomes **1.52 ÷ 0.8 = 1.9**. This still ignores the extra return shipping cost, so treat it as the minimum.",
      "With both GST and 20% RTO, the serum needs a ROAS of about **2.24** in Ads Manager just to break even. That is almost 50% higher than the 1.52 most brands would assume.",
      { type: "h3", text: "3. Discounts and offers" },
      "A 20% off sale cuts your margin, so it raises your break-even ROAS. Recalculate it for every major offer. A ROAS that was profitable at full price may not be profitable during a sale.",

      { type: "h2", text: "Break-even ROAS vs target ROAS" },
      "Break-even means zero profit. Your **target ROAS** should be higher, so you actually make money.",
      "**Target ROAS = 1 ÷ (profit margin before ads − profit margin you want to keep)**",
      "Example: the serum has a 66% margin. If you want to keep 20% of revenue as profit after ads, your target ROAS is 1 ÷ (0.66 − 0.20) = **2.17**.",
      {
        type: "table",
        head: ["Metric", "Serum example"],
        rows: [
          ["Break-even ROAS", "1.52"],
          ["Target ROAS for 20% profit", "2.17"],
          ["ROAS where you lose money", "Below 1.52"],
        ],
      },
      { type: "h3", text: "A note on repeat customers" },
      "If your customers buy again and again, you may accept a first-order ROAS close to break-even, because the profit comes from later orders. That is a deliberate decision, not an accident. Track it with a separate Retention campaign, so you can see what repeat customers are really worth.",

      { type: "h2", text: "How to use break-even ROAS in your Meta Ads decisions" },
      "Once you know your break-even and target ROAS, every decision gets easier:",
      {
        type: "table",
        head: ["Your ROAS", "What it means", "What to do"],
        rows: [
          ["🟢 Above target ROAS", "Profitable", "Consider scaling, gradually"],
          ["🟡 Between break-even and target", "Making some money, below goal", "Improve creatives, offer or landing page before scaling"],
          ["🔴 Below break-even", "Losing money on each sale", "Fix it, or cut spend, unless it is a deliberate first-order loss"],
        ],
      },
      "Use it at every level:",
      {
        type: "ul",
        items: [
          "**Account level:** is Meta Ads profitable overall?",
          "**Campaign level:** is prospecting profitable, or only retention?",
          `**Ad set and creative level:** which new creatives clear break-even after their [test period](${CREATIVE_TEST_POST})?`,
          `**Day level:** which days of the week consistently fall below break-even? See [day-of-week budgeting on Meta Ads](${DAY_BUDGET_POST}).`,
        ],
      },
      { type: "h3", text: "Use blended numbers, not just Ads Manager" },
      "Ads Manager only shows the sales Meta can attribute to its ads. For a fuller picture, also check your **blended ROAS**: total store revenue ÷ total ad spend, over the same period. If blended ROAS is above break-even but Meta's reported ROAS is not, your ads may be doing more than Meta can track.",

      { type: "h2", text: "5 break-even ROAS mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Using gross margin only.** Product cost isn't your only cost. Include shipping, packaging, payment fees and returns.",
          "**Forgetting GST.** If your purchase value includes GST, your real ROAS is lower than Ads Manager shows.",
          "**Ignoring COD and RTO.** Undelivered orders still count as purchases in Meta.",
          "**Using one number for every product.** A sofa and a cushion cover have very different margins. Calculate break-even ROAS by product or category.",
          "**Never updating it.** Costs, shipping rates and discounts change. Recalculate at least every quarter, and before every big sale.",
        ],
      },
      `**Make this easy:** bookmark our free [ecommerce calculator](${CALCULATOR_URL}) and run your numbers whenever your costs or prices change.`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is a good break-even ROAS?",
            a: "There is no universal good break-even ROAS, because it depends entirely on your margins. A product with a 66% margin breaks even at a ROAS of about 1.5, while one with a 30% margin needs about 3.3. A lower break-even ROAS is better, because it gives your ads more room to be profitable.",
          },
          {
            q: "How do you calculate break-even ROAS?",
            a: "Calculate break-even ROAS by dividing 1 by your profit margin before ad spend. First, subtract all costs except ads, such as product, packaging, shipping, payment fees and returns, from your selling price. Divide that profit by the price to get your margin. Then divide 1 by the margin.",
          },
          {
            q: "What is the difference between ROAS and break-even ROAS?",
            a: "ROAS is the revenue your ads generate for every ₹1 spent, taken from Ads Manager. Break-even ROAS is the minimum ROAS you need to avoid losing money, worked out from your own costs. You need both: ROAS tells you how ads are performing, and break-even ROAS tells you whether that is profitable.",
          },
          {
            q: "Should break-even ROAS include GST?",
            a: "Your margin calculation should use revenue without GST, because GST is not your money. But if your store sends GST-inclusive purchase values to Meta, multiply your break-even ROAS by 1 plus the GST rate before comparing it with Ads Manager. At 18% GST, a break-even ROAS of 1.52 becomes about 1.79.",
          },
          {
            q: "What is break-even CPA?",
            a: "Break-even CPA is the maximum you can pay for one sale before you lose money on it. It equals your selling price minus all costs except ads. For example, if you sell a product for ₹1,000 and your costs are ₹340, your break-even CPA is ₹660.",
          },
        ],
      },

      { type: "h2", text: "Not sure if your ads are actually profitable?" },
      "Most brands we audit are measuring ROAS without a clear break-even number, and some are losing money without realising it.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will work out your real break-even ROAS, including GST and COD, and show you where your Meta budget is and isn't profitable.`,
    ],
  },
  {
    slug: "meta-ad-hook-examples-d2c",
    title: "25+ Meta Ad Hook Examples for D2C Brands",
    metaTitle: "25+ Meta Ad Hook Examples for D2C Brands (2027)",
    metaDescription:
      "Ready-to-use Meta ad hooks for D2C brands: 30 templates with examples for skincare, fashion, food and home, plus how to test them on Meta.",
    excerpt:
      "The first line of an ad decides whether anyone sees the rest. Here are 30 hook templates in six types, each with a D2C example you can adapt, plus how to test them.",
    date: "2026-12-21",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/meta-ad-hook-examples-d2c.webp",
    image: {
      src: "/blog/meta-ad-hook-examples-d2c.webp",
      alt: "Meta ad hook examples for D2C brands",
      title: "25+ Meta Ad Hook Examples for D2C Brands",
      description: "30 Meta ad hook templates for D2C brands, in six types, with an example for each.",
      width: 1200,
      height: 628,
    },
    content: [
      "Save this list before you brief your next batch of ads, because the first line of an ad decides whether anyone sees the rest.",
      {
        type: "callout",
        text: "**Quick answer:** A **Meta ad hook** is the first line of copy, or the first 1 to 3 seconds of a video, that stops someone scrolling. The best hooks for D2C brands name a specific problem, spark curiosity, show proof or lead with a clear offer. Below are 30 hook templates in six types, each with a D2C example you can adapt.",
      },
      "We test new hooks every week across the 20+ ad accounts we manage at Acquirely. A strong hook is often the cheapest way to revive an idea that has stopped working.",
      "In this post, you will get:",
      {
        type: "ul",
        items: [
          "30 ready-to-adapt hook templates for D2C brands",
          "Real-style examples for skincare, fashion, food, home and kids' products",
          "When to use each type of hook",
          "How to test hooks properly on Meta",
        ],
      },
      "**How to use this list:** pick three or four hooks from different types, adapt them to your product, and test them in the same week. Fill in the [brackets] with your own product, customer and numbers.",
      { type: "toc" },

      { type: "h2", text: "What makes a good Meta ad hook?" },
      "A good hook does three things in under three seconds:",
      {
        type: "ol",
        items: [
          "**Stops the scroll** with a pattern break: a bold line, a surprising visual or a direct question",
          "**Speaks to one person**, so the right buyer thinks \"this is about me\"",
          "**Creates a reason to keep watching**, by promising an answer, a result or a reveal",
        ],
      },
      `After the [Andromeda update](${ANDROMEDA_POST}), the hook does even more work. Meta reads what your ad shows and says to work out who it suits. A specific hook, such as one that names a skin type or a parenting problem, helps Meta find the right audience.`,

      { type: "h2", text: "Problem hooks (1 to 5)" },
      "Problem hooks work because they make the right buyer feel seen in the first second. Use them when your product solves a clear, everyday pain.",
      `**1. "If you [have this problem], stop scrolling."** Example: "If your skin feels tight an hour after washing, stop scrolling."`,
      `**2. "Still [doing the frustrating thing]?"** Example: "Still re-ironing your shirts before every meeting?"`,
      `**3. "The reason your [result] isn't working isn't what you think."** Example: "The reason your hair fall isn't stopping isn't your shampoo."`,
      `**4. "[Number] signs you need a new [product]."** Example: "3 signs your pillow is the reason you wake up tired."`,
      `**5. "Every [customer type] knows this feeling."** Example: "Every parent knows the 6 pm 'I'm bored' meltdown."`,

      { type: "h2", text: "Curiosity and pattern-break hooks (6 to 10)" },
      "Curiosity hooks open a gap the viewer wants to close. Pattern breaks stop the scroll with something unexpected. Both work well for video.",
      `**6. "I didn't expect this to work."** Example: "I didn't expect a ₹499 serum to beat my ₹3,000 one."`,
      `**7. "Nobody talks about this [product] mistake."** Example: "Nobody talks about the mistake that ruins non-stick pans."`,
      `**8. "Watch what happens when [unexpected action]."** Example: "Watch what happens when we pour coffee on this sofa fabric."`,
      `**9. "This is the [product] [type of person] keep asking about."** Example: "This is the kurta my office keeps asking about."`,
      `**10. "Don't buy [product category] until you see this."** Example: "Don't buy another water bottle until you see this lid."`,

      { type: "h2", text: "Social proof and result hooks (11 to 15)" },
      "Proof hooks borrow trust from other customers. Use them once you have real reviews, numbers or repeat buyers. Only use numbers you can back up.",
      `**11. "[Number] people bought this last month. Here's why."** Example: "12,000 families bought this kit last month. Here's why."`,
      `**12. "I tried [product] for [time period]. Here's what happened."** Example: "I used this sunscreen every day for 30 days. Here's my skin now."`,
      `**13. "The [product] with [number] five-star reviews."** Example: "The bedsheet with 4,000+ five-star reviews."`,
      `**14. "Why our customers come back for a [second/third] one."** Example: "Why 1 in 3 customers comes back for a second puzzle."`,
      `**15. "Before vs after: [timeframe]."** Example: "Before vs after: two weeks with this hair oil."`,

      { type: "h2", text: "Founder and UGC hooks (16 to 20)" },
      "People trust people more than brands. Founder and customer-led hooks feel personal, which is why they often perform well as video.",
      `**16. "I started this brand because [personal reason]."** Example: "I started this brand because I couldn't find snacks my kids would actually eat."`,
      `**17. "We almost didn't launch this product."** Example: "We almost didn't launch this colour. Now it's our bestseller."`,
      `**18. "Honest review: [product] after [time]."** Example: "Honest review: this backpack after 6 months of daily commuting."`,
      `**19. "Things I wish I knew before buying [category]."** Example: "Things I wish I knew before buying my first air fryer."`,
      `**20. "POV: you finally found [the solution]."** Example: "POV: you finally found jeans that fit your waist and your hips."`,

      { type: "h2", text: "Offer hooks (21 to 24)" },
      "Offer hooks work best for warm audiences and sale periods. Lead with the offer only when it is genuinely strong, or it can cheapen the brand.",
      `**21. "[Offer] ends [time]. Here's what's included."** Example: "Our festive bundle ends Sunday. Here's everything inside."`,
      `**22. "Buy [X], get [Y], but only this week."** Example: "Buy 2 candles, get the third free, but only this week."`,
      `**23. "Your first [product] for [price]."** Example: "Your first month of protein bars for ₹299."`,
      `**24. "The bundle our customers build anyway."** Example: "The cleanser, serum and SPF trio most customers end up buying together."`,

      { type: "h2", text: "Comparison and objection hooks (25 to 30)" },
      "These hooks handle the doubt in the buyer's head before they even voice it. They work well for higher-priced products or crowded categories.",
      `**25. "[Your product] vs [the usual option]."** Example: "Our wooden puzzle vs another hour on a tablet."`,
      `**26. "Why is this [product] [higher price]? Here's the honest answer."** Example: "Why is this sofa ₹45,000? Here's what you're actually paying for."`,
      `**27. "You don't need [expensive alternative]. You need this."** Example: "You don't need a salon blow-dry. You need this brush."`,
      `**28. "Worried it won't [fit / work / suit you]?"** Example: "Worried it won't fit? Free exchanges on every size."`,
      `**29. "The gift for the [person] who has everything."** Example: "The gift for the dad who says he doesn't want anything."`,
      `**30. "Made for [specific person], not everyone."** Example: "Made for curly hair. Not straight, not wavy. Curly."`,

      { type: "h2", text: "Which hook type should you use?" },
      {
        type: "table",
        head: ["Hook type", "Best for", "Watch out for"],
        rows: [
          ["😣 Problem", "Products that fix a clear, everyday pain", "Being too negative or vague"],
          ["🤔 Curiosity and pattern break", "Video ads, new products, crowded feeds", "Clickbait that the ad doesn't pay off"],
          ["⭐ Social proof and results", "Brands with real reviews and repeat buyers", "Numbers you can't back up"],
          ["👤 Founder and UGC", "Building trust, telling the brand story", "Scripted lines that don't sound real"],
          ["🏷️ Offer", "Sale periods, warm audiences, bundles", "Training buyers to wait for discounts"],
          ["⚖️ Comparison and objection", "Higher prices, crowded categories, gifting", "Naming competitors directly"],
        ],
      },

      { type: "h2", text: "How to test hooks on Meta Ads" },
      "A hook only proves itself with real spend. Here is how to test them properly:",
      {
        type: "ol",
        items: [
          "**Pick hooks from different types.** Testing three versions of the same problem hook teaches you little. Test a problem hook against a proof hook and a founder hook.",
          "**Keep the rest of the ad similar** when you want to learn about the hook itself. Change the first line or first 3 seconds, and keep the body, offer and CTA close.",
          "**Launch them in a new ad set.** Put each week's batch of creatives in its own ad set, so new hooks don't disrupt your current winners.",
          "**Give them a fair test.** Set a minimum spend of about 1× your target Cost Per Result for 7 days, then remove it and let Meta decide.",
          `**Judge on results, not just attention.** Hook rate and CTR tell you if the hook stops the scroll. Cost per result and ROAS tell you if it sells. If you get [clicks but no sales](${CLICKS_NO_SALES_POST}), check the funnel before you blame the hook.`,
          `**Reuse the winners.** A winning hook can refresh a [tired ad](${FATIGUE_POST}). Try it on top of a different video, offer or format.`,
        ],
      },
      `The full process is in [how to test Meta ad creatives in 7 easy steps](${CREATIVE_TEST_POST}).`,

      { type: "h2", text: "5 hook mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Writing hooks for everyone.** \"Great skincare for all\" speaks to no one. Name the person or the problem.",
          "**Promising what the ad doesn't deliver.** Clickbait hooks raise CTR, then hurt conversion and trust.",
          "**Using made-up numbers.** Only use stats, reviews and results you can prove.",
          "**Putting the hook too late.** In video, the hook must land in the first one to three seconds, on screen and in sound.",
          `**Copying competitors' hooks word for word.** Borrow the structure, not the words. See [how to use the Meta Ad Library for competitor research](${AD_LIBRARY_POST}).`,
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is a hook in a Meta ad?",
            a: "A hook in a Meta ad is the opening line of copy, or the first one to three seconds of a video, designed to stop people scrolling. It decides whether anyone sees the rest of your ad. Strong hooks name a specific problem, spark curiosity, show proof or lead with a clear offer.",
          },
          {
            q: "What makes a good ad hook for D2C brands?",
            a: "A good ad hook for D2C brands is specific, fast and relevant to one type of buyer. It names a real problem, result or person, such as \"for curly hair\" or \"for busy parents\". It also creates a reason to keep watching, and the rest of the ad must deliver on what the hook promises.",
          },
          {
            q: "How long should a video ad hook be?",
            a: "A video ad hook should land in the first one to three seconds. Show the key visual and say or display the hook line straight away, because most people decide whether to keep watching almost instantly. Use on-screen text as well as sound, since many people watch without audio.",
          },
          {
            q: "How many hooks should you test at once?",
            a: "Test a few hooks from different types each week, rather than many versions of the same idea. For example, test a problem hook, a proof hook and a founder hook together. Launch them in a new ad set with a fair minimum spend for 7 days, then judge them on cost per result.",
          },
          {
            q: "Can you reuse a winning hook?",
            a: "Yes, reusing a winning hook is one of the best ways to refresh a fatigued ad. Keep the hook that stopped the scroll, and pair it with a new video, visual, offer or format. That way, you build on a proven idea instead of starting from scratch.",
          },
        ],
      },

      { type: "h2", text: "Need more hooks that actually convert?" },
      "Writing hooks is easy. Finding the ones that sell takes a steady testing system.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your creatives and show you how we build and test new hooks every week with the A3 Flywheel.`,
    ],
  },
  {
    slug: "creative-fatigue-meta-ads",
    title: "Creative Fatigue on Meta Ads: Signs, Causes and Fixes",
    metaTitle: "Creative Fatigue on Meta Ads: Signs, Causes and Fixes",
    metaDescription:
      "Is your best Meta ad getting more expensive? Learn the signs of creative fatigue, what causes it, and how to fix it without a sudden ROAS drop.",
    excerpt:
      "If an ad that used to be your best performer is slowly getting more expensive, creative fatigue is the most common cause. Here are the signs, the causes and the fixes.",
    date: "2026-12-19",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/creative-fatigue-meta-ads.webp",
    image: {
      src: "/blog/creative-fatigue-meta-ads.webp",
      alt: "Creative fatigue on Meta Ads: signs, causes and fixes",
      title: "Creative Fatigue on Meta Ads: Signs, Causes and Fixes",
      description: "A once-winning Meta ad fading, with the signs of creative fatigue and the fixes.",
      width: 1200,
      height: 628,
    },
    content: [
      "If an ad that used to be your best performer is slowly getting more expensive, keep reading, because creative fatigue is the most common cause, and it is fixable.",
      {
        type: "callout",
        text: "**Quick answer:** **Creative fatigue on Meta Ads** is when an ad performs worse over time because the same people have seen it too often. Watch for rising frequency, falling click-through rate and rising cost per result over several weeks. Fix it by iterating on the winning idea, scaling the tired ad down gradually and launching new creatives every week.",
      },
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "What creative fatigue is, and how to tell it apart from other problems",
          "The metrics that reveal fatigue early",
          "The main causes of creative fatigue on Meta",
          "How to fix it without causing a sudden ROAS drop",
          "A weekly system that keeps fatigue from catching you out",
        ],
      },
      "This is the approach we use across the 20+ ad accounts we manage at Acquirely, as part of our A3 Flywheel.",
      `Is one of your top ads already fading? Jump to the [fixes](#fixes), or read [how to stop a ROAS drop when your winning ad starts fatiguing](${ROAS_DROP_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is creative fatigue on Meta Ads?" },
      "**Creative fatigue** is the gradual drop in an ad's performance as the people it reaches get used to it. After seeing the same ad several times, people scroll past, click less and buy less. Meta then has to pay more to find people who still respond, so your cost per result rises.",
      "Every ad fatigues eventually. The question is how quickly, and whether you notice before it hurts your account.",

      { type: "h3", text: "Is it creative fatigue, or something else?" },
      "Not every drop is fatigue. Before you change any ads, check which pattern you are seeing:",
      {
        type: "table",
        head: ["What you see", "Likely cause"],
        rows: [
          ["One ad declining while others hold steady, with rising frequency", "🟠 **Creative fatigue**"],
          ["Every ad and campaign dropping at the same time", "🔵 Account-wide issue: seasonality, tracking, offer, website or stock"],
          ["A sudden drop overnight", "🔵 Usually technical: tracking, landing page, payment or a big account change"],
          ["Higher costs across the market during a sale season", "🔵 Auction competition, not your creative"],
        ],
      },
      "Creative fatigue is usually **gradual and specific to one ad or concept**. If everything dropped at once, look elsewhere first.",

      { type: "h2", text: "Signs of creative fatigue on Meta Ads" },
      "Watch these metrics at the ad level, and compare each ad with **its own history**, not with other ads.",
      {
        type: "table",
        head: ["Metric", "Fatigue sign"],
        rows: [
          ["🔁 Frequency", "Climbing steadily, as the same people see the ad again and again"],
          ["👆 Click-through rate (CTR)", "Falling compared with the ad's first few weeks"],
          ["⏯️ Hook rate or thumb-stop rate (video)", "Fewer people watching past the first seconds"],
          ["💸 Cost per result", "Rising week after week"],
          ["📉 ROAS", "Sliding gradually, while spend stays the same or rises"],
          ["💬 Comments", "More \"I keep seeing this ad\" style comments"],
        ],
      },
      "There is no single frequency number that means \"fatigued\" for every brand. A large audience can handle more repeats than a small, niche one. What matters is the **trend**: frequency going up while CTR and ROAS go down.",

      { type: "h3", text: "Quick fatigue checklist" },
      "An ad is likely fatiguing if you can tick three or more of these:",
      {
        type: "ul",
        items: [
          "Its ROAS has declined for two or more weeks in a row",
          "Its frequency is clearly higher than a month ago",
          "Its CTR is noticeably lower than in its first few weeks",
          "Its cost per result is rising while other ads hold steady",
          "It has been running for several months",
          "It still takes a large share of the campaign budget",
        ],
      },

      { type: "h2", text: "What causes creative fatigue on Meta?" },
      { type: "h3", text: "1. Budget concentrated on a few winners" },
      "In many accounts, Meta puts around **70% of a campaign's budget behind just three or four creatives**. That is great while they work, but it means the same few ads reach the same people over and over. The more you depend on a handful of ads, the faster they wear out.",
      { type: "h3", text: "2. No steady supply of new creatives" },
      "If you only make new ads when performance drops, you are always reacting too late. Without a weekly flow of fresh concepts, your account has nothing ready when a winner fades.",
      { type: "h3", text: "3. \"New\" ads that are really the same ad" },
      `Changing the background colour or one word in the headline doesn't refresh anything for the viewer. After the [Andromeda update](${ANDROMEDA_POST}), Meta also tends to treat near-identical ads as the same idea. The audience still feels like they are seeing the same ad.`,
      { type: "h3", text: "4. A small audience for the spend" },
      "A niche audience or a small market reaches saturation faster. If you spend heavily against a small pool of people, frequency rises quickly.",
      { type: "h3", text: "5. Several campaigns reaching the same people" },
      `When multiple campaigns or ad sets target the same audience, often with the same winning ads, the same people see your ads from several places at once. That speeds up fatigue. See [audience overlap on Meta Ads](${OVERLAP_POST}) to fix it.`,
      { type: "h3", text: "6. Running past buyers through prospecting" },
      "If past customers are not excluded from prospecting, they keep seeing ads built to win new buyers. Exclude them, and reach them with a separate Retention campaign instead.",

      { type: "h2", text: "How to fix creative fatigue on Meta Ads", id: "fixes" },
      { type: "h3", text: "Fix 1: Iterate on the winning idea, don't just replace it" },
      "Your tired ad still contains an idea that worked. Before you drop it, work out **why** it worked, then create fresh variations around the same idea.",
      "You can change:",
      {
        type: "ul",
        items: [
          `The [hook](${HOOKS_POST}) or opening scene`,
          "The headline or copy",
          "The visuals or the creator",
          "The offer or the CTA",
          "The format: static, video or carousel",
        ],
      },
      "A new version of a proven idea often performs better than a completely untested ad.",

      { type: "h3", text: "Fix 2: Scale a tired winner down gradually" },
      "If the fatigued ad carries a big share of your budget, **don't pause it overnight**. That can remove a major source of conversions all at once and make ROAS fall further.",
      `Instead, put it in its own ad set and use a **maximum ad set spending limit**, lowering it step by step so other ad sets can take over. The full method is in [how to stop a ROAS drop when your winning ad starts fatiguing](${ROAS_DROP_POST}).`,

      { type: "h3", text: "Fix 3: Launch new concepts every week" },
      "The real fix is to never rely on one ad for too long. Launch a new batch of genuinely different creatives every week, which we call a **Pack**, each in its own new ad set with a temporary minimum spend.",
      "Feed each Pack from three sources:",
      {
        type: "ol",
        items: [
          `**Competitor-inspired research:** patterns from at least five competitors' [ad libraries](${AD_LIBRARY_POST})`,
          "**Net-new concepts:** completely original ideas and angles",
          "**Winner iterations:** fresh versions of what already works",
        ],
      },
      `Step by step: [how to test Meta ad creatives in 7 easy steps](${CREATIVE_TEST_POST}).`,

      { type: "h3", text: "Fix 4: Clean up overlap and exclusions" },
      "Consolidate prospecting into one broad campaign, and exclude past buyers from it. Fewer places showing the same ads to the same people means slower fatigue.",

      { type: "h2", text: "How to prevent creative fatigue" },
      {
        type: "table",
        head: ["Habit", "How often"],
        rows: [
          ["Launch a new creative Pack", "Every week"],
          ["Review frequency, CTR and cost per result by ad", "Every week"],
          ["Research competitor ads", "Every week"],
          ["Check how much budget your top 3 to 4 ads take", "Every two weeks"],
          ["Build iterations of your current winners", "Before they start to fade"],
        ],
      },
      "The principle is simple: **have tomorrow's winner in testing before today's winner gets tired.**",

      { type: "h2", text: "5 creative fatigue mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Pausing a big winner overnight.** Scale it down gradually instead.",
          "**Duplicating a tired ad to \"refresh\" it.** A copy fatigues just as fast. Change the creative, not just the ad ID.",
          "**Reacting to one bad day.** Fatigue is a trend over weeks, not a single dip.",
          "**Blaming fatigue for everything.** If every ad dropped at once, check tracking, offer, seasonality and website first.",
          "**Waiting for fatigue before making new ads.** By then, you are already behind.",
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is creative fatigue in Meta Ads?",
            a: "Creative fatigue in Meta Ads is when an ad's performance declines over time because the same people have seen it too many times. They start scrolling past it, so click-through rate falls and cost per result rises. It is usually gradual, and it affects one ad or concept rather than the whole account.",
          },
          {
            q: "How do you know if your Meta ad has creative fatigue?",
            a: "You know a Meta ad has creative fatigue when its frequency rises while its click-through rate and ROAS fall, over several weeks. Compare the ad with its own earlier results, not with other ads. If every ad drops at the same time, the cause is more likely tracking, seasonality or your offer.",
          },
          {
            q: "What frequency is too high on Meta Ads?",
            a: "There is no single frequency that is too high on Meta Ads for every brand. Large audiences can handle more repeats than small, niche ones. Instead of a fixed number, watch the trend: if frequency keeps rising while click-through rate and ROAS keep falling, the ad is likely fatiguing.",
          },
          {
            q: "How often should you refresh Meta ad creatives?",
            a: "Refresh Meta ad creatives continuously, rather than waiting for ads to fail. We launch a new batch of genuinely different creatives every week, so new winners are already being tested before current ones fade. How long each ad lasts varies, but strong winners can run for several months.",
          },
          {
            q: "Should you pause an ad with creative fatigue?",
            a: "It depends on how much of your budget it takes. A small ad can be paused safely. But if a fatigued ad still drives a large share of your conversions, pausing it overnight can cause a sharp ROAS drop. Lower its spend gradually with an ad set spending limit instead.",
          },
        ],
      },

      { type: "h2", text: "Want a creative system that stays ahead of fatigue?" },
      "Most fatigue problems are really pipeline problems: not enough new ideas, launched too late.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your creative performance and set up a weekly testing system based on the A3 Flywheel.`,
    ],
  },
  {
    slug: "meta-ad-library-competitor-research",
    title: "How to Use the Meta Ad Library for Competitor Research (With Examples)",
    metaTitle: "How to Use the Meta Ad Library for Competitor Research",
    metaDescription:
      "Learn how to use the Meta Ad Library to research competitor ads: search, filter, spot likely winners and turn their patterns into your own ads.",
    excerpt:
      "Your competitors are already showing you, for free, which ideas they keep paying for. Here is how to search the Meta Ad Library, spot likely winners and adapt the patterns.",
    date: "2026-12-16",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/meta-ad-library-competitor-research.webp",
    image: {
      src: "/blog/meta-ad-library-competitor-research.webp",
      alt: "How to use the Meta Ad Library for competitor research",
      title: "How to Use the Meta Ad Library for Competitor Research",
      description: "A marketer studying competitor ads in the Meta Ad Library, including one that has been active for 4 months.",
      width: 1200,
      height: 628,
    },
    content: [
      "Read this before you brief your next batch of ads, because your competitors are already showing you, for free, which ideas they are willing to keep paying for.",
      {
        type: "callout",
        text: "**Quick answer:** To use the **Meta Ad Library for competitor research**, go to facebook.com/ads/library, choose your country and \"All ads\", then search a competitor's page name. Filter to active ads, and look for ads that have been running for weeks or months. Study their angles, offers, hooks and formats, then adapt the patterns into your own ads.",
      },
      "We review the ad libraries of at least five key competitors every week for every brand we manage at Acquirely. It is the first of the three creative systems in our A3 Flywheel.",
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "What the Meta Ad Library shows, and what it hides",
          "How to search and filter it, step by step",
          "What to analyse in each ad, with examples",
          "How to spot which competitor ads are likely working",
          "How to turn research into your own ads without copying",
        ],
      },
      `Want to see how competitor research fits into a full testing system? Read [how to test Meta ad creatives in 7 easy steps](${CREATIVE_TEST_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is the Meta Ad Library?" },
      "The **Meta Ad Library** is Meta's free, public database of ads running across Facebook, Instagram, Messenger and Meta's other platforms. Anyone can search it, without an ad account. For each active ad, you can see the creative, the copy, the date it started running, the platforms it runs on, and whether it has multiple versions.",

      { type: "h3", text: "What the Ad Library shows (and what it hides)" },
      "For regular commercial ads, especially outside the EU, the data is limited. Here is what you can and can't see:",
      {
        type: "table",
        head: ["✅ You can see", "❌ You can't see"],
        rows: [
          ["The full creative: image, video or carousel", "Spend or budget"],
          ["Ad copy, headline and CTA button", "Clicks, conversions or ROAS"],
          ["The date the ad started running", "Targeting settings"],
          ["Platforms it runs on", "Ads that have stopped running"],
          ["Whether it has multiple versions", "Which version performs best"],
        ],
      },
      "Two things to know:",
      {
        type: "ul",
        items: [
          "**You mostly see active ads only.** Once a commercial ad stops running, it usually disappears from the library. Political and issue ads, and ads shown in the EU, are kept longer and show more detail.",
          "**There is no performance data.** So you have to read performance from clues, mainly how long an ad has been running. More on that below.",
        ],
      },

      { type: "h2", text: "How to search the Meta Ad Library: step by step" },
      { type: "h3", text: "Step 1: Open the Ad Library" },
      "Go to **facebook.com/ads/library**. You don't need to log in to an ad account.",

      { type: "h3", text: "Step 2: Choose your country and category" },
      {
        type: "ul",
        items: [
          "**Country:** pick the market you sell in, such as India, or \"All\" to see every market",
          "**Ad category:** choose **All ads** for commercial research",
        ],
      },

      { type: "h3", text: "Step 3: Search for a competitor" },
      "Type the competitor's brand or Facebook Page name, and select it from the dropdown. You will see all their active ads for that country.",
      "You can also search by **keyword** instead of brand. Typing your product category, like \"kids craft kit\" or \"vitamin C serum\", shows you advertisers you may not have known about.",

      { type: "h3", text: "Step 4: Apply filters" },
      "Open **Filters** to narrow the results:",
      {
        type: "table",
        head: ["Filter", "Best use"],
        rows: [
          ["Active status", "Set to **Active ads** to see what they are running right now"],
          ["Media type", "Images only or videos only, to study one format at a time"],
          ["Platform", "Instagram only, to see if they are really investing in Reels"],
          ["Language", "Useful for brands that run ads in Hindi, English and regional languages"],
          ["Date", "Narrow to ads that started in a specific period, such as a sale season"],
        ],
      },

      { type: "h3", text: "Step 5: Open the ad details" },
      "Click **See ad details** on any ad. You will see the full creative and copy, the start date, the platforms, and any other versions of the same ad.",

      { type: "h3", text: "Step 6: Save what you find" },
      "Screenshot the ads worth studying and log them in a simple sheet: competitor, start date, format, angle, hook, offer and your notes. This becomes your swipe file, and it grows every week.",

      { type: "h2", text: "How to tell which competitor ads are working" },
      "The Ad Library won't show you results. But it gives you three strong clues:",
      {
        type: "table",
        head: ["Clue", "What it suggests"],
        rows: [
          ["⏳ **Running for weeks or months**", "Brands rarely keep paying for an ad that loses money. A long-running ad is likely a performer."],
          ["🔁 **Many versions of the same ad**", "The brand is testing and investing around that idea."],
          ["🔄 **The same concept relaunched in new formats**", "The idea itself is working, so they keep building on it."],
        ],
      },
      "And one clue to treat with caution: **a brand-new ad tells you almost nothing yet.** It could be a winner or a test that gets switched off next week.",
      "Keep the main limitation in mind. You only see ads that survived. The many failed tests are already gone. Treat every conclusion as a hypothesis to test in your own account, not a fact.",

      { type: "h2", text: "What to analyse in each competitor ad" },
      "For every ad worth studying, look at six things:",
      {
        type: "ol",
        items: [
          "**Creative angle:** what is the core idea? A founder story, a problem and solution, social proof, a comparison?",
          "**Offer:** discount, bundle, free shipping, free gift, or no offer at all?",
          "**Concept:** what actually happens in the ad? An unboxing, a demo, a before and after?",
          "**Hook:** what grabs attention in the first line or first 3 seconds?",
          "**Format:** static image, short video, UGC video, carousel?",
          "**Messaging pattern:** what promise or pain point keeps coming up across their ads?",
        ],
      },

      { type: "h3", text: "Examples: what this looks like in practice" },
      "Illustrative examples. Use the same lens on real competitors in your category.",
      "**Example 1: A skincare brand's long-running UGC video**",
      "You find a UGC-style video that has been running for four months. It opens with a close-up of skin and the line \"I tried this for 30 days\". There are six versions with different creators.",
      "**What it tells you:** the \"30-day personal result\" angle, told by real customers, is working. **Your move:** test your own customer-led result videos, not a copy of theirs.",
      "**Example 2: The same offer everywhere**",
      "Three of the competitor's oldest active ads all lead with a bundle offer, such as \"Buy 2, get 1 free\".",
      "**What it tells you:** bundles are likely driving their profitable sales. **Your move:** test a bundle offer that fits your own margins and products.",
      "**Example 3: A format gap**",
      "A competitor runs almost only static images on Facebook, and very few videos on Instagram.",
      "**What it tells you:** there may be space for you in short-form video, where they are weak. **Your move:** test Reels-first video concepts.",

      { type: "h3", text: "Look beyond your direct competitors" },
      "Some of the best ideas come from brands in **adjacent categories**. If you sell kids' craft kits, look at toy brands, educational apps and children's book publishers. They target similar buyers, and their angles are less likely to be copied by your direct competitors.",

      { type: "h2", text: "How to turn competitor research into your own ads" },
      "The goal is **not to copy creatives exactly**. Copying gives you the same message as your competitor, in the same auction, to the same people. It also puts your brand at risk.",
      "Instead, take the **pattern** and rebuild it around your own brand:",
      {
        type: "table",
        head: ["What you saw", "What to borrow", "What to make your own"],
        rows: [
          ["A long-running founder video", "The founder-led angle", "Your founder, your story, your product"],
          ["A bundle offer in their oldest ads", "Testing a bundle", "Your products, your pricing, your margins"],
          ["A strong \"stop scrolling\" hook", "The hook structure", "Your words, your customer's pain point"],
          ["Heavy use of UGC", "The UGC format", "Your real customers and creators"],
        ],
      },
      "Then put your best adaptations into next week's creative batch, alongside your **net-new concepts** and **iterations on your own winners**. Competitor research reduces guesswork, but it should never be your only source of ideas.",

      { type: "h2", text: "A simple weekly competitor research routine" },
      {
        type: "ol",
        items: [
          "**Pick at least five key competitors**, plus one or two brands from an adjacent category.",
          "**Check their active ads** in the Ad Library, once a week, on the same day.",
          "**Note what's new** since last week, and which ads are still running.",
          "**Log the long-running ads** in your swipe file, with angle, offer, hook and format.",
          "**Choose two or three patterns** to adapt into next week's creatives.",
        ],
      },
      "This takes less than an hour a week once the habit is set.",

      { type: "h2", text: "5 mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Copying ads exactly.** Borrow patterns, not creatives.",
          "**Treating new ads as proof.** A two-day-old ad is a test, not a winner.",
          "**Only watching direct competitors.** Adjacent categories often have fresher ideas.",
          "**Checking once and forgetting.** The value comes from tracking changes week after week.",
          "**Ignoring your own data.** A competitor's winner is a hypothesis. Your account decides if it works for you.",
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is the Meta Ad Library free to use?",
            a: "Yes, the Meta Ad Library is completely free to use. You can open it at facebook.com/ads/library and search any brand's active ads without an ad account. It shows the creative, copy, start date and platforms for each ad, but not spend or performance data for regular commercial ads.",
          },
          {
            q: "Can you see a competitor's ad spend in the Meta Ad Library?",
            a: "No, you cannot see a competitor's ad spend for regular commercial ads in the Meta Ad Library, especially outside the EU. Spend ranges are shown for political and issue ads. For commercial research, use how long an ad has been running and how many versions it has as clues instead.",
          },
          {
            q: "How do you know if a competitor's ad is performing well?",
            a: "You can't know for sure, but long-running ads are the strongest clue. Brands rarely keep paying for ads that lose money, so an ad active for weeks or months is likely working. Multiple versions of the same idea is another good sign. Treat these as hypotheses to test, not facts.",
          },
          {
            q: "Can you see inactive ads in the Meta Ad Library?",
            a: "For most commercial ads, you can only see ads that are currently active. Once they stop running, they usually disappear from the library. Political and issue ads, and ads shown in the EU, are kept for longer. That is why tracking competitors weekly matters: you see ideas before they vanish.",
          },
          {
            q: "Is it okay to copy competitor ads from the Ad Library?",
            a: "No, you should not copy competitor ads exactly. It can put your brand at risk, and it gives you the same message as your competitor in the same auction. Instead, borrow the pattern, such as the angle, offer type or hook structure, and rebuild it around your own brand, products and customers.",
          },
        ],
      },

      { type: "h2", text: "Want competitor research built into your weekly process?" },
      "We run competitor research every week as part of the creative system for every brand we manage.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your creative pipeline and show you how competitor research, net-new concepts and winner iterations fit together in the A3 Flywheel.`,
    ],
  },
  {
    slug: "how-to-test-meta-ad-creatives",
    title: "How to Test Meta Ad Creatives in 7 Easy Steps",
    metaTitle: "How to Test Meta Ad Creatives in 7 Easy Steps (2027)",
    metaDescription:
      "Learn how to test Meta ad creatives with a weekly Pack system: build distinct ads, launch them in a new ad set, and give each a fair 7-day test.",
    excerpt:
      "The weekly creative testing system we run across 20+ ad accounts: build a Pack of genuinely different ads, launch it in its own ad set, and give it a fair 7-day test.",
    date: "2026-12-14",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/how-to-test-meta-ad-creatives.webp",
    image: {
      src: "/blog/how-to-test-meta-ad-creatives.webp",
      alt: "How to test Meta ad creatives in 7 easy steps",
      title: "How to Test Meta Ad Creatives in 7 Easy Steps",
      description: "A marketer reviewing a Pack of three different Meta ad creatives, with the winning ad marked.",
      width: 1200,
      height: 628,
    },
    content: [
      "Read this before you launch your next batch of ads, because most creative tests on Meta never get a fair chance to prove anything.",
      {
        type: "callout",
        text: "**Quick answer:** To **test Meta ad creatives**, launch a new batch of genuinely different ads every week, called a **Pack**, in its **own new ad set** inside a broad Prospecting CBO campaign. Give that ad set a minimum spend of about 1× your target Cost Per Result for 7 days, then remove it and let Meta decide which ads win.",
      },
      "This is the weekly creative testing system we run across the 20+ ad accounts we manage at Acquirely. It is part of our A3 Flywheel.",
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "Why most creative testing on Meta fails",
          "What a weekly Pack is, and how to build one",
          "The exact 7-step process, from idea to winner",
          "A simple weekly calendar you can follow",
          "How to judge a winner and what to do next",
        ],
      },
      `Want to see where creative testing fits in the full account? Read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "Why most Meta creative testing fails" },
      "Most Meta creative tests fail for one of three reasons:",
      {
        type: "ul",
        items: [
          "**The new ads never get spend.** Meta keeps sending budget to older ad sets with a proven history, so new creatives barely deliver.",
          "**New ads are dropped into old ad sets.** Meta keeps backing the existing winner, and the change can also disrupt it.",
          '**The "new" ads aren\'t really new.** Ten versions of the same image with different background colours is one idea, not ten. After the Andromeda update, Meta needs genuinely different concepts.',
        ],
      },
      "The result is the same every time: you spend money making creatives, and learn almost nothing from them.",

      { type: "h2", text: "What is a creative Pack?" },
      "A **Pack** is the batch of new creatives you launch each week. Every Pack goes into its **own new ad set**, with the same broad audience as your other prospecting ad sets.",
      "Why a new ad set every week, if the audience is the same? Because **you protect what is already working**. Once an ad set has found strong creatives, adding new ones can change how Meta distributes its budget and reduce spend on the winners. A separate ad set lets you test new ideas without disturbing them.",
      {
        type: "table",
        head: ["Element", "How we set it up"],
        rows: [
          ["Campaign", "One Prospecting CBO campaign"],
          ["Audience", "Broad, with all past buyers excluded"],
          ["New creatives each week", "One Pack"],
          ["Where a Pack goes", "A brand-new ad set"],
          ["Fair test", "Minimum spend of about 1× target Cost Per Result for 7 days"],
          ["Scaling", "Winners scale inside the same campaign through CBO"],
        ],
      },

      { type: "h2", text: "How to test Meta ad creatives in 7 easy steps" },
      { type: "h3", text: "Step 1: Gather ideas from three sources" },
      "Good tests start with good ideas. Every week, pull ideas from three creative systems:",
      {
        type: "ol",
        items: [
          "**Competitor-inspired research.** Review the ad libraries of at least five key competitors. Study their creative angles, offers, concepts, hooks, formats and messaging patterns. Don't copy their ads. Spot the patterns that seem to be working, and adapt them to your brand.",
          "**Net-new concepts.** Completely original ideas that are not based on your winners or on competitors. New messaging, new visual directions and new customer angles.",
          "**Winning creative iterations.** Take an ad that is already working, work out why, and create variations around the same idea.",
        ],
      },
      `For the first source, follow our guide to [using the Meta Ad Library for competitor research](${AD_LIBRARY_POST}).`,
      "Together, they form a continuous pipeline: **learn from the market → create new concepts → iterate on proven winners.**",

      { type: "h3", text: "Step 2: Build a Pack of genuinely different ads" },
      "Turn your best ideas into a small batch of ads that are **truly different from each other**, not small tweaks.",
      "Vary at least one of these between ads:",
      {
        type: "table",
        head: ["Change this", "Example"],
        rows: [
          ["The concept", "Founder story vs customer testimonial vs product demo"],
          [`The [hook](${HOOKS_POST})`, "Problem-led opening vs offer-led opening"],
          ["The format", "Static vs short video vs carousel"],
          ["The customer angle", "First-time buyer vs gift buyer vs repeat user"],
          ["The offer", "Bundle vs free shipping vs limited-time price"],
        ],
      },
      "Changing only the background colour or one word in the headline does not count.",

      { type: "h3", text: "Step 3: Name everything clearly" },
      "A clear naming system makes results easy to read later. Name the ad set by Pack number and launch date, and each ad by its concept, for example:",
      {
        type: "ul",
        items: [
          "**Ad set:** Pack 14 | 1 Dec",
          "**Ads:** P14 | Founder story | Video, P14 | Unboxing UGC | Video, P14 | Bundle offer | Static",
        ],
      },

      { type: "h3", text: "Step 4: Launch the Pack in a new ad set" },
      "Create a **new ad set** inside your Prospecting CBO campaign:",
      {
        type: "ul",
        items: [
          "**Audience:** broad, with the same location and age settings as your other prospecting ad sets",
          "**Exclusions:** all past buyers, using your customer list or purchaser Custom Audience",
          "**Ads:** only the new Pack",
        ],
      },
      "Never add the Pack to an existing ad set. That is how new creatives get ignored and old winners get disrupted.",

      { type: "h3", text: "Step 5: Set a minimum spend for 7 days" },
      "This is the step most advertisers skip, and the reason most tests fail.",
      "In the new ad set, turn on ad set spending limits and set a **minimum daily spend of about 1× your target Cost Per Result**. Keep it for **7 days**.",
      "Example: if your target Cost Per Purchase is ₹1,000, set a minimum of about ₹1,000 a day. Over 7 days, the Pack gets roughly ₹7,000 of spend to prove itself.",
      "Seven days gives the Pack enough delivery to collect data and build early engagement, across every day of the week. If it performs well, Meta often starts spending more than the minimum on it.",
      `Full details are in our post on [why new Meta ads aren't spending](${NOT_SPENDING_POST}).`,

      { type: "h3", text: "Step 6: Remove the minimum spend and let Meta decide" },
      "On day 7, remove the minimum spend. From here, the ad set has to earn its budget.",
      {
        type: "table",
        head: ["What happens next", "What it tells you"],
        rows: [
          ["✅ Meta keeps spending on the Pack, often more than the old minimum", "The Pack is competitive. It scales inside the same CBO campaign."],
          ["❌ Spend drops off or stops", "The Pack is not competitive against your current winners. Let it go."],
        ],
      },
      "**Apply the minimum spend only once per ad set.** Never put it back on an ad set that has finished its test. A new idea gets a new ad set and a fresh test.",

      { type: "h3", text: "Step 7: Iterate on the winners and feed the next Pack" },
      "Look inside each winning Pack. Which individual ads took most of the spend, and why?",
      {
        type: "ul",
        items: [
          "**Note the winning elements:** the hook, opening scene, headline, offer, visuals, copy, CTA or format",
          "**Create variations** around the same winning idea for a future Pack",
          "**Note what lost** so you don't repeat it",
          "**Feed it all into next week's ideas**",
        ],
      },
      "This closes the loop. Each Pack teaches you something that makes the next one stronger.",

      { type: "h2", text: "A simple weekly testing calendar" },
      "An example rhythm. Shift the days to suit your team.",
      {
        type: "table",
        head: ["Day", "Task"],
        rows: [
          ["Monday", "Review last week's Packs: which ads won, which lost, and why"],
          ["Tuesday", "Competitor ad library research and new idea list"],
          ["Wednesday", "Brief the team: net-new concepts and iterations on winners"],
          ["Thursday", "Produce the creatives"],
          ["Friday", "Review, approve and upload"],
          ["Saturday or Monday", "Launch the new Pack in a new ad set, with the 7-day minimum spend"],
          ["7 days after launch", "Remove the minimum spend on that Pack"],
        ],
      },
      `The key is consistency. One Pack every week gives Meta a steady supply of new ideas and keeps [creative fatigue](${FATIGUE_POST}) from catching you out.`,

      { type: "h2", text: "How to tell if a creative is a winner" },
      "Judge winners on the result you actually care about, not on early signals alone.",
      {
        type: "table",
        head: ["Metric", "What to look for"],
        rows: [
          ["Cost per result or ROAS", `At or better than your target, and above your [break-even ROAS](${BREAK_EVEN_POST})`],
          ["Share of spend after day 7", "Meta keeps choosing it without a minimum spend"],
          ["Consistency", "Holds up over a couple of weeks, not just two good days"],
          ["Click-through rate and hook rate", "Useful for understanding why it works, not for picking winners on their own"],
        ],
      },
      "An ad with a great click-through rate but poor cost per purchase is not a winner. It is a good hook attached to something that doesn't convert. That is still useful: keep the hook and test it with a different offer or angle.",

      { type: "h2", text: "6 creative testing mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Adding new ads to old ad sets.** The new ads get ignored and the old winner can lose spend.",
          "**Testing tweaks instead of ideas.** A new colour is not a new concept.",
          "**Skipping the minimum spend.** Without it, many Packs never get enough delivery to be judged.",
          "**Judging after two days.** Give each Pack the full 7 days.",
          "**Leaving the minimum spend on forever.** It forces budget into ads Meta doesn't find competitive.",
          `**Stopping when you find a winner.** Every winner fades eventually. Keep launching Packs, so you are ready when it does. See [how to stop a ROAS drop when your winning ad starts fatiguing](${ROAS_DROP_POST}).`,
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How do you test ad creatives on Meta?",
            a: "To test ad creatives on Meta, launch each new batch of genuinely different ads in its own new ad set, inside a broad Prospecting CBO campaign. Give it a minimum spend of about 1× your target Cost Per Result for 7 days. Then remove the minimum and let Meta's spend decide the winners.",
          },
          {
            q: "How many creatives should you test at once on Meta?",
            a: "There is no fixed number of creatives to test at once on Meta. What matters more is how different they are. A small Pack of genuinely distinct concepts, formats and hooks will teach you more than a large batch of near-identical variations. Launch a new Pack every week to keep learning.",
          },
          {
            q: "How long should you test a Meta ad creative?",
            a: "Test a Meta ad creative for at least 7 days with a fair minimum spend, so it gets real delivery across every day of the week. Judging after one or two days, or after very little spend, tells you almost nothing. After 7 days, remove the minimum and see whether Meta keeps spending on it.",
          },
          {
            q: "Should you use ABO or CBO for creative testing?",
            a: `You can test creatives fairly in either, but we use CBO, so testing and scaling happen in one campaign. The key is a temporary minimum spend on each new test ad set, which gives you ABO-style fairness while CBO still scales the winners. See our full comparison of [ABO vs CBO](${ABO_CBO_POST}) for more.`,
          },
          {
            q: "Should you put new creatives in a winning ad set?",
            a: "No, you should not put new creatives in an ad set that already has a winner. Meta usually keeps backing the proven ad, so the new creatives get little delivery, and the change can also reduce spend on the winner. Launch each new Pack in its own new ad set instead.",
          },
        ],
      },

      { type: "h2", text: "Want a creative testing system that runs every week?" },
      "Building Packs consistently is where most brands fall behind.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your creative testing setup and show you how to run a weekly Pack system based on the A3 Flywheel.`,
    ],
  },
  {
    slug: "day-of-week-budgeting-meta-ads",
    title: "Day-of-Week Budgeting on Meta Ads: How to Spend More on Your Best Days",
    metaTitle: "Day-of-Week Budgeting on Meta Ads: Spend More on Best Days",
    metaDescription:
      "Stop spending the same on Meta every day. Use 90 days of data to find your best and weakest days, then shift budget, with a full worked example.",
    excerpt:
      "Some days of the week earn far more than others. How to find your best and weakest days with 90 days of data, then move budget between them without spending more.",
    date: "2026-12-10",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/day-of-week-budgeting-meta-ads.webp",
    image: {
      src: "/blog/day-of-week-budgeting-meta-ads.webp",
      alt: "Day-of-week budgeting on Meta Ads: ROAS by weekday",
      title: "Day-of-Week Budgeting on Meta Ads: How to Spend More on Your Best Days",
      description: "A weekly calendar comparing Meta Ads performance by day, with the best days highlighted.",
      width: 1200,
      height: 628,
    },
    content: [
      "If you spend the same amount on Meta Ads every single day, keep reading, because some of your days are probably earning far more than others, and your budget doesn't know it yet.",
      {
        type: "callout",
        text: "**Quick answer:** **Day-of-week budgeting on Meta Ads** means moving budget away from days that consistently perform worst and towards days that consistently perform best. Use at least 90 days of data, group days into best, neutral and weak, then cut weak days by about 50% and add that budget to your best days. Your weekly total stays the same.",
      },
      "We call this **Micro Analysis**. It is the third part of the A3 Flywheel, the framework we run across the 20+ ad accounts we manage at Acquirely.",
      "In this guide, you will learn:",
      {
        type: "ul",
        items: [
          "Why Meta performance changes by day of the week",
          "How to pull and read 90 days of day-of-week data",
          "How to classify your best, neutral and weak days",
          "A full worked example, with the new budget split",
          "How to apply it in Ads Manager without disrupting your campaigns",
        ],
      },
      `Want to see how this fits into a full account setup? Read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "Why does Meta Ads performance change by day of the week?" },
      "Meta Ads performance changes by day of the week because **your customers behave differently on different days**. Paydays, weekends, work routines and shopping habits all shift when people browse and buy. Competition in the auction also varies by day, so the same budget can buy better or worse results depending on the day.",
      "Our core logic is simple: **Meta does not perform the same way every day of the week, so why spend the same amount every day?**",
      "When we analyse a longer period of account data, clear day-of-week patterns often appear. For example:",
      {
        type: "ul",
        items: [
          "Some days consistently deliver **5+ ROAS**",
          "Some days consistently sit around **4 ROAS**, close to average",
          "Some days consistently fall to around **2.5 ROAS**",
        ],
      },
      "If the same days keep winning and the same days keep losing, an equal daily budget is not the most efficient way to spend.",

      { type: "h2", text: "What is Micro Analysis?" },
      "**Micro Analysis** is our method for **redistributing the same weekly budget** across the days of the week, based on at least 90 days of performance data. We spend less on consistently weak days and more on consistently strong ones.",
      "The principle behind it:",
      {
        type: "callout",
        text: "**Spend less when historical efficiency is consistently weak, and spend more when the odds of stronger returns are historically higher.**",
      },
      "The goal is not to cut your overall budget. It is to spend the same budget more intelligently across the week.",

      { type: "h2", text: "How to find your best days: step by step" },
      { type: "h3", text: "Step 1: Pull at least 90 days of daily data" },
      "In Ads Manager, set the date range to the last 90 days or more, then use **Breakdown → By time → Day** to see one row per day. Export it to a spreadsheet with these columns:",
      {
        type: "ul",
        items: [
          "Date",
          "Amount spent",
          "Purchase conversion value (or leads, for lead-gen accounts)",
          "Purchases or results",
        ],
      },
      "Use the account or main prospecting campaign level, so you are looking at the full picture.",
      { type: "h3", text: "Why 90 days?" },
      "You need **at least 90 days of historical data** before calling any day consistently strong or weak. Daily Meta performance naturally swings with competition, demand, seasonality, auction conditions and customer behaviour.",
      "Ninety days gives you around 13 Mondays, 13 Tuesdays and so on. That is enough to tell a recurring pattern from a temporary blip. A couple of weeks is not.",
      { type: "h3", text: "Step 2: Group the data by weekday" },
      'Add a column for the day of the week. In Google Sheets or Excel, **=TEXT(A2,"dddd")** turns a date into its weekday name.',
      "Then, for each weekday, add up the total spend and total revenue across all 90 days.",
      { type: "h3", text: "Step 3: Calculate ROAS for each weekday" },
      "For each weekday, divide **total revenue by total spend**. Don't average the daily ROAS figures, because one tiny-spend day with a lucky sale can distort the average.",
      `For lead-gen accounts, use cost per lead instead: total spend divided by total leads. If many of those leads are junk, [improve lead quality](${LEAD_QUALITY_POST}) first.`,
      { type: "h3", text: "Step 4: Check that the pattern is consistent" },
      "A strong total can still come from one or two unusual days, such as a sale or a holiday. So for each weekday, count how many of the 13 weeks it beat or missed that week's average.",
      "A day that came in below average in most weeks is a genuine weak day. A day that was only weak because of one bad week is not.",
      { type: "h3", text: "Step 5: Classify every day into three groups" },
      {
        type: "table",
        head: ["Group", "What it means"],
        rows: [
          ["🟢 **Best performing days**", "Consistently stronger ROAS and better overall efficiency"],
          ["🟡 **Neutral days**", "Generally perform around the account average"],
          ["🔴 **Weak performing days**", "Consistently lower ROAS than the rest of the week"],
        ],
      },
      { type: "h3", text: "Step 6: Move budget from weak days to best days" },
      "Reduce the budget on weak days by **about 50%**, and add that budget to your best days. Leave neutral days as they are. Your weekly total should stay the same.",

      { type: "h2", text: "Worked example: Micro Analysis on a ₹70,000 weekly budget" },
      "An illustration with round numbers, so you can follow the maths. Your own days and figures will differ.",
      "A D2C brand spends **₹10,000 a day**, so ₹70,000 a week. After pulling 90 days of data and grouping it by weekday, here is what it finds.",
      { type: "h3", text: "Step 1: ROAS by weekday over 90 days" },
      {
        type: "table",
        head: ["Day", "ROAS (90 days)", "Weeks below average (out of 13)", "Group"],
        rows: [
          ["Monday", "4.1", "5", "🟡 Neutral"],
          ["Tuesday", "2.6", "11", "🔴 Weak"],
          ["Wednesday", "4.0", "6", "🟡 Neutral"],
          ["Thursday", "4.2", "5", "🟡 Neutral"],
          ["Friday", "5.2", "2", "🟢 Best"],
          ["Saturday", "5.4", "1", "🟢 Best"],
          ["Sunday", "2.5", "12", "🔴 Weak"],
        ],
      },
      "Tuesday and Sunday were below average in almost every week, so they are genuine weak days. Friday and Saturday beat the average in almost every week, so they are genuine best days.",
      { type: "h3", text: "Step 2: The new budget split" },
      "Cut each weak day by 50%, and give the freed budget to the best days.",
      {
        type: "table",
        head: ["Day", "Before", "After", "Change"],
        rows: [
          ["Monday", "₹10,000", "₹10,000", "No change"],
          ["Tuesday", "₹10,000", "₹5,000", "−50%"],
          ["Wednesday", "₹10,000", "₹10,000", "No change"],
          ["Thursday", "₹10,000", "₹10,000", "No change"],
          ["Friday", "₹10,000", "₹15,000", "+50%"],
          ["Saturday", "₹10,000", "₹15,000", "+50%"],
          ["Sunday", "₹10,000", "₹5,000", "−50%"],
          ["**Weekly total**", "**₹70,000**", "**₹70,000**", "**Same budget**"],
        ],
      },
      { type: "h3", text: "Step 3: What it could mean for results" },
      {
        type: "table",
        head: ["Metric", "Before", "After (if ROAS holds)"],
        rows: [
          ["Weekly spend", "₹70,000", "₹70,000"],
          ["Weekly revenue", "₹2,80,000", "₹3,07,500"],
          ["Blended ROAS", "4.0", "About 4.4"],
        ],
      },
      "That is roughly ₹27,500 more revenue a week from the same spend, **if each day's ROAS held at its historical level**.",
      "In practice, it usually won't hold fully. Spending 50% more on a day often makes that extra spend a little less efficient. Treat this as the best case, and measure the real result over the next few weeks.",

      { type: "h2", text: "How to apply day-of-week budgets in Ads Manager" },
      "You have two practical options with a daily budget.",
      { type: "h3", text: "Option 1: Automated rules (recommended)" },
      "Meta's automated rules can change budgets on a custom schedule. Set up one rule per change, for example:",
      {
        type: "ul",
        items: [
          "**Tuesday, early morning:** set the campaign daily budget to ₹5,000 (weak day)",
          "**Wednesday, early morning:** set it back to ₹10,000",
          "**Friday, early morning:** set it to ₹15,000 (best days, Friday and Saturday)",
          "**Sunday, early morning:** set it to ₹5,000 (weak day)",
          "**Monday, early morning:** set it back to ₹10,000",
        ],
      },
      "Check each rule in its first week to make sure it fired at the right time, in your ad account's time zone.",
      { type: "h3", text: "Option 2: Change budgets manually" },
      "If you only have a few weak and best days, a calendar reminder and a manual budget change each morning works fine. It is slower, but easy to control.",
      { type: "h3", text: "Why not use ad scheduling?" },
      "Meta's ad scheduling, or dayparting, only works with **lifetime budgets**, and it switches delivery on or off. Micro Analysis is about spending **less** on weak days, not zero. Weak days still bring in sales, just less efficiently.",
      { type: "h3", text: "A note on how Meta paces daily budgets" },
      "Meta treats a daily budget as an average across the week. It can spend more than your daily budget on a good day and less on a slow one. So Meta already shifts some spend between days. Micro Analysis pushes that further, based on your own 90-day history.",

      { type: "h2", text: "5 mistakes to avoid" },
      {
        type: "ol",
        items: [
          "**Using too little data.** Two or three weeks will mislead you. Wait for 90 days.",
          "**Averaging daily ROAS.** Always divide total revenue by total spend for each weekday.",
          "**Cutting weak days to zero.** Reduce them by about half instead. They still contribute sales.",
          "**Cutting the weekly budget by accident.** Every rupee taken from a weak day should move to a best day.",
          "**Setting it and forgetting it.** Patterns change with seasons, offers and audiences. Recheck your days every one to three months.",
        ],
      },

      { type: "h2", text: "When not to use day-of-week budgeting" },
      {
        type: "ul",
        items: [
          "**New accounts** with less than 90 days of steady data",
          "**Low-volume accounts** with only a few conversions a week, where daily results are mostly noise",
          "**Sale periods and festive seasons**, when normal weekday patterns don't apply",
          "**Accounts with no clear pattern**, where every day sits close to average. If nothing is consistently weak, keep the budget even.",
        ],
      },
      `Want more ways to get efficiency from the same budget? See [how to stop a ROAS drop when your winning ad starts fatiguing](${ROAS_DROP_POST}).`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is the best day to run Meta Ads?",
            a: "There is no single best day to run Meta Ads for every brand. It depends on when your own customers browse and buy. The only reliable answer comes from your account: pull at least 90 days of daily data, calculate ROAS for each weekday, and check which days are consistently stronger.",
          },
          {
            q: "How much data do you need for day-of-week budgeting?",
            a: "You need at least 90 days of data for day-of-week budgeting on Meta Ads. That gives you around 13 of each weekday, enough to separate a real pattern from temporary swings caused by competition, seasonality or auction conditions. Decisions based on two or three weeks are usually misleading.",
          },
          {
            q: "How much should you cut on weak days?",
            a: "Cut budget on consistently weak days by about 50%, and move that budget to your consistently best days. Don't cut weak days to zero, because they still bring in sales. Neutral days stay the same, and your total weekly budget should not change.",
          },
          {
            q: "Can you schedule Meta ads to run only on certain days?",
            a: "Yes, but Meta's ad scheduling only works with lifetime budgets, and it turns delivery fully on or off for the chosen days and hours. For day-of-week budgeting with a daily budget, use automated rules that change your budget on set days instead.",
          },
          {
            q: "Does changing budgets every day hurt Meta's learning?",
            a: "Big, frequent budget changes can disrupt delivery, so keep them moderate and predictable. Micro Analysis uses the same planned changes every week, such as half budget on weak days, rather than random daily edits. Watch results for the first few weeks, and adjust if performance becomes unstable.",
          },
        ],
      },

      { type: "h2", text: "Want us to run Micro Analysis on your account?" },
      "We look at your day-of-week patterns as part of every account review.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will analyse your last 90 days, show you your best and weakest days, and map out a new weekly budget split based on the A3 Flywheel.`,
    ],
  },
  {
    slug: "stop-roas-drop-winning-ad-fatigue",
    title: "How to Stop a ROAS Drop When Your Winning Ad Starts Fatiguing",
    metaTitle: "How to Stop a ROAS Drop When Your Winning Meta Ad Fatigues",
    metaDescription:
      "Your best Meta ad is fading? Don't pause it. Learn how to cut its spend gradually and stop a sharp ROAS drop, with the method we use across 20+ accounts.",
    excerpt:
      "Pausing a fading winner often turns a small ROAS dip into a sharp drop. How to scale it down gradually with spend limits, and make sure new creatives can take over.",
    date: "2026-12-08",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/stop-roas-drop-winning-ad-fatigue.webp",
    image: {
      src: "/blog/stop-roas-drop-winning-ad-fatigue.webp",
      alt: "How to stop a ROAS drop when a winning Meta ad starts fatiguing",
      title: "How to Stop a ROAS Drop When Your Winning Ad Starts Fatiguing",
      description: "A winning Meta ad starting to fatigue, and how to protect ROAS while it fades.",
      width: 1200,
      height: 628,
    },
    content: [
      "Read this before you pause your best-performing ad, because switching it off is often what turns a small ROAS dip into a sharp drop.",
      {
        type: "callout",
        text: "**Quick answer:** To stop a ROAS drop when your winning ad starts fatiguing, **don't pause it straight away**. Reduce its share of the budget gradually, using an ad set spending limit, so other ad sets can take over. Pausing a creative that drives most of your conversions removes them overnight, and ROAS often falls further.",
      },
      `Most advice on [creative fatigue](${FATIGUE_POST}) says the same thing: when performance drops, refresh or pause the ad. That works for small ads. It can backfire badly for a winner that carries most of your account.`,
      "In this guide, you will learn the method we use across the 20+ ad accounts we manage at Acquirely for [D2C and ecommerce brands](/ecommerce) and [lead-gen businesses](/lead-gen). It is part of our A3 Flywheel, and we call it update 1.2.",
      "You will learn:",
      {
        type: "ul",
        items: [
          "Why Meta concentrates budget on a few winners, and why that creates risk",
          "Why pausing a declining winner can make ROAS worse",
          "How to scale a fatiguing winner down gradually, step by step",
          "How to make sure new creatives are ready to take over",
        ],
      },
      `Want the full account setup first? Read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "Why winning Meta ads cause sudden ROAS drops" },
      "A sudden ROAS drop after a winning ad fatigues usually happens because **too much of your account depends on that one ad**. Meta often gives most of the budget to a handful of winners. When one of them weakens and you pause it, the account loses a big source of conversions all at once.",
      { type: "h3", text: "The pattern we see again and again" },
      "Here is what typically happens in a CBO campaign:",
      {
        type: "ol",
        items: [
          "**Meta concentrates budget.** Around 70% of the campaign budget goes to just three or four creatives.",
          "**They perform for months.** These ads can deliver strong results for a long time.",
          "**One starts to slip.** After four or five months, a creative keeps getting the same spend, or even more, while its ROAS slides from 4.5 to 3.5.",
          "**The instinct is to pause it.** It looks like the obvious fix.",
          "**ROAS falls further.** After the pause, account ROAS can drop from 3.5 to around 2.",
        ],
      },
      { type: "h3", text: "Why pausing makes it worse" },
      "A ROAS of 3.5 is lower than before, but it is still producing a large share of your sales. When you pause it:",
      {
        type: "ul",
        items: [
          "**Those conversions disappear overnight.** Nothing else in the account is ready to replace them.",
          "**The budget has to go somewhere.** Meta pushes it into ad sets that have never handled that much spend, often at weaker efficiency.",
          "**Learning gets disrupted.** A big, sudden change to how budget flows can unsettle the whole campaign.",
        ],
      },
      "The key lesson: **a declining ROAS does not always mean a winning creative should be paused immediately.** First, reduce its share of spend gradually, and give other ad sets the chance to absorb the budget.",

      { type: "h2", text: "Signs your winning ad is starting to fatigue" },
      "Creative fatigue on a winner is usually slow, not sudden. Look for several of these signs together, over a few weeks:",
      {
        type: "ul",
        items: [
          "☐ **ROAS trending down** week after week, not just one bad day",
          "☐ **Spend staying the same or rising** while results weaken",
          "☐ **Frequency climbing** as the same people see the ad again and again",
          "☐ **Click-through rate falling** compared with the ad's own history",
          "☐ **Cost per result rising** steadily",
          "☐ **The ad has run for several months** and still takes a large share of the budget",
        ],
      },
      { type: "h3", text: "When should you act?" },
      "Act when you see a **sustained trend**, not a single dip. Daily Meta results swing naturally with competition, demand and auction conditions.",
      "A useful check before you change anything:",
      {
        type: "table",
        head: ["Question", "If yes"],
        rows: [
          ["Has ROAS declined for two or more weeks in a row?", "The decline is likely real"],
          [`Is its ROAS still above your [break-even ROAS](${BREAK_EVEN_POST})?`, "It is still making you money, another reason to scale it down rather than pause it"],
          ["Is this creative taking a big share of campaign spend?", "Use the gradual method below, not a pause"],
          ["Do you have new creatives in the account that are already getting some spend?", "Redistribution will be easier"],
          ["Is the drop account-wide rather than just this ad?", "Check for seasonality, tracking or offer issues first"],
        ],
      },

      { type: "h2", text: "The fix: redistribute spend gradually" },
      "The fix is to **lower the fatiguing winner's share of spend step by step**, instead of switching it off. You do this with a **maximum ad set spending limit** in your CBO campaign. Each step pushes a little more budget to other ad sets, so the account never loses a big source of conversions all at once.",
      `How you do it depends on how your ad set is built. (New to budget types? See [ABO vs CBO on Meta Ads](${ABO_CBO_POST}).)`,
      { type: "h3", text: "Scenario 1: The ad set has one creative" },
      "This is the simpler case, and why we launch creative batches in separate ad sets.",
      {
        type: "ol",
        items: [
          "**Check its share of the campaign budget.** For example, the ad set is taking 60% of total campaign spend.",
          "**Set a maximum spend limit slightly below that.** Around 50% of the campaign budget is a good first step.",
          "**Lower the limit gradually over time.** Reduce it in small steps, not big jumps.",
          "**Monitor results after each step.** Watch account ROAS and conversions, not just this ad set.",
        ],
      },
      { type: "h3", text: "Worked example" },
      "An illustration with round numbers. Adjust the steps to your own account. A Prospecting CBO campaign spends ₹50,000 a day. One fatiguing winner takes about ₹30,000 of it, which is 60%.",
      {
        type: "table",
        head: ["Stage", "Maximum spend limit on the winner", "Share of campaign", "Budget freed for other ad sets"],
        rows: [
          ["Today", "No limit", "~60% (₹30,000)", "None"],
          ["Step 1", "₹25,000", "~50%", "~₹5,000"],
          ["Step 2", "₹20,000", "~40%", "~₹10,000"],
          ["Step 3", "₹15,000", "~30%", "~₹15,000"],
        ],
      },
      "Give each step several days before the next one, so you can see how the rest of the account absorbs the budget. Meta treats ad set spending limits as daily averages, so expect some daily variation.",
      { type: "h3", text: "Scenario 2: The ad set has multiple creatives" },
      "Ad set spending limits work on the whole ad set, not one ad inside it. So if your winner shares an ad set with other creatives, you need to separate it first.",
      {
        type: "ol",
        items: [
          "**Duplicate the individual creatives into a new ad set.** Keep them together, but now in a structure you control.",
          "**Pause the original ad set.**",
          "**Apply the same gradual spend reduction** to the new ad set, using a maximum spend limit.",
          "**Monitor delivery and performance closely** as spend shifts between ad sets.",
        ],
      },
      "Avoid abrupt changes at every stage. The aim is a smooth handover, not a sudden switch.",
      { type: "h3", text: "The core principle" },
      {
        type: "callout",
        text: "**Never switch off a major winning creative abruptly just because its ROAS has started to decline.** Reduce your dependence on it gradually, and let other ad sets take on more spend. You protect today's results while making room for tomorrow's winners.",
      },

      { type: "h2", text: "Make sure something is ready to take over" },
      "Gradual redistribution only works if other ad sets can absorb the budget well. That means your creative pipeline has to be running **before** a winner starts to fade.",
      "We use three creative systems every week:",
      {
        type: "ol",
        items: [
          "**Competitor-inspired research.** Review the ad libraries of at least five competitors and adapt the angles, hooks and formats that seem to be working.",
          "**Net-new concepts.** Completely original ideas, new messaging and new visual directions.",
          "**Winning creative iteration.** Work out why your winner works, then create variations of its hook, opening scene, headline, offer, visuals, copy, CTA or format.",
        ],
      },
      "The third system matters most here. A fresh version of a fading winner is often the best candidate to take over its budget.",
      `Each new batch goes into its own ad set with a temporary minimum spend, so it actually gets delivery. More on that in [why your new Meta ads aren't spending](${NOT_SPENDING_POST}). You can also see the kind of creatives we test in our [creative portfolio](/creatives).`,

      { type: "h2", text: "5 mistakes that turn a dip into a drop" },
      {
        type: "ol",
        items: [
          "**Pausing the winner overnight.** The most common mistake, and the most expensive one.",
          "**Cutting its spend in one big jump.** Going from 60% to 10% in a single change is almost as disruptive as pausing.",
          "**Reacting to one bad day.** Wait for a sustained trend before changing anything.",
          "**Having no new creatives ready.** If nothing else in the account can take the budget, redistribution has nowhere to go.",
          '**Duplicating the winner to "refresh" it.** A copy of the same ad usually fatigues just as fast. Iterate on the idea instead.',
        ],
      },
      "The bigger lesson is about risk. If three or four creatives carry 70% of your results, plan for the day they fade, long before it comes.",

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Should I pause a winning Meta ad when its ROAS drops?",
            a: "No, you should not pause a winning Meta ad the moment its ROAS drops, especially if it takes a large share of your budget. Pausing removes a major source of conversions overnight, and account ROAS can fall even further. Reduce its share of spend gradually instead, so other ad sets can take over.",
          },
          {
            q: "Why did my ROAS drop after I paused my best ad?",
            a: "Your ROAS likely dropped after pausing your best ad because that ad was still producing a big share of your conversions, even at lower efficiency. Once it stopped, the budget moved to ad sets that were not ready for that much spend. Gradual redistribution avoids this sudden gap.",
          },
          {
            q: "How do I reduce spend on one Meta ad in a CBO campaign?",
            a: "To reduce spend on one Meta ad in a CBO campaign, put it in its own ad set and use a maximum ad set spending limit. If the ad shares an ad set with others, duplicate the creatives into a new ad set first, pause the original, then lower the new ad set's limit step by step.",
          },
          {
            q: "How long does a winning Meta ad last?",
            a: "There is no fixed lifespan for a winning Meta ad. In our accounts, strong winners can perform for several months before ROAS starts to slide, often after four or five months. Watch for a sustained trend in ROAS, frequency and click-through rate rather than relying on a set number of days.",
          },
          {
            q: "How do I know if it's creative fatigue or something else?",
            a: "Creative fatigue usually shows as one ad declining while frequency rises and click-through rate falls. If ROAS drops across the whole account at the same time, look at other causes first, such as seasonality, tracking issues, offer changes or website problems, before changing your winner's spend.",
          },
        ],
      },

      { type: "h2", text: "Worried about a winner that's starting to slip?" },
      "The right moves depend on how much of your account depends on that ad, and what is ready to replace it.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your budget concentration, creative pipeline and structure against the A3 Flywheel, and plan a safe handover.`,
    ],
  },
  {
    slug: "audience-overlap-meta-ads",
    title: "Audience Overlap on Meta Ads: How to Find and Fix It in 5 Easy Steps",
    metaTitle: "Audience Overlap on Meta Ads: How to Find and Fix It",
    metaDescription:
      "Are your Meta campaigns competing with each other? See how to spot audience overlap and fix it in 5 easy steps, with the setup we use for 20+ ad accounts.",
    excerpt:
      "Rising Meta Ads costs with no obvious cause? Your own campaigns may be competing for the same people. How to spot audience overlap and fix it in five steps.",
    date: "2026-12-04",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/audience-overlap-meta-ads.webp",
    image: {
      src: "/blog/audience-overlap-meta-ads.webp",
      alt: "Audience overlap on Meta Ads: how to find and fix it",
      title: "Audience Overlap on Meta Ads: How to Find and Fix It in 5 Easy Steps",
      description:
        "Two Meta Ads audiences overlapping, and the five steps to find and fix it.",
      width: 1200,
      height: 628,
    },
    content: [
      "If your Meta Ads costs keep creeping up even though nothing obvious changed, read on, because your own campaigns may be competing against each other.",
      {
        type: "callout",
        text: "**Quick answer: Audience overlap on Meta Ads** happens when two or more of your ad sets can reach the same people at the same time. They end up competing for the same users, splitting delivery and learning, and making results harder to read. You fix it by consolidating overlapping prospecting into one broad campaign and excluding past buyers.",
      },
      "In this guide, you will learn how to spot overlap in your account and fix it in five steps. You will also see the real change we made across the 20+ ad accounts we manage at Acquirely for [D2C and ecommerce brands](/ecommerce) and [lead-gen businesses](/lead-gen): we removed an entire campaign to cut overlap.",
      "You will learn:",
      {
        type: "ul",
        items: [
          "What audience overlap is, and why it matters more after the Andromeda update",
          "The warning signs that your campaigns are competing with each other",
          "A 5-step process to find and fix overlap",
          "What a clean, low-overlap account structure looks like",
        ],
      },
      `Want the full structure straight away? Read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is audience overlap on Meta Ads?" },
      "**Audience overlap on Meta Ads** is when the same person is eligible to see ads from two or more of your ad sets at the same time. Your ad sets then compete for the same users instead of reaching new ones. The more overlap you have, the more your account works against itself.",
      "A simple example: you run one campaign targeting broad audiences in India aged 25 to 45, and a second campaign targeting the same broad audience with your best ads. To Meta, those are two ad sets chasing exactly the same people.",

      { type: "h2", text: "Why audience overlap hurts more after Andromeda" },
      `Before the [Andromeda update](${ANDROMEDA_POST}), many accounts used narrow interest audiences. Overlap was easier to see, because you could compare one interest stack against another.`,
      "Now most prospecting runs broad. That is the right move, but it creates a new trap: **two broad ad sets in the same country almost always overlap almost completely.** If you split broad prospecting across several campaigns, you are effectively running the same audience more than once.",
      "Overlap hurts you in four ways:",
      {
        type: "ul",
        items: [
          "**Your ad sets compete for the same people.** Instead of reaching new buyers, your campaigns fight over the same users.",
          "**Delivery and learning get split.** Conversion data is spread across several ad sets, so each one learns more slowly.",
          `**Frequency creeps up.** The same people see your ads from several places, which speeds up [creative fatigue](${FATIGUE_POST}).`,
          "**Results become hard to read.** When two campaigns reach the same buyer, it is unclear which one deserves the credit.",
        ],
      },

      { type: "h2", text: "Signs your Meta campaigns have audience overlap" },
      "Overlap rarely shows up as an error. It shows up as slow, unexplained decline. Watch for these signs:",
      {
        type: "ul",
        items: [
          "☐ **Cost per result rises when you add a campaign**, even though total budget barely changed",
          "☐ **Frequency climbs** across several campaigns at once",
          "☐ **The same winning ads** run in more than one prospecting campaign",
          "☐ **One campaign improves while another drops** by about the same amount, as if they are trading results",
          "☐ **Several ad sets stay in learning** for longer than expected",
          "☐ **Total conversions stay flat** while you keep adding ad sets and budget",
        ],
      },
      "If you tick two or more, overlap is a likely cause.",

      { type: "h2", text: "The most common causes of overlap" },
      {
        type: "table",
        head: ["Cause", "Why it creates overlap"],
        rows: [
          ["Separate testing and scaling campaigns", "Both target the same broad audience, often with the same winning ads"],
          ["Several broad prospecting campaigns", "Broad audiences in the same location are almost identical"],
          ["Many interest ad sets with similar interests", "Interests overlap heavily, and Meta now treats them mostly as suggestions anyway"],
          ["Lookalikes of different sizes running together", "A 1% lookalike sits inside a 3% lookalike of the same source"],
          ["Past buyers not excluded from prospecting", "Prospecting and retention end up reaching the same customers"],
          ['Duplicated ad sets used to "scale"', "Each copy competes with the original for the same people"],
        ],
      },

      { type: "h2", text: "How to find and fix audience overlap in 5 easy steps" },
      { type: "h3", text: "Step 1: Map every active campaign and ad set" },
      "List every live prospecting and retention campaign in a simple sheet. For each ad set, note:",
      {
        type: "ul",
        items: [
          "Location, age and gender settings",
          "Audience type: broad, interests, lookalike or Custom Audience",
          "Exclusions used",
          "The main ads running inside it",
          "Its share of spend and results",
        ],
      },
      'This map alone often reveals the problem. Two "different" campaigns frequently turn out to have the same settings.',

      { type: "h3", text: "Step 2: Check how much your audiences overlap" },
      "For saved audiences, lookalikes and Custom Audiences, use Meta's **Audience Overlap tool**:",
      {
        type: "ol",
        items: [
          "Go to **Audiences** in Ads Manager.",
          "Tick the audiences you want to compare.",
          "Open the **Actions** menu and choose **Show Audience Overlap**.",
        ],
      },
      "The tool compares saved audiences only, not the targeting set inside each ad set. So for broad ad sets, use common sense instead: if two broad ad sets share the same location and age range, treat them as close to 100% overlap.",

      { type: "h3", text: "Step 3: Check your creative overlap too" },
      "Audience overlap is worse when the same ads run in several places. Look for winning creatives that appear in more than one prospecting campaign.",
      "When the same people and the same ads appear in two campaigns, you are paying to run one campaign twice.",

      { type: "h3", text: "Step 4: Consolidate into one prospecting campaign" },
      "This is the step that fixes it. Move your prospecting into **one Prospecting CBO campaign** with broad targeting, and keep a separate **Retention campaign** for past buyers.",
      "Then set up your exclusions:",
      {
        type: "ul",
        items: [
          "**Exclude past buyers** from Prospecting, using your purchaser or customer list Custom Audience",
          `**Target only past buyers** in Retention (see [how to set up a Meta Ads retention campaign](${RETENTION_POST}))`,
        ],
      },
      "Inside Prospecting, launch each new weekly batch of creatives in its own ad set, and let CBO move budget to the winners.",

      { type: "h3", text: "Step 5: Migrate gradually and monitor" },
      "Don't switch everything off in one day. Lower budgets on the old overlapping campaigns step by step as the consolidated campaign takes over.",
      "For the first two to four weeks, watch:",
      {
        type: "ul",
        items: [
          "Cost per result",
          "Frequency",
          "Total conversions across the account, not just per campaign",
        ],
      },

      { type: "h2", text: "How we cut overlap in our own accounts" },
      "This process came from a real change in our A3 Flywheel framework, which we call **update 1.1**.",
      "We used to run three campaigns: Prospecting for testing, a separate **Scale campaign** for winners, and Retention. Both Prospecting and Scale targeted largely the same broad audience, and often ran the same winning creatives.",
      "When we looked closer, two things stood out:",
      {
        type: "ol",
        items: [
          "**The two campaigns were competing for the same users.** We were creating internal competition for no reason.",
          "**Prospecting was already scaling the winners.** About **90% of the Prospecting budget** was already going to the strongest creatives. Duplicating them into Scale was usually unnecessary.",
        ],
      },
      "So we removed the Scale campaign and merged testing and scaling into one Prospecting CBO. The new flow is simple:",
      { type: "callout", text: "**Test new creatives → Identify winners → Let Meta scale them inside the same Prospecting CBO.**" },

      { type: "h2", text: "Before vs after: what a low-overlap account looks like" },
      {
        type: "table",
        head: ["", "❌ High-overlap setup", "✅ Low-overlap setup"],
        rows: [
          ["Prospecting campaigns", "Several: testing, scaling, extra broad campaigns", "One Prospecting CBO"],
          ["Where winners scale", "Duplicated into a scale campaign", "Inside the same Prospecting CBO"],
          ["Audiences", "Broad and interest ad sets on the same people", "Broad, with past buyers excluded"],
          ["Past buyers", "Reached by both prospecting and retention", "Reached only by Retention"],
          ["Same ads in many places", "Yes", "No"],
          ["Ease of reading results", "Hard: credit is split", "Clear: one campaign per job"],
        ],
      },

      { type: "h2", text: "5 mistakes to avoid when fixing overlap" },
      {
        type: "ol",
        items: [
          "**Pausing all old campaigns at once.** You can lose a big source of conversions overnight. Shift budget gradually.",
          "**Duplicating ad sets to scale.** Every copy targets the same people as the original. Let CBO scale winners instead.",
          "**Forgetting the buyer exclusion.** Without it, prospecting budget keeps going to people who already bought.",
          "**Putting retention audiences inside prospecting.** Warm audiences convert cheaply, so CBO will pour budget into them and hide your real acquisition cost.",
          "**Adding new ads to old ad sets.** It doesn't reduce overlap, and new creatives get little spend. Use a new ad set for each new batch, with a temporary minimum spend.",
        ],
      },
      `New ads not getting delivery after you consolidate? Read [why your new Meta ads aren't spending](${NOT_SPENDING_POST}). Choosing between budget types? See [ABO vs CBO on Meta Ads](${ABO_CBO_POST}).`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is audience overlap in Meta Ads?",
            a: "Audience overlap in Meta Ads is when two or more of your ad sets can reach the same people at the same time. Instead of finding new buyers, your ad sets compete for the same users. This splits delivery and learning, raises frequency and makes it harder to see which campaign is really working.",
          },
          {
            q: "How do I check audience overlap on Meta?",
            a: "Check audience overlap on Meta with the Audience Overlap tool. Go to Audiences in Ads Manager, select the saved audiences you want to compare, then choose Show Audience Overlap from the Actions menu. It only compares saved audiences, so treat broad ad sets with the same location and age as fully overlapping.",
          },
          {
            q: "What is a safe level of audience overlap?",
            a: "There is no official safe level of audience overlap, and broad ad sets in the same country overlap almost completely by default. A better question is whether you run more than one campaign for the same job. Keep one prospecting campaign for new customers and one retention campaign for past buyers.",
          },
          {
            q: "Do separate testing and scaling campaigns cause overlap?",
            a: "Yes, separate testing and scaling campaigns usually cause overlap when both target the same broad audience. They often run the same winning ads too. In our accounts, CBO was already giving about 90% of the prospecting budget to the winners, so we merged testing and scaling into one Prospecting CBO campaign.",
          },
          {
            q: "Does audience overlap matter with broad targeting?",
            a: "Yes, audience overlap matters even more with broad targeting. Two broad ad sets in the same location reach almost exactly the same people, so splitting broad prospecting across several campaigns is like running one audience twice. Keep broad prospecting in one campaign, and use separate ad sets inside it for new creative tests.",
          },
        ],
      },

      { type: "h2", text: "Want a second pair of eyes on your account?" },
      "Overlap is one of the most common issues we find in account audits, and one of the quickest to fix.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will map your campaigns, find where they compete with each other and show you a cleaner structure based on the A3 Flywheel.`,
    ],
  },
  {
    slug: "abo-vs-cbo-meta-ads",
    title: "ABO vs CBO on Meta Ads: What's the Difference?",
    metaTitle: "ABO vs CBO on Meta Ads: What's the Difference? (2027)",
    metaDescription:
      "ABO or CBO on Meta Ads? See how each budget option works, the pros and cons, when to use which, and how we test and scale inside one CBO campaign.",
    excerpt:
      "ABO or CBO on Meta Ads? How each budget option works, the newer budget sharing option in between, when to use which, and why we run one CBO campaign across 20+ accounts.",
    date: "2026-11-28",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/abo-vs-cbo-meta-ads.webp",
    image: {
      src: "/blog/abo-vs-cbo-meta-ads.webp",
      alt: "ABO vs CBO on Meta Ads comparison",
      title: "ABO vs CBO on Meta Ads: What's the Difference?",
      description:
        "How ad set budgets (ABO) and campaign budgets (CBO) differ on Meta Ads, and when to use each.",
      width: 1200,
      height: 628,
    },
    content: [
      "Read this before you set the budget on your next Meta campaign, because ABO and CBO decide who controls your money: you or Meta.",
      {
        type: "callout",
        text: "**The main difference between ABO and CBO on Meta Ads is where the budget sits.** With **ABO (ad set budget)**, you set a budget on each ad set and control exactly how much each one spends. With **CBO (campaign budget)**, you set one budget for the whole campaign, and Meta moves spend to the ad sets it predicts will perform best.",
      },
      'In this guide, you will see a clear comparison of both, the newer "budget sharing" option in between, and when to use each. You will also see the setup we run across the 20+ ad accounts we manage at Acquirely, and why we chose CBO.',
      "You will learn:",
      {
        type: "ul",
        items: [
          "What ABO and CBO mean in today's Ads Manager",
          "The pros and cons of each, side by side",
          "When ABO still makes sense, and when CBO is the better choice",
          "How to test new creatives fairly inside a CBO campaign",
        ],
      },
      `Want our full account setup? Read the guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is ABO on Meta Ads?" },
      "**ABO** stands for **ad set budget optimisation**. You set a separate daily or lifetime budget on every ad set in the campaign, and each ad set spends its own budget, no matter how the others perform. You get full control over how much each audience or creative test receives.",
      "Example: three ad sets at ₹2,000 a day each. Each one spends about ₹2,000, even if one is clearly beating the other two.",

      { type: "h2", text: "What is CBO on Meta Ads?" },
      "**CBO** stands for **campaign budget optimisation**. Meta now calls it **Advantage+ campaign budget**. You set one budget at the campaign level, and Meta distributes it across your ad sets in real time, sending more to the ad sets it expects to deliver the best results.",
      "Example: one ₹6,000 campaign budget across the same three ad sets. Meta might spend ₹4,000 on the strongest, ₹1,500 on the next and ₹500 on the weakest.",
      "You can still guide CBO with **ad set spending limits**, a minimum or maximum per ad set. Meta now treats these as daily averages rather than strict daily figures.",

      { type: "h2", text: "What is ad set budget sharing?" },
      "**Ad set budget sharing** is a middle option for ABO campaigns. You still set a budget per ad set, but Meta can move **up to 20%** of one ad set's daily budget to another ad set in the same campaign when it predicts better results. Your total campaign spend stays the same.",
      "Think of it as ABO with a little CBO-style flexibility added. It needs at least two ad sets in the campaign.",

      { type: "h2", text: "ABO vs CBO: side-by-side comparison" },
      {
        type: "table",
        head: ["", "🔢 ABO (ad set budget)", "🤖 CBO (campaign budget)"],
        rows: [
          ["Where the budget is set", "On each ad set", "Once, on the campaign"],
          ["Who decides the split", "You", "Meta's AI"],
          ["Control over each ad set", "High", "Lower, guided by spend limits"],
          ["Spend on weak ad sets", "Continues until you change it", "Reduced automatically"],
          ["Spend on new, untested ad sets", "Guaranteed", "Often very low without a minimum spend"],
          ["Management effort", "High: many budgets to adjust", "Low: one budget to manage"],
          ["Scaling", "Raise each ad set's budget", "Raise one campaign budget"],
          ["Best for", "Strict tests, very different audiences or offers", "Testing and scaling with similar broad ad sets"],
          ["Fit after Andromeda", "Good for controlled tests", "Strong for consolidated, broad structures"],
        ],
      },
      { type: "h3", text: "ABO pros and cons" },
      "**Pros**",
      {
        type: "ul",
        items: [
          "Every ad set gets exactly the spend you set",
          "Clean, fair comparisons between tests",
          "Useful when audiences or offers are very different",
        ],
      },
      "**Cons**",
      {
        type: "ul",
        items: [
          "Budget keeps flowing to weak ad sets until you step in",
          "More manual work as the account grows",
          "Scaling means editing many budgets one by one",
        ],
      },
      { type: "h3", text: "CBO pros and cons" },
      "**Pros**",
      {
        type: "ul",
        items: [
          "Meta moves budget to the best performers automatically",
          "One budget to manage and scale",
          "Works well with broad targeting and a consolidated structure",
        ],
      },
      "**Cons**",
      {
        type: "ul",
        items: [
          "New ad sets can get almost no spend next to proven ones",
          "Less control over how each ad set is funded",
          "Meta can put most of the budget behind a few ads, which creates risk when they fatigue",
        ],
      },

      { type: "h2", text: "When should you use ABO vs CBO?" },
      {
        type: "table",
        head: ["Your situation", "Use"],
        rows: [
          ["Several broad ad sets with similar audiences", "✅ CBO"],
          ["Weekly creative testing plus scaling winners in one place", "✅ CBO with minimum spend on new ad sets"],
          ["Steady conversion data and you want less manual work", "✅ CBO"],
          ["Very different audiences, offers or locations that need fixed budgets", "🔢 ABO"],
          ["A strict A/B test where each side must get equal spend", "🔢 ABO"],
          ["You want ABO control but some flexibility", "🔀 ABO with budget sharing"],
        ],
      },
      "**Rule of thumb:** use ABO when you need control over each ad set. Use CBO when your ad sets are similar and you want Meta to find the winners.",

      { type: "h2", text: "How we use CBO for both testing and scaling" },
      "At Acquirely, we run one **Prospecting CBO campaign** that handles both creative testing and scaling, plus a separate Retention campaign for past buyers.",
      "We used to run separate testing and scaling campaigns. We merged them for two reasons:",
      {
        type: "ol",
        items: [
          "**Less audience overlap.** Both campaigns were chasing the same broad audience, often with the same winning ads, so they competed in the same auctions.",
          "**CBO was already scaling the winners.** In our accounts, about **90% of the Prospecting budget** was already going to the strongest creatives. Duplicating them into a scale campaign was usually unnecessary.",
        ],
      },
      { type: "h3", text: "Fixing CBO's biggest weakness: new ad sets not getting spend" },
      "CBO's main downside is that it favours ad sets with history. A brand-new batch of creatives can sit in the campaign and get almost nothing.",
      "We solve this with the **Minimum Spend Rule**:",
      {
        type: "ul",
        items: [
          "Launch each weekly creative batch in its **own new ad set**",
          "Set a minimum spend of about **1× your target Cost Per Result** on it",
          "Keep it for **7 days**, then remove it",
          "Apply it **only once** per ad set",
        ],
      },
      `This gives you ABO-style fairness for new tests, while CBO still scales the winners. The full method is in our post on [why new Meta ads aren't spending](${NOT_SPENDING_POST}).`,

      { type: "h2", text: "5 common ABO and CBO mistakes" },
      {
        type: "ol",
        items: [
          "**Mixing very different ad sets in one CBO.** If one ad set targets past buyers and another targets cold audiences, CBO will pour budget into the easy one. Keep retargeting and retention in their own campaign.",
          "**Adding new ads to a proven ad set.** Meta usually keeps backing the existing winner, so new ads get ignored. Launch new creatives in a new ad set.",
          "**Judging new CBO ad sets too early.** A new ad set with two days of tiny spend has not been tested. Give it a fair minimum spend for 7 days first.",
          "**Making big, sudden budget jumps.** Large changes can push campaigns back into the learning phase. Increase budgets in steady steps and watch results.",
          "**Running too many ABO ad sets on the same audience.** They end up bidding against each other. If the audiences are the same, consolidate into one CBO.",
        ],
      },

      { type: "h2", text: "How to switch from ABO to CBO" },
      "Follow these steps to move over without a sudden dip in results:",
      {
        type: "ol",
        items: [
          "**List your ABO ad sets and results.** Note which ones bring in most of your conversions.",
          "**Create a new CBO campaign.** Set the campaign budget roughly equal to the total of the ABO ad sets you are replacing.",
          "**Rebuild your best ad sets inside it.** Use broad audiences and your strongest creatives, with past buyers excluded.",
          "**Add a minimum spend to any brand-new test ad sets.** About 1× your target Cost Per Result, for 7 days.",
          "**Wind down the ABO campaign gradually.** Lower its budgets step by step as the CBO campaign takes over, instead of pausing everything at once.",
        ],
      },
      `Not sure about the targeting side? Read [broad targeting vs interest targeting on Meta](${TARGETING_POST}).`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is CBO better than ABO on Meta Ads?",
            a: "CBO is better than ABO for most Meta Ads accounts that run similar, broad ad sets and want to scale. Meta automatically moves budget to the strongest ad sets, which saves time and money. ABO is better when you need strict, equal budgets, such as for controlled tests or very different audiences.",
          },
          {
            q: "What does CBO stand for in Meta Ads?",
            a: "CBO stands for campaign budget optimisation in Meta Ads. Meta now calls it Advantage+ campaign budget. It means you set one budget at the campaign level, and Meta distributes that budget across your ad sets in real time, based on which ones it predicts will perform best.",
          },
          {
            q: "Is ABO better for testing new creatives?",
            a: "ABO is easier for testing because every ad set gets the spend you set. But you can test fairly inside CBO too. Launch each new creative batch in its own ad set with a temporary minimum spend of about 1× your target Cost Per Result for 7 days, then remove it.",
          },
          {
            q: "What is ad set budget sharing on Meta?",
            a: "Ad set budget sharing is a Meta option for ad set budget campaigns. It lets Meta move up to 20% of one ad set's daily budget to another ad set in the same campaign when it predicts better results. Total campaign spend stays the same. It sits between strict ABO and full CBO.",
          },
          {
            q: "Can you switch from ABO to CBO on an existing campaign?",
            a: "You can change the budget type on an existing campaign, but it is usually safer to build a new CBO campaign. That way, you keep your ABO results running while the new campaign learns. Then lower the ABO budgets step by step as the CBO campaign takes over, instead of switching everything overnight.",
          },
        ],
      },

      { type: "h2", text: "Not sure which setup fits your account?" },
      "The right budget setup depends on your structure, creative pipeline and conversion volume.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will review your campaigns against the A3 Flywheel and show you exactly where your budget is leaking.`,
    ],
  },
  {
    slug: "meta-ads-not-spending",
    title: "Why Your New Meta Ads Aren't Spending (And How to Fix It)",
    metaTitle: "Why Your New Meta Ads Aren't Spending (And How to Fix It)",
    metaDescription:
      "New Meta ads not spending? Learn why Meta keeps backing old ad sets, and use our 7-day Minimum Spend Rule to give every new creative a fair test.",
    excerpt:
      "New Meta ads not spending? Why Meta keeps backing older ad sets, a 6-point checklist to rule out simpler problems, and the 7-day Minimum Spend Rule we use across 20+ accounts.",
    date: "2026-11-23",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/meta-ads-not-spending.webp",
    image: {
      src: "/blog/meta-ads-not-spending.webp",
      alt: "Why new Meta ads aren't spending and how the Minimum Spend Rule fixes it",
      title: "Why Your New Meta Ads Aren't Spending (And How to Fix It)",
      description:
        "Why Meta keeps spending on older ad sets instead of your new creatives, and how a 7-day minimum spend gives every new Pack a fair test.",
      width: 1200,
      height: 628,
    },
    content: [
      "If you have ever launched a fresh batch of creatives and watched Meta spend almost nothing on them, keep reading, because the problem is rarely the creatives themselves.",
      {
        type: "callout",
        text: "**Quick answer: New Meta ads often aren't spending** because Meta keeps pushing budget to older ad sets that already have a proven performance history. Your new ads never get enough delivery to prove themselves. The fix is a temporary **minimum spend** on each new ad set, roughly 1× your target Cost Per Result for 7 days.",
      },
      "In this guide, you will find out exactly why this happens and how to diagnose it in a few minutes. You will also get the Minimum Spend Rule we use across the 20+ ad accounts we manage at Acquirely.",
      "You will learn:",
      {
        type: "ul",
        items: [
          "The real reasons new ads get little or no spend",
          "A quick checklist to rule out simpler problems first",
          "The Minimum Spend Rule, step by step, with a worked example",
          "What to do after the 7-day test, and the mistakes to avoid",
        ],
      },
      `Want to see where this rule fits in a full account setup? Read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "Why aren't my new Meta ads spending?" },
      "Your new Meta ads usually aren't spending because **Meta favours what it already trusts**. In a campaign budget (CBO) setup, older ad sets have weeks of conversion data, so Meta keeps sending them most of the budget. New ads start with zero history, so they get very little delivery and never collect enough data to compete.",
      "Here are the most common causes, from most to least likely.",
      { type: "h3", text: "1. Older ad sets have the performance history" },
      "This is the big one. With Advantage+ campaign budget, Meta moves spend to the ad sets it predicts will perform best. An ad set that has been converting for months looks far safer than one that launched this morning.",
      "The result: your new Pack of creatives sits in the campaign, technically live, while the old ad sets take almost all the spend.",
      { type: "h3", text: "2. You added new ads into an existing ad set" },
      "When you drop new creatives into an ad set that already has a winner, Meta usually keeps backing the winner. The new ads get a tiny share of impressions.",
      "Worse, adding new ads can also change how Meta distributes budget inside that ad set, and cut spend on the ads that were already working. That is why we launch every new creative batch in its own new ad set.",
      { type: "h3", text: "3. Your new ads are too similar to old ones" },
      "After the Andromeda update, many practitioners report that Meta treats very similar ads as the same idea. If your new ads are the old winner with a different background colour, Meta has little reason to give them separate delivery.",
      { type: "h3", text: "4. Your budget is too small for your Cost Per Result" },
      "If your target Cost Per Purchase is ₹1,000 and the whole campaign spends ₹2,000 a day, there is simply not enough budget for new ad sets to get a fair share alongside proven ones.",
      { type: "h3", text: "5. Something technical is blocking delivery" },
      "Sometimes it is not about budget at all. The ads may still be in review, rejected, scheduled for later, or limited by a setting you forgot about.",

      { type: "h2", text: "Check these 6 things before you change anything" },
      "Rule out the simple problems first. It takes five minutes and saves you from fixing the wrong thing.",
      {
        type: "ul",
        items: [
          '**Ad status:** are all new ads approved and "Active", not "In review" or "Rejected"?',
          "**Schedule:** is the ad set scheduled to start now, not at a later date?",
          "**Spend limits:** is there an old maximum spend limit on the ad set capping it?",
          "**Account issues:** any billing problems or account spending limits reached?",
          "**Budget vs Cost Per Result:** is the campaign budget big enough to fund new tests alongside proven ad sets?",
          "**Creative difference:** are the new ads genuinely new concepts, or small tweaks of old ones?",
        ],
      },
      "If everything checks out and the new ad set is still getting little or no spend, the cause is almost certainly budget allocation. Meta is backing your proven ad sets. That is exactly what the Minimum Spend Rule fixes.",

      { type: "h2", text: "The fix: the Minimum Spend Rule" },
      "The **Minimum Spend Rule** means you give every new creative ad set a temporary **minimum daily spend of about 1× your target Cost Per Result**, for **7 days**. After 7 days, you remove it and let Meta decide. Each new batch gets a fair test, without forcing budget into ads that don't perform.",
      "We built this rule after testing it across our client accounts. It solves a real business problem too: brands invest serious time and money in new creatives, and that investment is wasted if the ads never get spend.",
      { type: "h3", text: "How to set it up in 6 steps" },
      {
        type: "ol",
        items: [
          "**Launch each new creative batch in its own new ad set.** We call each weekly batch a Pack. Use the same broad audience as your other prospecting ad sets.",
          "**Open the ad set's budget settings.** In a campaign using Advantage+ campaign budget, turn on ad set spending limits.",
          "**Set the minimum daily spend to about 1× your target Cost Per Result.** Leave the maximum empty.",
          '**Note the start date.** Add it to the ad set name, for example "Pack 12 | Min spend until 21 Nov".',
          "**Leave it alone for 7 days.** Don't judge it after day 2.",
          "**Remove the minimum spend on day 7.** From here, the ad set has to earn its budget.",
        ],
      },
      { type: "h3", text: "Worked example" },
      {
        type: "table",
        head: ["Setting", "Value"],
        rows: [
          ["Target Cost Per Purchase", "₹1,000"],
          ["Minimum daily spend on the new ad set", "About ₹1,000"],
          ["Duration", "7 days"],
          ["Minimum test spend for the Pack", "About ₹7,000"],
          ["After day 7", "Minimum removed, Meta allocates naturally"],
        ],
      },
      "Two practical notes:",
      {
        type: "ul",
        items: [
          "**Keep room in your campaign budget.** If several new ad sets have minimums at once, make sure their total still leaves plenty of budget for your proven ad sets.",
          "**Treat the limit as an average.** Meta has moved ad set spending limits towards a daily average rather than a strict daily figure, so expect some daily variation.",
        ],
      },
      { type: "h3", text: "Why 7 days?" },
      "Seven days gives a new Pack enough delivery to collect data and build early engagement across every day of the week. It also gives Meta enough signals to judge how the new creatives really perform.",
      "If the Pack is strong, Meta often starts spending **more** than the minimum on it, even before day 7.",

      { type: "h2", text: "What happens after the 7-day test?" },
      "Once you remove the minimum spend, Meta makes the call on its own. There are only two outcomes:",
      {
        type: "table",
        head: ["Outcome", "What you see", "What to do"],
        rows: [
          ["✅ The Pack is competitive", "Meta keeps spending on it, often more than the old minimum", "Leave it running. Iterate on the winning ads in your next Pack."],
          ["❌ The Pack is not competitive", "Spend drops off, or stops almost completely", "Let it go. Learn from what didn't work and test new concepts next week."],
        ],
      },
      "Either way, you now have a real answer, based on real spend, instead of a guess based on almost no data.",
      { type: "h3", text: "The one rule you must not break" },
      "**Apply the minimum spend to an ad set only once.**",
      "After its 7-day test, never put a minimum spend back on that same ad set. If Meta stopped spending on it, that is the answer. Forcing budget back into it just means paying for ads Meta has already decided are less competitive.",
      "A new idea deserves a new ad set and a fresh test. An old ad set has to earn its spend.",

      { type: "h2", text: "5 mistakes that keep new ads from spending" },
      {
        type: "ol",
        items: [
          "**Adding new ads to old ad sets.** It protects nobody: the new ads get ignored and the old winner can lose spend. Use a new ad set for every batch.",
          "**Judging too early.** Pausing a new ad set after two days of low spend means you never gave it a real test.",
          "**Leaving the minimum on forever.** A permanent minimum forces budget into ads that may not deserve it. Remove it on day 7.",
          "**Setting minimums your budget can't support.** Five new ad sets at ₹1,000 minimum each will squeeze a ₹6,000 a day campaign. Launch fewer Packs or raise the budget.",
          "**Testing tweaks instead of ideas.** A new background colour is not a new ad. Give Meta genuinely different concepts so they have a reason to get delivery.",
        ],
      },
      `New to how Meta delivers ads now? Read [Meta Andromeda update explained](${ANDROMEDA_POST}) for the background.`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Why is Meta not spending on my new ad set?",
            a: "Meta is not spending on your new ad set because it prefers ad sets with a proven performance history. In a campaign budget setup, older ad sets with steady conversions look safer, so they take most of the spend. A temporary minimum spend on the new ad set gives it enough delivery to prove itself.",
          },
          {
            q: "How much minimum spend should I set for new Meta ads?",
            a: "Set the minimum spend for new Meta ads at roughly 1× your target Cost Per Result per day, at the ad set level. If your target Cost Per Purchase is ₹1,000, set about ₹1,000 per day. Keep it for 7 days, then remove it and let Meta allocate budget on performance.",
          },
          {
            q: "Should I add new creatives to an existing ad set?",
            a: "No, you should usually not add new creatives to an existing ad set that already has a winner. Meta tends to keep backing the proven ad, so new creatives get little delivery, and the change can also disrupt the winner. Launch each new batch of creatives in its own new ad set instead.",
          },
          {
            q: "How long should I wait before judging new Meta ads?",
            a: "Wait at least 7 days before judging new Meta ads, and make sure they actually received meaningful spend in that time. Judging after one or two days, or after almost no spend, tells you very little. Seven days covers every day of the week and gives Meta enough signals.",
          },
          {
            q: "Can I use ad set minimum spend without CBO?",
            a: "Ad set spending limits are a feature of Advantage+ campaign budget, also called CBO. Without it, each ad set has its own budget, so you control spend directly by setting that ad set's daily budget. The same idea still applies: give each new test enough budget for a fair 7-day test.",
          },
        ],
      },

      { type: "h2", text: "Still struggling to get new ads to spend?" },
      "If you have tried everything and your best new creatives still sit unused, the problem is usually your account structure.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will check your campaign structure, budgets and creative testing setup against the A3 Flywheel.`,
    ],
  },
  {
    slug: "broad-targeting-vs-interest-targeting-meta",
    title: "Broad Targeting vs Interest Targeting on Meta: Which Wins in 2027?",
    metaTitle: "Broad vs Interest Targeting on Meta: Which Is Best in 2027?",
    metaDescription:
      "Broad or interest targeting on Meta? Compare both side by side, see what changed in 2026, and learn which one fits your brand, from 20+ ad accounts.",
    excerpt:
      "Broad or interest targeting on Meta? A side-by-side comparison, what changed in 2025 and 2026, and how to move to broad without breaking results.",
    date: "2026-11-20",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/broad-targeting-vs-interest-targeting-meta.webp",
    image: {
      src: "/blog/broad-targeting-vs-interest-targeting-meta.webp",
      alt: "Broad targeting vs interest targeting on Meta Ads comparison",
      title: "Broad Targeting vs Interest Targeting on Meta: Which Is Best in 2027?",
      description:
        "Broad targeting vs interest targeting on Meta Ads: who picks the audience, what changed in 2026, and which one fits your brand.",
      width: 1200,
      height: 628,
    },
    content: [
      "Read this before you build your next ad set, because choosing the wrong targeting in 2027 can quietly cap your results no matter how good your ads are.",
      {
        type: "callout",
        text: "**Quick answer:** The main difference between **broad targeting** and **interest targeting** on Meta is who chooses the audience. With broad targeting, you set only the basics, like location and age, and Meta's AI finds buyers through your creative. With interest targeting, you pick interests yourself, which Meta now mostly treats as suggestions, not strict filters.",
      },
      "In this guide, you will see a side-by-side comparison of both approaches. You will also see what changed in 2025 and 2026, and what we found after testing across 20+ ad accounts at Acquirely.",
      "You will learn:",
      {
        type: "ul",
        items: [
          "What broad and interest targeting actually mean in Ads Manager today",
          "Why broad targeting usually wins after the Andromeda update",
          "The few situations where interest targeting still makes sense",
          "How to move your account from interests to broad without breaking results",
        ],
      },
      `Short on time? Jump to the [comparison table](#comparison), or read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is broad targeting on Meta?" },
      "**Broad targeting** on Meta means running ads with only basic settings, such as location, language and age, and no interests or behaviours added. Meta's AI then decides who sees each ad, using signals from your creative, your pixel data and how people respond. You give it the widest pool to search.",
      "In Ads Manager today, broad targeting usually means **Advantage+ audience** with few or no suggestions added.",

      { type: "h2", text: "What is interest targeting on Meta?" },
      '**Interest targeting** on Meta, called **detailed targeting** in Ads Manager, means choosing interests, behaviours or demographics you think your buyers have, such as "yoga" or "online shoppers". You are telling Meta who to look for, instead of letting it work that out from your ads.',
      "Before 2025, these interests worked as strict filters. That has changed.",

      { type: "h2", text: "What changed in 2025 and 2026" },
      "Meta has steadily reduced how much interest targeting controls delivery:",
      {
        type: "ul",
        items: [
          '**Interests are now "suggestions" by default.** Meta describes detailed targeting as audience suggestions: it shows ads to people matching them, and to other people when that is likely to improve performance.',
          "**Many interests were merged or removed.** Meta began consolidating narrow interests into broader categories in mid-2025, and removed more interest categories in January 2026.",
          "**Interest exclusions are gone.** You can no longer exclude people based on interests, behaviours or detailed demographics.",
          `**Andromeda changed delivery.** Meta's ad retrieval engine now reads what your creative shows and says, and matches it to people far earlier in the process. (New to it? Read the [Meta Andromeda update explained](${ANDROMEDA_POST}).)`,
        ],
      },
      "What still works as a hard control: **location, language, minimum age and Custom Audience exclusions**, such as excluding your past buyers.",
      "In short, the interest box is still there, but in most setups it is now a hint, not a rule.",

      { type: "h2", id: "comparison", text: "Broad targeting vs interest targeting: side-by-side comparison" },
      {
        type: "table",
        head: ["", "🌐 Broad targeting", "🎯 Interest targeting"],
        rows: [
          ["Who picks the audience", "Meta's AI, guided by your creative", "You, through chosen interests"],
          ["Audience size", "Very large", "Smaller, but Meta may expand it"],
          ["How Meta treats your inputs", "Basic hard controls only", "Mostly as suggestions in 2027"],
          ["Works best with", "Strong, varied creative and good conversion data", "New accounts with little data, very niche offers"],
          ["Setup effort", "Low: one broad ad set", "High: many ad sets, many interest stacks"],
          ["Risk of audience overlap", "Low", "High when ad sets share similar interests"],
          ["Main growth lever", "New creative concepts", "Finding new interests"],
          ["Fit with Andromeda", "Strong", "Weaker"],
        ],
      },

      { type: "h2", text: "Why broad targeting usually wins in 2027" },

      { type: "h3", text: "1. Your creative is now the targeting" },
      'After the Andromeda update, Meta reads what is inside your ad and works out who it suits. A video about busy mums meal-prepping already tells Meta who to show it to. Adding a "cooking" interest on top mostly narrows where it is allowed to look.',

      { type: "h3", text: "2. Interest targeting stopped delivering for us" },
      "Across the 20+ accounts we manage, interest-based campaigns that had been steady for months became significantly less effective after the update. Broad setups with strong creative testing performed better and more consistently.",

      { type: "h3", text: "3. Fewer ad sets means less internal competition" },
      "Interest targeting usually means splitting your budget across many ad sets. When those audiences overlap, your own ad sets end up bidding against each other for the same people. One broad structure removes that problem.",

      { type: "h3", text: "4. Meta is already expanding beyond your interests" },
      "Since your interests are mostly treated as suggestions, Meta will show ads outside them anyway when it predicts better results. You keep the extra work of building interest stacks, but lose most of the control.",

      { type: "h2", text: "When interest targeting still makes sense" },
      "Broad is the right default for most brands, but not every brand. Interest targeting can still help you in a few cases:",
      {
        type: "ul",
        items: [
          "**Brand-new ad accounts or pixels** with almost no conversion data. A few relevant interests can give Meta a starting point while it learns.",
          "**Very small budgets.** When you can only afford limited delivery, a hint about where to start can reduce wasted early spend.",
          "**Very niche B2B or professional offers**, where the right buyers are a tiny share of the population and your creative alone may not signal it clearly.",
          "**Controlled tests**, where you deliberately want to compare a specific audience against broad.",
        ],
      },
      "Even then, treat interests as a starting hint. Plan to test broad once you have steady conversion data.",

      { type: "h2", text: "Which one is best for you? A quick decision guide" },
      {
        type: "table",
        head: ["Your situation", "What to use"],
        rows: [
          ["Steady conversions every week, regular new creatives", "✅ Broad targeting"],
          ["D2C or e-commerce brand scaling past a plateau", "✅ Broad targeting"],
          ["Running several overlapping interest ad sets today", "✅ Move to broad, consolidate"],
          ["New pixel with very few conversions", "🟡 Start with a few interests as suggestions, then test broad"],
          ["Very niche B2B offer, small budget", "🟡 Interests as suggestions, with creative that clearly names the buyer"],
          ["Few creatives, rarely refreshed", "⚠️ Fix creative first: neither option will save weak ads"],
        ],
      },
      "The last row matters most. Broad targeting only works when you feed it strong, varied creative. If your ads are weak, Meta will simply show them to a wider, less interested audience.",

      { type: "h2", text: "How to switch from interest targeting to broad targeting in 6 steps" },
      "Don't switch everything off in one day. Follow these steps to move over without a sudden drop in results.",
      {
        type: "ol",
        items: [
          "**Audit your current ad sets.** List every interest-based ad set, its spend share and its results. Note which ones carry most of your conversions.",
          "**Build one broad Prospecting campaign.** Use a CBO campaign with location, language and age only, and Advantage+ audience with few or no suggestions.",
          "**Exclude past buyers.** Add your customer list or purchaser Custom Audience as an exclusion, so prospecting budget goes only to net-new customers.",
          "**Launch fresh, distinct creatives.** Put a new batch of genuinely different concepts into the broad ad set. Don't just move old ads across.",
          "**Give it a fair test.** Set a temporary minimum spend on the new ad set, about 1× your target Cost Per Result for 7 days, so it gets enough delivery to prove itself.",
          "**Wind down interest ad sets gradually.** As the broad campaign takes over, lower budgets on the old interest ad sets step by step instead of pausing them all at once.",
        ],
      },
      `Want the full structure, including retention and scaling? Read our guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}). New to the update itself? Start with [Meta Andromeda update explained](${ANDROMEDA_POST}).`,

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is broad targeting better than interest targeting on Meta?",
            a: "For most brands in 2027, broad targeting is better than interest targeting on Meta. Meta's AI now finds buyers mainly through your creative, and treats interests mostly as suggestions anyway. Across the 20+ accounts we manage, broad setups with strong, varied creative have outperformed interest-based ones after the Andromeda update.",
          },
          {
            q: "Does interest targeting still work on Meta in 2027?",
            a: "Interest targeting still exists on Meta in 2027, but it works far less reliably. Many interests were merged or removed, interest exclusions are gone, and Meta mostly treats your selections as suggestions. It can still help brand-new accounts or very niche offers get a starting point before switching to broad.",
          },
          {
            q: "What is Advantage+ audience?",
            a: "Advantage+ audience is Meta's AI targeting setting that finds people likely to convert, using your interests, Custom Audiences or lookalikes only as optional suggestions. Location, language, minimum age and Custom Audience exclusions stay as hard limits. In practice, Advantage+ audience with few suggestions is how most advertisers run broad targeting today.",
          },
          {
            q: "Can you still exclude audiences with broad targeting?",
            a: "Yes, you can still exclude Custom Audiences with broad targeting, such as past purchasers or existing leads. What Meta removed is the option to exclude people by interests, behaviours or detailed demographics. Excluding past buyers from prospecting is one of the most useful settings you can keep in a broad campaign.",
          },
          {
            q: "How long should you test broad targeting before deciding?",
            a: "Test broad targeting for at least 7 days with enough budget to exit early learning, and judge it on several weeks of results. Make sure it has fresh, distinct creatives and a fair share of spend. Comparing a brand-new broad ad set against a mature interest ad set after two days is not a fair test.",
          },
        ],
      },

      { type: "h2", text: "Need help moving to broad targeting?" },
      "If your interest-based campaigns have slowed down and you are not sure how to restructure, start with a review.",
      `[Book a Growth Diagnosis Call with Acquirely](${BOOKING_URL}). We will check your targeting, structure and creative pipeline against the A3 Flywheel, the system we built after the Andromeda update.`,
    ],
  },
  {
    slug: "meta-andromeda-update-explained",
    title: "Meta Andromeda Update Explained: What Changed for Advertisers",
    metaTitle: "Meta Andromeda Update Explained (2027): What Changed",
    metaDescription:
      "Meta's Andromeda update changed how Facebook and Instagram ads get delivered. Learn what it is, what changed for advertisers, and real examples.",
    excerpt:
      "What the Meta Andromeda update is, why interest targeting stopped working, and four real examples of what changed inside Meta ad accounts.",
    date: "2026-11-17",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/meta-andromeda-update-explained.webp",
    image: {
      src: "/blog/meta-andromeda-update-explained.webp",
      alt: "Meta Andromeda update explained: how ad retrieval works",
      title: "Meta Andromeda Update Explained: What Changed for Advertisers",
      description:
        "Meta Andromeda update explained: what the new ad retrieval engine changed inside Ads Manager for advertisers.",
      width: 1200,
      height: 630,
    },
    content: [
      "If your Meta Ads started behaving unpredictably in 2025, keep reading, because the cause is almost certainly Andromeda, and the fix is not what most advertisers try first.",
      {
        type: "callout",
        text: "**Quick answer:** The **Meta Andromeda update** is a new AI ad retrieval engine that decides which ads are even considered for each person before the auction starts. Meta announced it in December 2024 and rolled it out through 2025. The big change for you: creative now does the targeting, so distinct ad concepts matter more than audience settings.",
      },
      "In this guide, you will learn what Andromeda actually is, in plain language, and what it changed inside your ad account. You will also see real examples from the 20+ accounts we manage at Acquirely.",
      "By the end, you will know:",
      {
        type: "ul",
        items: [
          "What Andromeda does, and where it sits in Meta's ad system",
          "Why your old interest-based setup stopped working",
          'What Meta means by "creative diversification"',
          "The exact changes to make in your account now",
        ],
      },
      `Already know the theory? Skip to the [examples](#examples), or go straight to our guide on the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,
      { type: "toc" },

      { type: "h2", text: "What is the Meta Andromeda update?" },
      "The **Meta Andromeda update** is Meta's next-generation **ad retrieval engine**. It is the first step in ad delivery: from all the ads that could be shown to someone, it picks the small set worth sending to the auction. Meta built it to power Advantage+ automation across Facebook and Instagram.",
      "Think of it as the gatekeeper. If your ad does not get through retrieval, it never reaches the auction, whatever your bid or budget.",

      { type: "h3", text: "How Meta's ad delivery works now" },
      "Every time someone opens Facebook or Instagram, Meta runs three steps in a fraction of a second:",
      {
        type: "ol",
        items: [
          "**Retrieval (Andromeda):** narrows tens of millions of eligible ads down to a few thousand candidates for that person.",
          "**Ranking:** scores those candidates in more detail to predict which ones the person is most likely to act on.",
          "**Auction:** combines those predictions with bids to decide which ad is actually shown.",
        ],
      },
      "Before Andromeda, retrieval could only use simple models, so it relied heavily on the targeting signals you set. Andromeda uses far more complex AI models at this first step. That means it can judge what is inside your ad, and who it suits, much earlier.",

      { type: "h3", text: "What Meta has officially said" },
      {
        type: "table",
        head: ["Date", "What Meta announced", "Key numbers"],
        rows: [
          ["Dec 2024", "Andromeda introduced as the retrieval engine behind Advantage+, built on NVIDIA Grace Hopper and Meta's own MTIA chips", "+6% retrieval recall, +8% ads quality on selected segments, 10,000x more complex retrieval models"],
          ["2025", 'Gradual rollout to advertisers, plus guidance on "creative diversification"', "No single launch date for advertisers"],
          ["Oct 2026", "Next generation of Andromeda", "Over 1 billion ads scored per second, about 100x the 2024 throughput, 2.4% more conversions on Facebook since 2025"],
        ],
      },
      "Sources: [Meta Engineering, Dec 2024](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) and [Meta Engineering, Oct 2026](https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/).",
      "One important detail: there is no Andromeda switch in Ads Manager. You cannot turn it on or off. It runs underneath every campaign.",

      { type: "h2", text: "What changed for advertisers after Andromeda?" },
      "The main change after the Andromeda update is that **creative now does the targeting**. Meta reads what your ad shows and says, then finds the people it suits. Narrow interest stacks and many near-identical ad variations lost their edge, while distinct creative concepts and broad audiences gained it.",
      "Here is how the old playbook compares with what works now:",
      {
        type: "table",
        head: ["", "❌ Before Andromeda", "✅ After Andromeda"],
        rows: [
          ["Who finds the customer", "You, through interests and lookalikes", "Meta, through your creative"],
          ["Audience setup", "Narrow, stacked interest audiences", "Broad audiences with few constraints"],
          ["Creative variety", "4 to 5 ads, small tweaks (colour, headline)", "Many genuinely different concepts"],
          ["Campaign structure", "Many ad sets split by audience", "Fewer, consolidated campaigns"],
          ["Main growth lever", "Finding a new interest", "Shipping new creative concepts"],
          ["Creative refresh", "When an ad looked tired", "A weekly, structured routine"],
        ],
      },

      { type: "h3", text: "1. Interest targeting lost its edge" },
      "Across the 20+ accounts we manage, interest-based campaigns that had been steady for months became significantly less effective after the update.",
      "The reason is simple. Andromeda is better at finding buyers from your creative than you are at guessing them from interests. Tight audiences now mostly limit how far it can search.",

      { type: "h3", text: '2. "Creative diversification" became Meta\'s main advice' },
      "Meta's own guidance is clear: small tweaks like a new background colour or a changed text overlay are **not** creative diversification.",
      "Real diversification means changing the idea itself, for example:",
      {
        type: "ul",
        items: [
          "A founder story vs a product demo vs a customer testimonial",
          "A problem-led hook vs an offer-led hook",
          "Static image vs short video vs carousel",
          "Different customer types, use cases or pain points",
        ],
      },

      { type: "h3", text: "3. Similar ads now compete with each other" },
      "Many practitioners report that Andromeda treats very similar ads as one idea. So 20 versions of the same concept may get no more reach than one. Meta has not confirmed exactly how this works, but it matches what we see: distinct concepts get delivery, near-duplicates fight over it.",

      { type: "h3", text: "4. Fragmented account structures started hurting" },
      "When you split the same broad audience across several campaigns, they can end up competing for the same people. Under Andromeda, consolidated structures with more creative inside them usually perform better.",

      { type: "h2", id: "examples", text: "Andromeda examples: what it looks like in a real ad account" },
      "Theory is useful, but you probably want to know what this looks like day to day. Here are four patterns we see again and again across client accounts.",

      { type: "h3", text: "Example 1: The interest stack that stopped working" },
      "**Before:** A D2C brand runs five ad sets, each with a different interest stack, and the same three ads in every ad set. Results are steady for months.",
      "**After Andromeda:** Performance slides across all five ad sets at once. Changing or adding interests does not bring it back.",
      "**What fixed it:** Moving to one broad Prospecting campaign, excluding past buyers, and putting the effort into new creative concepts instead of new audiences.",

      { type: "h3", text: "Example 2: Ten ads that were really one ad" },
      "This one is an illustration of a common mistake.",
      "A brand launches 10 new ads. The same product photo appears on 10 different background colours with slightly different headlines.",
      "To you, that is 10 ads. To Andromeda, it is basically one idea, so most of them barely get delivery.",
      "Now compare a batch of five genuinely different ads:",
      {
        type: "table",
        head: ["Ad", "Concept", "Format"],
        rows: [
          ["1", "Founder explains why the product exists", "Video"],
          ["2", "Customer unboxing and first reaction", "UGC video"],
          ["3", "Before vs after comparison", "Static"],
          ["4", '"3 mistakes people make" problem hook', "Carousel"],
          ["5", "Limited-time offer", "Static"],
        ],
      },
      "Five distinct concepts give Meta five different ways to reach five different kinds of buyer.",

      { type: "h3", text: "Example 3: New creatives that never got spend" },
      'One of the most common post-Andromeda complaints we hear: "We launched new creatives and Meta spent nothing on them."',
      "What happens is that Meta keeps pushing budget to older ad sets with a proven history. New creatives get almost no delivery, so they never collect enough data to prove themselves.",
      `Our fix is a **Minimum Spend Rule**. Each new batch of creatives goes into its own ad set with a minimum spend of about 1× the target Cost Per Result for 7 days. After that, it has to earn its budget. (Step by step: [why your new Meta ads aren't spending](${NOT_SPENDING_POST}).)`,

      { type: "h3", text: "Example 4: The winning ad you should not pause" },
      "In many accounts, Meta puts around 70% of a campaign's budget behind just three or four creatives. After four or five months, one of them may still take the same spend while its ROAS slips from 4.5 to 3.5.",
      "Pausing it overnight feels logical. In practice, it can drop ROAS even further, to around 2, because the account suddenly loses a major source of conversions.",
      "The safer move is to cut its share of spend gradually, using spend limits, so other ad sets can take over.",

      { type: "h2", text: "How to adapt your Meta Ads to Andromeda: 6 steps" },
      "Follow these steps to bring your account in line with how Meta delivers ads now.",
      {
        type: "ol",
        items: [
          `**Go broad.** Replace stacked interest audiences with broad targeting in your prospecting campaigns. Let the creative find the buyer. (Not sure yet? Compare [broad targeting vs interest targeting](${TARGETING_POST}).)`,
          "**Exclude past buyers from prospecting.** Keep acquisition budget for net-new customers, and reach existing customers through a separate Retention campaign.",
          "**Consolidate your structure.** Fewer campaigns chasing the same audience means less internal competition. We now run just two: a Prospecting CBO and a Retention campaign.",
          "**Ship distinct concepts every week.** Treat creative like a production line. New angles, new hooks, new formats, not just new colours.",
          "**Give new creatives a fair test.** Use a temporary minimum spend so new ads get enough delivery to prove themselves, then let Meta decide.",
          `**Clean up your tracking.** Andromeda can only learn from the signals you send. Check that your Pixel and Conversions API are passing purchase or lead events correctly. Our [funnel checklist for clicks but no sales](${CLICKS_NO_SALES_POST}) covers the tracking checks.`,
        ],
      },
      `Want the full setup, with budgets and rules? Read our step-by-step guide to the [best Meta Ad structure after the Andromeda update](${STRUCTURE_POST}).`,

      { type: "h3", text: "Andromeda myths to ignore" },
      {
        type: "table",
        head: ["Myth", "Reality"],
        rows: [
          ['"Targeting doesn\'t matter at all now"', "Exclusions, location and campaign objective still matter. Narrow interest guessing is what lost value."],
          ['"More ads always means better results"', "More **different** ads helps. More copies of one idea mostly compete with each other."],
          ['"You can switch Andromeda off"', "There is no setting for it. It runs underneath every campaign."],
          ['"Andromeda ruined Meta Ads"', "It changed what works. Accounts that adapted their structure and creative system can perform better than before."],
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "When did the Meta Andromeda update roll out?",
            a: "The Meta Andromeda update was first described by Meta's engineering team in December 2024 and rolled out to advertisers gradually through 2025. Meta never gave one launch date in Ads Manager. In October 2026, Meta announced a next-generation version that scores over one billion ads per second.",
          },
          {
            q: "Is interest targeting dead after Andromeda?",
            a: "Interest targeting is not gone, but it has lost most of its edge after Andromeda. Meta now finds buyers mainly through your creative, so narrow interest stacks tend to limit delivery. Across the 20+ accounts we manage, broad audiences with strong creative testing have outperformed interest-based setups.",
          },
          {
            q: "How many creatives do you need for Andromeda?",
            a: "There is no fixed number of creatives you need for Andromeda. What matters is how different they are. A handful of genuinely distinct concepts, such as a demo, a testimonial and an offer, usually beats dozens of near-identical variations. Add new concepts every week to keep learning going.",
          },
          {
            q: "Does Andromeda affect lead generation campaigns?",
            a: "Yes, Andromeda affects lead generation campaigns as well as e-commerce. It works at the retrieval step for all ads on Facebook and Instagram. The same rules apply: broad audiences, distinct creative concepts and clean conversion signals, ideally optimising for qualified leads rather than raw form fills.",
          },
          {
            q: "Can you turn off Meta Andromeda?",
            a: "No, you cannot turn off Meta Andromeda. It is part of Meta's core ad delivery system, not a campaign setting, so it runs underneath every campaign in every account. The only thing you control is how well your structure, creative and tracking work with it.",
          },
        ],
      },

      { type: "h2", text: "Need help adapting to Andromeda?" },
      "If your results dropped after the update and nothing you tried brought them back, the problem is usually structure and creative, not budget.",
      `[Book a Growth Diagnosis Call with Acquirely](https://booknow.acquirely.in/D2CFRC). We will review your account against the A3 Flywheel, the system we built after Andromeda changed the rules.`,
    ],
  },
  {
    slug: "best-meta-ad-structure-after-andromeda-update",
    title: "Best Meta Ad Structure After Andromeda: The A3 Flywheel (2027)",
    metaTitle: "Best Meta Ad Structure After Andromeda Update",
    metaDescription:
      "Interest targeting stopped working after Andromeda. See the Meta Ads structure we now run across 20+ accounts, from creative Packs to day-of-week budgets.",
    excerpt:
      "The two-campaign Meta Ads structure we run across 20+ accounts after Andromeda: weekly creative Packs, a minimum spend rule and day-of-week budgets.",
    date: "2026-11-14",
    author: "Kunal Mandal",
    authorRole: "Co-founder, Acquirely",
    authorBio: KUNAL_BIO,
    authorUrl: "https://www.linkedin.com/in/kunal-meta-ads",
    authorImage: "/ecommerce/img/kunal-mandal.jpg",
    coverImage: "/blog/best-meta-ad-structure-after-andromeda-update.webp",
    image: {
      src: "/blog/best-meta-ad-structure-after-andromeda-update.webp",
      alt: "Best Meta Ad structure after the Andromeda update: A3 Flywheel diagram",
      title: "Best Meta Ad Structure After the Andromeda Update",
      description:
        "A post-Andromeda playbook to test, scale and retarget smarter with the A3 Flywheel.",
      width: 1200,
      height: 630,
    },
    content: [
      "Read this before you restructure another Meta Ads account, because the interest-based setup that worked before Andromeda is now underperforming in most of the accounts we manage.",
      {
        type: "callout",
        text: "**Quick answer:** The **best Meta Ad structure after the Andromeda update** is a simple two-campaign setup. You run one **Prospecting CBO campaign** with broad targeting that tests new creatives every week and scales the winners, plus one **Retention campaign** for past buyers. Creative testing, not interest targeting, now drives results.",
      },
      "In this guide, you will see the exact framework we built after testing and analysing more than 20 Meta ad accounts. We call it the A3 Flywheel.",
      "Here is what you will get from it:",
      {
        type: "ul",
        items: [
          "A campaign structure that works with Meta's current algorithm instead of fighting it",
          "A simple rule that makes sure every new creative actually gets spend",
          "A weekly creative system that keeps fatigue away",
          "A day-of-week budget method that moves money to your strongest days",
          "A safe way to handle a winning ad when its ROAS starts to slide",
        ],
      },
      "Want the structure first? Jump straight to the [A1 section](#a1) below, or see how Acquirely can [set this up in your ad account](/ecommerce).",
      { type: "toc" },

      { type: "h2", text: "What changed after Meta's Andromeda update?" },
      `After Meta's Andromeda update, **interest-based targeting lost most of its edge**. Audience structures that delivered steady results before the update became much less effective across the majority of accounts we managed. Broad targeting paired with strong creative testing now performs better. (See the full [broad targeting vs interest targeting](${TARGETING_POST}) comparison.)`,
      "Before the update, interest stacks gave you consistent, predictable results. After it, the same setups started slipping, account after account. (New to Andromeda? Start with the [Meta Andromeda update explained](/blog/meta-andromeda-update-explained), with real account examples.)",
      'So we stopped asking "which interests should we target?" and started asking a better question. How do you build a structure that lets Meta\'s algorithm find buyers, while you control the creative and the budget?',

      { type: "h2", text: "What is the A3 Flywheel?" },
      "The **A3 Flywheel** is a Meta Ads campaign framework built from patterns we saw across 20+ ad accounts after the Andromeda update. It replaces heavy interest targeting with three things: a clean campaign structure, a steady creative pipeline, and data-driven budget decisions.",
      "It has three parts:",
      {
        type: "table",
        head: ["Part", "What it covers", "What it solves"],
        rows: [
          ["A1: Foundation structure", "Prospecting CBO + Retention campaigns", "Wasted spend, audience overlap, unclear acquisition cost"],
          ["A2: Creative framework", "Three creative production systems", "Creative fatigue and guesswork"],
          ["A3: Micro analysis", "Day-of-week budget reallocation", "Spending the same on strong and weak days"],
        ],
      },
      "Let's go through each part one by one.",

      { type: "h2", id: "a1", text: "A1: The best Meta Ad structure for your campaigns" },
      "Your account needs only two foundation campaigns:",
      {
        type: "ol",
        items: [
          "**Prospecting CBO campaign** for testing new creatives and scaling winners",
          "**Retention campaign** for customers who have already bought from you",
        ],
      },
      "We used to run a third, separate Scale campaign. We removed it, and you will see exactly why further down.",

      { type: "h3", text: "Campaign 1: The Prospecting CBO campaign" },
      `The Prospecting campaign is where you test and discover new winning creatives. It is also where those winners scale. (Why a campaign budget and not ad set budgets? See [ABO vs CBO on Meta Ads](${ABO_CBO_POST}).)`,
      "Every week, you launch a new batch of creatives. We call each weekly batch a **Pack**.",
      "Each new Pack goes into a brand-new ad set with a broad audience.",
      `For the full weekly process, from idea sources to judging winners, read [how to test Meta ad creatives in 7 easy steps](${CREATIVE_TEST_POST}).`,

      { type: "h3", text: "Why launch a new ad set every week if the audience is the same?" },
      "You launch a new ad set for every Pack **to protect the learning of your existing winners**. Adding new creatives to an ad set that already has strong performers can change how Meta distributes budget and cut spend on ads that are already working.",
      "A separate ad set lets you test fresh creatives on their own. Your current winners keep performing without disruption.",

      { type: "h3", text: "Exclude your existing customers" },
      "Exclude everyone who has ever bought from the brand. The Prospecting campaign has one job: **acquire net-new customers**.",
      "You do not want Meta spending your prospecting budget on people who already bought. The Retention campaign handles them.",
      "This split keeps Prospecting focused purely on acquisition. It also shows you the true cost of getting a new customer.",

      { type: "h3", text: "The problem: new Packs don't get enough spend" },
      "Here is the biggest challenge with this structure. When you launch a new Pack, Meta often keeps pushing most of the budget to older ad sets that already have a performance history.",
      "Your new Pack may get very little spend. Sometimes it gets almost none.",
      "That hurts the brand too. You invested time and money into those creatives. If they never get enough spend to produce real data, that investment is wasted.",

      { type: "h3", text: "The fix: the Minimum Spend Rule" },
      "The **Minimum Spend Rule** means you set an ad set-level minimum spend of roughly **1× your target Cost Per Result** on every new Pack, for **7 days**. For example, with a ₹1,000 target Cost Per Purchase, set about ₹1,000 per day of minimum spend for that new ad set.",
      "Follow these steps:",
      {
        type: "ol",
        items: [
          "Launch the new Pack in a new ad set.",
          "Set the minimum spend to about 1× your target Cost Per Result.",
          "Keep it in place for 7 days.",
          "Remove the minimum spend after day 7.",
          "Let Meta decide the allocation from there.",
        ],
      },

      { type: "h3", text: "Why 7 days?" },
      "Seven days gives every new Pack a fair chance to get delivery, collect data and build early engagement. During this window, Meta gets enough signals to judge how the new creatives perform.",
      `For the full walkthrough, including a diagnostic checklist and a worked example, read [why your new Meta ads aren't spending (and how to fix it)](${NOT_SPENDING_POST}).`,
      "If the Pack performs well, Meta will often start spending more than the minimum on it.",
      "Once you remove the minimum, the outcome is simple:",
      {
        type: "ul",
        items: [
          "**Strong creatives** keep getting spend without any help.",
          "**Weak creatives** lose spend naturally as Meta stops favouring them.",
        ],
      },
      "So every Pack gets a fair test, and you never force budget into creatives Meta does not find competitive.",

      { type: "h3", text: "One important rule: apply minimum spend only once" },
      "You apply the minimum spend to an ad set **only once**. After its 7-day test window ends, never apply it to that same ad set again.",
      "From then on, the ad set has to earn its spend through performance.",

      { type: "h3", text: "Campaign 2: The Retention campaign" },
      "The Retention campaign targets only people who have already bought from the brand. Prospecting brings in new customers. Retention earns more revenue from the customers you already have.",
      "In this campaign, you typically run:",
      {
        type: "ul",
        items: [
          "Exclusive or custom offers for existing customers",
          "New arrival creatives",
          "Bundle offers",
          "Cross-sell and upsell offers",
          "Repeat purchase messaging",
        ],
      },
      `The goal is to bring past customers back and increase their lifetime value. For the full setup, see our guide to [Meta Ads retention campaigns](${RETENTION_POST}).`,

      { type: "h3", text: "Why we removed the separate Scale campaign" },
      "The original A3 Flywheel had a third campaign. Winning creatives from Prospecting were moved into a dedicated **Scale campaign** to get more budget.",
      "In update 1.1, we merged testing and scaling into one Prospecting CBO campaign. Here is how the two setups compare:",
      {
        type: "table",
        head: ["", "❌ Old structure (3 campaigns)", "✅ New structure (2 campaigns)"],
        rows: [
          ["Campaigns", "Prospecting, Scale, Retention", "Prospecting CBO, Retention"],
          ["Where winners scale", "Duplicated into the Scale campaign", "Inside Prospecting, by Meta's CBO"],
          ["Audience overlap", "High: Prospecting and Scale chase the same broad users", "Low: one campaign for all new-customer spend"],
          ["Internal auction competition", "Yes", "No"],
          ["Account complexity", "Higher", "Lower"],
        ],
      },
      "We made the change for two reasons.",
      `**1. It reduces audience overlap.** Both campaigns were targeting largely the same broad audience, often with the same winning creatives. That makes them compete against each other for the same users in the auction. Here is [how to find and fix audience overlap](${OVERLAP_POST}) in your own account.`,
      "**2. Prospecting was already scaling the winners.** When we checked our accounts, about **90% of the Prospecting budget** was already going to the strongest creatives. Meta was finding the winners on its own. Duplicating them into a Scale campaign was usually unnecessary.",
      "The new flow is much simpler:",
      { type: "callout", text: "**Test new creatives → Identify winners → Let Meta scale them inside the same Prospecting CBO.**" },

      { type: "h2", text: "A2: The creative framework that prevents fatigue" },
      "Your structure only works if you keep feeding it fresh creatives. The A3 Flywheel uses three creative production systems to keep new opportunities coming.",

      { type: "h3", text: "1. Competitor-inspired creative research" },
      "Every week, review the ad libraries of at least five key competitors. Look at what they are actively running.",
      "Analyse their:",
      { type: "ul", items: ["Creative angles", "Offers", "Concepts", "Hooks", "Formats", "Messaging patterns"] },
      "Don't copy their ads. Spot the patterns that seem to be working in the market, then adapt them into creatives that fit your brand.",
      "This cuts guesswork, because you build from proven market signals.",

      { type: "h3", text: "2. Net-new creative concepts" },
      "The second system creates completely original concepts. These are not based on your winners or on competitor ads.",
      "You keep bringing in fresh ideas, new messaging, new visual directions and new customer angles.",
      "This matters because existing concepts eventually cap your growth. Net-new creatives are how you discover entirely new winning directions.",

      { type: "h3", text: "3. Winning creative iteration" },
      "The third system builds on creatives that are already performing well.",
      "Don't rush to replace a winner. First, work out why it works. Then make several variations around that same winning idea.",
      "You can iterate on:",
      { type: "ul", items: ["Hooks", "Opening scenes", "Headlines", "Offers", "Visuals", "Copy", "CTA", "Creative format"] },
      "This extends the life of winning concepts and helps you find even stronger versions of them.",
      "Together, the three systems create a continuous pipeline:",
      { type: "callout", text: "**Learn from the market → Create new concepts → Iterate on proven winners.**" },

      { type: "h2", text: "A3: Micro analysis and day-of-week budgeting" },
      "Meta does not perform the same way every day of the week. So why spend the same amount every day?",
      "When you look at a longer period of account data, clear day-of-week patterns often show up. For example:",
      {
        type: "table",
        head: ["Day type", "Example ROAS", "What to do"],
        rows: [
          ["🟢 Best performing days", "5+", "Receive the budget moved from weak days"],
          ["🟡 Neutral days", "Around 4", "Keep budget as is"],
          ["🔴 Weak performing days", "Around 2.5", "Cut budget by about 50%"],
        ],
      },
      "If some days consistently deliver better returns and others consistently lag, an equal daily budget is not the most efficient use of your spend.",

      { type: "h3", text: "How to reallocate your budget by day" },
      "Once you find statistically meaningful patterns, sort every day into one of three groups:",
      {
        type: "ul",
        items: [
          "**Best performing days:** consistently stronger ROAS and efficiency",
          "**Neutral days:** close to the account average",
          "**Weak performing days:** consistently lower ROAS than the rest of the week",
        ],
      },
      "Then reduce budget on weak days by roughly 50% and move it to your historically strongest days.",
      "The goal is not to cut your weekly budget. It is to spread the same budget more intelligently across the week.",

      { type: "h3", text: "Why do you need 90 days of data?" },
      "You need **at least 90 days of historical data** before calling any day consistently strong or weak. Daily Meta performance swings with competition, demand, seasonality, auction conditions and customer behaviour. Ninety days covers enough Mondays, Tuesdays and every other weekday to separate a real pattern from noise.",
      "The principle is simple. Spend less when efficiency is consistently weak, and spend more when the odds of strong returns are historically higher.",
      `For the full method, with a worked example and Ads Manager setup, read [day-of-week budgeting on Meta Ads](${DAY_BUDGET_POST}).`,

      { type: "h2", text: "What to do when a winning creative's ROAS starts dropping" },
      "This is update 1.2 to the A3 Flywheel, and it protects you from a common mistake.",
      "Meta may give around 70% of a campaign's budget to just three or four creatives. Those creatives can perform for months. But after four or five months, one of them may keep getting the same spend, or more, while its ROAS slides from 4.5 to 3.5.",
      "Your instinct says pause it. Don't.",
      "Pausing it suddenly can make things worse. ROAS can drop from 3.5 to 2, because the account just lost a major source of conversions overnight.",

      { type: "h3", text: "Should you pause a winning creative when its ROAS declines?" },
      "No, you should not pause a major winning creative the moment its ROAS declines. **Reduce its share of spend gradually** instead, so other ad sets can absorb the budget. Switching it off abruptly removes a big source of conversions and can trigger a much sharper ROAS drop.",

      { type: "h3", text: "Scenario 1: The ad set has one creative" },
      {
        type: "ol",
        items: [
          "Check what share of the campaign budget the creative is using.",
          "If it uses 60%, set a maximum spend limit of about 50% on that ad set.",
          "Lower the limit step by step over time.",
          "Watch performance as budget moves to other ad sets.",
        ],
      },
      "You reduce your reliance on one creative without suddenly losing its conversions.",

      { type: "h3", text: "Scenario 2: The ad set has multiple creatives" },
      {
        type: "ol",
        items: [
          "Duplicate the individual creatives into a new ad set.",
          "Pause the original ad set.",
          "Apply the same gradual spend reduction to the new structure.",
          "Monitor delivery and performance closely as spend shifts.",
        ],
      },
      "Avoid abrupt changes that could disrupt results.",
      "**Core principle:** never switch off a major winner abruptly. Reduce dependence on it gradually and let other ad sets take on more spend.",
      `For the full method, with a worked example and the warning signs to watch, read [how to stop a ROAS drop when your winning ad starts fatiguing](${ROAS_DROP_POST}).`,

      { type: "h2", text: "The A3 Flywheel checklist" },
      "Use this as your quick reference:",
      {
        type: "ul",
        items: [
          "Two campaigns only: Prospecting CBO and Retention",
          "Broad audience in Prospecting, with all past buyers excluded",
          "One new ad set for every weekly creative Pack",
          "Minimum spend of about 1× target Cost Per Result for 7 days, applied once per ad set",
          "Weekly creative mix: competitor research, net-new concepts, winner iterations",
          "Day-of-week budget shifts only after 90+ days of data",
          "Declining winners scaled down gradually, never paused abruptly",
        ],
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Does interest targeting still work after the Andromeda update?",
            a: "Interest targeting works far less reliably after the Andromeda update. Across the 20+ accounts we analysed, interest-based campaigns became significantly less effective in the majority of them. Broad targeting combined with strong, frequent creative testing now delivers better and more consistent results for most brands.",
          },
          {
            q: "How much minimum spend should you set for a new creative Pack?",
            a: "Set the minimum spend for a new creative Pack at roughly 1× your target Cost Per Result, at the ad set level. If your target Cost Per Purchase is ₹1,000, set about ₹1,000 per day. Keep it for 7 days, then remove it and let Meta allocate budget naturally.",
          },
          {
            q: "Should you run a separate scaling campaign on Meta Ads?",
            a: "In most cases, you don't need a separate scaling campaign on Meta Ads. In our accounts, about 90% of the Prospecting budget already went to the top creatives. A separate Scale campaign mainly added audience overlap and internal auction competition, so we now scale winners inside one Prospecting CBO.",
          },
          {
            q: "How much data do you need before changing budgets by day of week?",
            a: "You need at least 90 days of historical data before changing budgets by day of week. Daily performance swings with competition, seasonality and auction conditions. Ninety days gives you enough of each weekday to confirm a recurring pattern instead of reacting to a temporary dip or spike.",
          },
          {
            q: "Why should you exclude existing customers from prospecting?",
            a: "You should exclude existing customers from prospecting so your budget goes only to net-new buyers. It stops Meta from spending acquisition money on people who already purchased, and it shows you your true customer acquisition cost. Past buyers are then reached through a dedicated Retention campaign instead.",
          },
        ],
      },

      { type: "h2", text: "Who this framework is for" },
      "The A3 Flywheel fits you if you run Meta Ads for an e-commerce or D2C brand and:",
      {
        type: "ul",
        items: [
          "Your interest-based campaigns have declined since the Andromeda update",
          "New creatives keep getting stuck with little or no spend",
          "You run several campaigns that seem to compete with each other",
          "You want predictable, repeatable acquisition instead of lucky months",
        ],
      },
      `**Want this structure built into your account?** [Talk to the Acquirely team](https://booknow.acquirely.in/D2CFRC) and we'll review your current setup against the A3 Flywheel.`,
    ],
  },
  {
    slug: "meta-ai-ad-tools-conversational-ads",
    title: "How Meta's New AI Ad Tools Are Rewriting the Playbook",
    metaTitle: "Meta AI Ad Tools 2027: From Static to Conversational Ads",
    metaDescription:
      "Meta's new AI tools turn static ads into conversations. See what's live, what's still testing, and how D2C brands should adapt their Meta Ads playbook.",
    excerpt:
      "Meta's AI ad tools now write, target and sell inside a conversation. Here's what's live, what's still testing, and a 5-step plan for D2C brands.",
    date: "2026-10-27",
    author: "Mausam Arora",
    authorRole: "Co-founder, Acquirely",
    authorBio: MAUSAM_BIO,
    authorUrl: "https://www.linkedin.com/in/mausamarora",
    authorImage: "/ecommerce/img/mausam-arora-portrait.jpg",
    coverImage: "/blog/meta-ai-ad-tools-conversational-ads.webp",
    image: {
      src: "/blog/meta-ai-ad-tools-conversational-ads.webp",
      alt: "Meta AI ad tools turning a static ad into a WhatsApp conversation",
      title: "Meta AI Ad Tools 2027: From Static to Conversational Ads",
      description:
        "A static shoe ad on Facebook becomes a chat where Meta's AI answers colour, size and price questions and recommends products.",
      width: 1200,
      height: 630,
    },
    content: [
      "You should read this because the Meta Ads playbook most brands still run (upload a static creative, pick interests, send traffic to a product page) is being replaced by AI that writes, targets and sells inside a conversation.",
      {
        type: "callout",
        text: "**Quick answer:** **Meta AI ad tools** are shifting advertising from static ads to conversations. You can now brief an AI business assistant inside Ads Manager, Advantage+ creative turns product images into video, and Meta Business Agent answers questions and closes sales in WhatsApp, Messenger and Instagram DMs. Your edge now comes from inputs: offers, creative concepts, catalog quality and first-party data.",
      },
      "Short on time? Scan the [status table](#status-table) below, then jump to the [5-step action plan](#action-plan).",
      { type: "toc" },

      { type: "h2", text: 'What are conversational ads, and what does "static to conversational" mean?' },
      "For a decade, a Meta ad was a one-way broadcast: a fixed image or video, a headline and a button. The conversation, if it happened at all, started later on your website or with a sales rep.",
      "Conversational advertising flips that. The ad becomes the opening line of a dialogue. A shopper taps, asks a question, gets a product recommendation and, increasingly, checks out without leaving the chat.",
      "The same shift is happening on your side of the screen. Instead of clicking through dozens of Ads Manager settings, you describe what you want in plain language and an AI assistant builds or adjusts the campaign.",
      "Meta is betting heavily on this. In its latest investor filing, Meta says more than 2 million businesses use its Business Agent every week, with over 30 million conversations a week.",

      { type: "h2", id: "status-table", text: "Meta AI ad tools at a glance: Meta Ads updates 2026" },
      "Not everything Meta announced is in your account yet. Here is what each tool does and where it stands, based on Meta's own status wording.",
      {
        type: "table",
        head: ["Tool", "What it does for you", "Status"],
        rows: [
          ["Meta AI business assistant", "Plans, diagnoses and optimises campaigns in Ads Manager; now remembers your goals, seasonality and past tests", "Live for all advertisers; memory upgrade rolling out"],
          ["Agentic actions and scheduled tasks", "Creates campaigns, edits targeting, changes budgets and sends recurring reports from chat prompts", "Testing"],
          ["Advantage+ creative video", "Turns your static images into video ads", "Generally available"],
          ["Ads Creative Studio", "Shows which creative works and why; generates and edits video concepts", "Rolling out"],
          ["Catalog product video", "Converts catalog product images into product videos at scale", "Beta, eligible advertisers"],
          ["Meta Business Agent", "AI sales and support agent in WhatsApp, Messenger and Instagram DMs", "Available globally"],
          ["Customer Lifecycle Strategy", "Recommends excluding existing customers from acquisition campaigns", "Available to all advertisers"],
          ["AI audience discovery", "Lets you describe your ideal customer in plain language", "Announced for end of 2026; check Detailed Targeting in your Ads Manager"],
          ["In-chat checkout", "Purchase inside Business Agent and Meta AI (Shopify, PayPal, Stripe, Adyen)", "Testing"],
        ],
      },
      "Meta has not published a country-by-country rollout, so check your own Ads Manager before planning around any feature.",

      { type: "h2", text: "1. The Meta AI business assistant moves from advisor to operator" },
      "Meta rolled out its AI business assistant to all advertisers in April 2026. In October, it got three upgrades that change how you will work in Ads Manager.",
      {
        type: "ul",
        items: [
          "**Memory:** it picks up where your last conversation ended, including last quarter's tests, your seasonality and your stated goals.",
          "**Creative insights:** learnings from Ads Creative Studio now feed straight into campaign recommendations.",
          "**Agentic actions (testing):** you will be able to plan a campaign, generate images and copy, update targeting or change a budget by typing a prompt, with previews and approvals before anything goes live.",
        ],
      },
      "Meta claims advertisers who adopt the assistant's recommendations see 5% more conversions at the same cost per conversion. Treat that as a platform claim, not a forecast. Meta published no methodology, so run a holdout test in your own account first.",

      { type: "h2", text: "2. Advantage+ creative video: your static images become video" },
      "Meta says more than 60% of the time people spend on Facebook and Instagram is spent watching video. That explains why generating video from static images in Advantage+ creative is now generally available.",
      "Ads Creative Studio goes further. You can generate new video concepts and edit hooks, audio, clip length, captions and end scenes. Catalog advertisers in the beta can turn product photos into product videos at scale.",
      "Our take: this cuts the cost of creative testing sharply, but it creates a sameness problem. If every brand uses the same generator, differentiation has to come from the brief, the offer and the raw assets you feed in. Real UGC, founder clips and customer proof still win.",

      { type: "h2", text: "3. Meta Business Agent: the ad no longer ends at the click" },
      "Meta Business Agent went global in June 2026 inside WhatsApp Business, and it is expanding to Instagram DMs. It learns from your catalog, website, FAQs and past chats, then replies in the customer's own language.",
      "What it can handle for you:",
      {
        type: "ul",
        items: [
          "Answer questions on price, shipping, sizes and returns",
          "Recommend products from your catalog",
          "Book appointments and qualify leads",
          "Hand the chat to a human when needed",
        ],
      },
      "Click-to-message ads send shoppers straight into this agent. Meta is also testing direct checkout inside Business Agent on Messenger with Shopify, so discovery, consultation and purchase can happen in one thread. Larger businesses will pay based on usage, through WhatsApp Business Premium tiers and token-based pricing.",

      { type: "h2", text: "4. Targeting becomes a conversation too" },
      "AI audience discovery is built to let you describe your ideal customer in plain language and get matching audiences in seconds. Meta said it would reach Detailed Targeting by the end of 2026, so check your Ads Manager to see if you have it. Customer Lifecycle Strategy, already live, recommends keeping existing buyers out of your acquisition budget.",
      "Two quieter changes matter more. Since December 16, 2025, Meta has used people's conversations with Meta AI to personalise the ads they see. And from October 28, 2026, Meta turns product browsing on by default for existing ads unless you opt out.",
      "The takeaway: interest targeting matters less every quarter. Your creative is now your targeting.",

      { type: "h2", text: "5. The engine underneath: Andromeda and GEM" },
      "Two systems power all of this. **Andromeda** is Meta's ad retrieval engine, which picks a shortlist of relevant ads from millions of candidates in milliseconds. **GEM** (Generative Ads Recommendation Model), announced in November 2025, is Meta's foundation model for ad ranking.",
      "Meta reported GEM lifted conversions by 5% on Instagram and 3% on Facebook Feed. The direction is clear: Meta's stated goal is ads generated end-to-end from a product image or URL plus a budget.",

      { type: "h2", text: "Old Meta Ads playbook vs the new conversational playbook" },
      "The main difference between the old Meta Ads playbook and the new one is where your effort goes. The old playbook rewarded manual control over targeting and bids. The new one rewards better inputs: more creative concepts, cleaner data and a sales conversation that starts the moment someone taps.",
      {
        type: "table",
        head: ["Area", "Old playbook (static)", "New playbook (conversational)"],
        rows: [
          ["Targeting", "Stacked interests and lookalikes", "Broad audiences; creative and AI signals do the targeting"],
          ["Creative", "A few polished static ads", "Many distinct concepts, auto-adapted into video and formats"],
          ["After the click", "Landing page, then hope", "AI agent answers, recommends and closes in chat"],
          ["Campaign setup", "Dozens of manual settings", "Plain-language prompts with approvals"],
          ["Reporting", "Manual dashboards", "Scheduled AI summaries and alerts"],
          ["Your advantage", "Media buying skill", "Offer, creative strategy, data quality and judgement"],
        ],
      },

      { type: "h2", text: "What this means for D2C and ecommerce brands in India" },
      "India is where conversational commerce, and click-to-WhatsApp ads in particular, makes the most sense. Your buyers already ask questions on WhatsApp before they pay, especially for cash on delivery, sizing and returns. Meta even tested its AI customer support with merchants in India early on.",
      "For Indian D2C brands, the practical opportunities are clear:",
      {
        type: "ul",
        items: [
          "**Click-to-WhatsApp ads with an AI agent** can answer pre-purchase questions at 2 AM, when your team is offline.",
          "**Static-to-video** lets lean teams test Reels-style creative without a production budget.",
          "**Customer Lifecycle Strategy** stops you paying acquisition prices to reach existing customers.",
        ],
      },
      "The risk is handing everything to automation. Meta's AI optimises for what it can measure inside Meta, which is not always your contribution margin.",

      { type: "h2", id: "action-plan", text: "Your 5-step action plan for the conversational era" },
      {
        type: "ol",
        items: [
          "**Fix your inputs first.** Clean your product catalog, check your Conversions API setup and improve event match quality. AI amplifies whatever data you give it, good or bad.",
          "**Switch on the live features and test them properly.** Try Advantage+ creative video and Customer Lifecycle Strategy, but measure each against a control or holdout.",
          "**Build a creative system, not single ads.** Andromeda rewards variety, so test distinct concepts (problem, proof, offer, founder story), not five versions of one image.",
          "**Launch an AI agent with guardrails.** Train Meta Business Agent on your FAQs, return policy and COD rules. Set clear human handoff triggers for complaints and high-value orders.",
          "**Decide what AI cannot touch.** Keep budget approvals, brand claims and pricing decisions with a human, and set tight permissions for any third-party AI tool connected through Meta's ads MCP server.",
        ],
      },

      { type: "h2", text: "Where AI still needs a human" },
      "Meta's AI can execute faster than any media buyer. It cannot decide your positioning, invent a better offer or tell you the truth about incrementality, because Meta still grades its own homework.",
      "The winning setup for 2027 is AI for execution and humans for strategy, creative direction and independent measurement. Channel choice still depends on your order value and catalog, not on which platform has the shinier AI.",

      { type: "h2", text: "Frequently asked questions" },
      {
        type: "faq",
        items: [
          {
            q: "What are Meta's new AI ad tools?",
            a: "Meta's new AI ad tools are features that automate ad creation, targeting and selling. They include the Meta AI business assistant in Ads Manager, Advantage+ creative video generation, Ads Creative Studio, AI audience discovery and Meta Business Agent for WhatsApp, Messenger and Instagram conversations.",
          },
          {
            q: "What is Meta Business Agent?",
            a: "Meta Business Agent is an AI agent that chats with your customers on WhatsApp, Messenger and Instagram DMs. It learns from your catalog, website and FAQs to answer questions, recommend products, qualify leads and book appointments, and it hands complex chats to a human.",
          },
          {
            q: "Can Meta's AI business assistant change my ad budget on its own?",
            a: "Not yet. Budget and targeting changes through conversational prompts are still in testing. Meta says previews, approvals and controls will let you decide what the assistant can change, so nothing goes live without your sign-off.",
          },
          {
            q: "Is Advantage+ creative video generation available in India?",
            a: "Meta lists static-to-video in Advantage+ creative as generally available but has not published a country rollout. Open Ads Manager, create an Advantage+ creative ad and check the video generation option in your account.",
          },
          {
            q: "Are click-to-WhatsApp ads worth it for D2C brands?",
            a: "Yes, for most Indian D2C brands with considered purchases, COD orders or frequent pre-sale questions. Pair them with Meta Business Agent or a trained team so replies are instant, and track orders, not just conversations started.",
          },
          {
            q: "Will AI replace performance marketing agencies?",
            a: "AI will replace manual campaign setup and routine optimisation. It will not replace offer strategy, creative direction, funnel fixes or independent measurement. Agencies that only push buttons in Ads Manager will struggle; those that drive strategy will matter more.",
          },
          {
            q: "Does Meta use AI chat conversations for ad targeting?",
            a: "Yes. Since December 16, 2025, Meta uses people's conversations with Meta AI to personalise the ads and content they see across Facebook, Instagram, Messenger and WhatsApp.",
          },
          {
            q: "What is Meta Andromeda?",
            a: "Meta Andromeda is the ad retrieval engine that selects a shortlist of relevant ads for each person from millions of candidates. It rewards advertisers who run many genuinely different creatives, because more variety gives the system more ways to match the right person.",
          },
        ],
      },

      { type: "h2", text: "Conclusion: start with inputs, not settings" },
      "Meta's AI ad tools are moving the work from the buttons to the brief. Static ads and manual targeting are giving way to AI-built campaigns, auto-generated video and agents that sell inside the chat.",
      "Brands that win this shift will feed the machine better: sharper offers, more creative concepts, cleaner data and a conversation strategy that converts. See how we [run Meta Ads for D2C and ecommerce brands](/ecommerce).",
      `Want to know which of these tools your account should switch on first? [Book a free growth call with Acquirely](${BOOKING_URL}) and we will audit your Meta funnel.`,
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
