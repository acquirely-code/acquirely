import { withImgDims } from "@/lib/img-dims";
import { EXPORTER_AD_SPEND_OPTIONS, EXPORTER_BUDGET_OPTIONS, EXPORTER_BUDGET_QUESTION, EXPORTER_TRAP, EXPORTING_OPTIONS } from "@/lib/exporter-form/rules";
import { THEME_TOGGLE } from "../ecommerce/theme";
// Page markup for /exporters, rendered by ExportersLanding. Shares ecommerce.css and the plan/guarantee styles in
// publishers.css; exporter-only styles live in exporters.css. The calculator and the two-step form are wired up in
// ExportersLanding.tsx.
// FORM: posts to app/api/lead/exporters, which saves to the Exporter Leads sheet (EXPORTERS_SHEET_WEBHOOK_URL).
const ARROW = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const TICK = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const LINKEDIN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 11.02 5 2.5 2.5 0 01-.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2S12.8 13.5 12.8 15.1V21H9z"/></svg>`;

// A required single-choice question in the audit form.
const radios = (name: string, question: string, options: readonly string[]) =>
  `<div class="exp-radios" role="radiogroup" aria-labelledby="exp-q-${name}"><p id="exp-q-${name}">${question}</p>${options.map((o) => `<label><input type="radio" name="${name}" value="${o}" required><span>${o}</span></label>`).join("")}</div>`;

const markup = `
<!-- ============ NAV ============ -->
<div class="nav">
  <div class="nav-in">
    <a class="logo" href="/" aria-label="Acquirely home"><img src="/ecommerce/img/01-acquirely-the-science-behind-scale.png" alt="Acquirely — The Science Behind Scale"></a>
    <nav class="nav-links" aria-label="Page sections">
      <a href="#engine">The Engine</a>
      <a href="#how">How It Works</a>
      <a href="#pricing">Packages</a>
      <a href="#faq">FAQ</a>
    </nav>
    <div class="nav-act">${THEME_TOGGLE}<a class="btn blue" href="#book">Get My Growth Plan</a></div>
  </div>
</div>

<!-- ============ HERO ============ -->
<section class="hero" id="top">
  <div class="wrap hero-grid">
    <div>
      <span class="audience"><b>For exporters</b><span>Established Indian manufacturers selling to <strong>international buyers</strong></span></span>
      <h1><span class="ln">Grow your export revenue.</span> <span class="ln"><span class="grad">Reach new markets.</span></span></h1>
      <p class="lede">Reach <b>importers, distributors and bulk buyers</b> in your target countries with a digital buyer acquisition system built for your business.</p>
      <div class="hero-cta">
        <a class="btn" href="#book" id="exp-hero-cta" aria-haspopup="dialog">Get My Export Growth Plan ${ARROW}</a>
      </div>
      <div class="trust-row">
        <span>${TICK}Google, Meta &amp; LinkedIn campaigns</span>
        <span>${TICK}You own the ad accounts and buyer data</span>
        <span>${TICK}Enquiries go straight to your sales team</span>
        <span>${TICK}Never resold</span>
      </div>
    </div>

    <figure class="exp-visual">
      <img src="/exporters/img/container-ship-port-terminal.webp" width="1400" height="933" alt="Container ship stacked with cargo containers at a port terminal at sunset" fetchpriority="high">
      <figcaption class="exp-pledge">
        <b class="grad">50</b>
        <span><strong>Qualified international buyer enquiries in 90 days</strong>For eligible Growth Engine and Done-For-You campaigns. If we fall short, management fees are waived after day 90 until we reach the target. <a href="#commitment">View terms</a></span>
      </figcaption>
    </figure>
  </div>
</section>

<!-- ============ GROWTH GOALS ============ -->
<section class="band white">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">Your next stage of growth</span>
      <h2>Where do you want your export business to be <span class="grad">in two years?</span></h2>
      <p>You’ve built the manufacturing capacity, product quality and supply relationships. A wider buyer base helps you make more of them.</p>
    </div>
    <div class="exp-grid">
      <article class="card reveal"><span class="num">01</span><h3>Enter new markets</h3><p>Build relationships with importers and distributors in countries you haven’t reached yet.</p></article>
      <article class="card reveal"><span class="num">02</span><h3>Grow in existing markets</h3><p>Win more buyers where your export operations are already established.</p></article>
      <article class="card reveal"><span class="num">03</span><h3>Diversify your buyer base</h3><p>Reduce dependence on a handful of customers and purchase orders.</p></article>
      <article class="card reveal"><span class="num o">04</span><h3>Use more of your capacity</h3><p>Generate demand to support existing production and planned expansion.</p></article>
      <article class="card reveal"><span class="num o">05</span><h3>Improve your margins</h3><p>Build a wider pipeline so you can be more selective about the orders you take.</p></article>
      <article class="card reveal"><span class="num o">06</span><h3>Build an international brand</h3><p>Become a supplier overseas buyers discover, recognise and consider.</p></article>
    </div>
  </div>
</section>

<!-- ============ THE REACH GAP ============ -->
<section class="band">
  <div class="wrap">
    <div class="head">
      <span class="pub-pill">The reach gap</span>
      <h2>Your factory can produce more.<br> Can your sales channels sell more?</h2>
      <p>Add a buyer acquisition channel that extends the reach of your existing sales team.</p>
    </div>
    <div class="exp-gaps">
      <div class="card reveal"><h3>Sales outreach and referrals</h3><p>Your team has limited hours to reach new accounts, and repeat customers have their own buying limits.</p></div>
      <div class="card reveal"><h3>Trade exhibitions</h3><p>Stalls, travel and samples cost money, and buyers still need a way to discover you between events.</p></div>
      <div class="card reveal"><h3>Shared marketplaces</h3><p>When several suppliers receive the same enquiry, it’s harder to compete on capability and quality.</p></div>
      <div class="card reveal"><h3>New markets and past campaigns</h3><p>It’s hard to choose where to invest with little buyer feedback, or when past ads mostly attracted retail and low-volume enquiries.</p></div>
    </div>
  </div>
</section>

<!-- ============ THE OPPORTUNITY (dark) ============ -->
<section class="band dark">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">The opportunity</span>
      <h2>Somewhere, your next buyer is looking for a supplier like you.</h2>
      <p>International buyers use digital channels to discover and evaluate suppliers. Make it easier for the right ones to find your products, assess your capabilities and contact you directly.</p>
    </div>
    <div class="rcs">
      <div class="rc reveal"><span class="rc-t">Dubai</span><div class="rc-who"><b>An importer</b><small>Looking for a reliable Indian manufacturer</small></div></div>
      <div class="rc reveal"><span class="rc-t">Europe</span><div class="rc-who"><b>A distributor</b><small>Diversifying their supplier network</small></div></div>
      <div class="rc reveal"><span class="rc-t">Africa</span><div class="rc-who"><b>A wholesaler</b><small>Comparing products and prices</small></div></div>
      <div class="rc reveal"><span class="rc-t">United States</span><div class="rc-who"><b>An industrial buyer</b><small>Evaluating a manufacturing partner</small></div></div>
    </div>
  </div>
</section>

<!-- ============ THE ENGINE ============ -->
<section class="band white" id="engine">
  <div class="wrap exp-split">
    <div>
      <span class="eyebrow">The Export Growth Engine</span>
      <h2>Build a buyer acquisition channel <span class="grad">your business owns.</span></h2>
      <p>Acquirely helps prospective buyers discover your products, understand your order requirements and enquire directly. Your sales team handles the relationship, quotations and negotiations.</p>
      <a class="btn" href="#book">Explore My Export Opportunities ${ARROW}</a>
    </div>
    <div class="card exp-panel reveal">
      <h3>Your markets. Your buyers. Your pipeline.</h3>
      <ul class="pub-feats">
        <li><b>Campaigns tailored to your countries and product categories</b></li>
        <li><b>Landing pages that explain your specs, certifications, capacity, customisation and minimum order quantities</b></li>
        <li><b>Qualification based on your commercial requirements</b></li>
        <li><b>Enquiry routing to your sales team or CRM</b></li>
        <li><b>Optimisation based on feedback about buyer quality</b></li>
      </ul>
      <p class="exp-own"><b>You own the ad accounts, buyer data and customer relationships.</b> Acquirely delivers enquiries directly to you and never resells them.</p>
    </div>
  </div>
</section>

<!-- ============ BUYER VALUE CALCULATOR ============ -->
<section class="band" id="calculator">
  <div class="wrap exp-split">
    <div>
      <span class="eyebrow">Buyer value calculator</span>
      <h2>What is one international buyer <span class="grad">worth to you?</span></h2>
      <p>A distributor who reorders every quarter can be worth far more than their first shipment. Use your own order size and frequency to estimate the revenue.</p>
      <p class="exp-small">Illustrative gross revenue in INR. Actual orders and revenue depend on your pricing, repeat purchases and sales performance.</p>
    </div>
    <div class="card exp-calc">
      <div class="exp-inputs">
        <label>Average order value (₹)<input id="exp-order-value" type="number" min="0" max="1000000000000" step="any" value="1500000" inputmode="decimal"></label>
        <label>Orders per buyer per year<input id="exp-order-count" type="number" min="0" max="10000" step="any" value="4" inputmode="decimal"></label>
        <label>Number of buyers<input id="exp-buyer-count" type="number" min="1" max="10000" value="3" inputmode="numeric"></label>
        <label>Years per buyer<input id="exp-year-count" type="number" min="1" max="100" value="5" inputmode="numeric"></label>
      </div>
      <div class="exp-results" aria-live="polite">
        <div><span>Annual revenue from one buyer</span><output id="exp-annual" for="exp-order-value exp-order-count">₹60,00,000</output></div>
        <div><span>Annual revenue from all buyers</span><output id="exp-combined" for="exp-order-value exp-order-count exp-buyer-count">₹1,80,00,000</output></div>
        <div><span>Revenue from one buyer over the period</span><output id="exp-lifetime" for="exp-order-value exp-order-count exp-year-count">₹3,00,00,000</output></div>
      </div>
      <p class="exp-small" id="exp-calc-error" hidden role="status">Enter values within the allowed ranges to calculate revenue.</p>
    </div>
  </div>
</section>

<!-- ============ HOW IT WORKS ============ -->
<section class="band white" id="how">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">How it works</span>
      <h2>From market selection to sales feedback</h2>
      <p>This doesn't replace your sales team. It fills their pipeline.</p>
    </div>
    <ol class="exp-grid exp-steps">
      <li class="card reveal"><span class="num">01</span><h3>Identify promising markets</h3><p>Assess your products, capacity, existing markets, competitors and available demand signals.</p></li>
      <li class="card reveal"><span class="num">02</span><h3>Define the ideal buyer</h3><p>Agree on buyer types, order requirements and what makes an enquiry commercially relevant.</p></li>
      <li class="card reveal"><span class="num">03</span><h3>Build the buyer journey</h3><p>Create sales pages and ads that explain your capabilities, adapting the messaging and language where needed.</p></li>
      <li class="card reveal"><span class="num o">04</span><h3>Launch targeted campaigns</h3><p>Choose the right mix of Google, Meta and LinkedIn for each product, country and buyer profile.</p></li>
      <li class="card reveal"><span class="num o">05</span><h3>Qualify and route enquiries</h3><p>Collect company, contact and order details, and route matching enquiries to your sales team.</p></li>
      <li class="card reveal"><span class="num o">06</span><h3>Refine with sales feedback</h3><p>Use sales-accepted enquiries, quotes, sample requests and negotiations to improve the campaigns.</p></li>
    </ol>

    <div class="exp-timeline reveal">
      <h3>The first 90 days</h3>
      <ol>
        <li><b>Pre-launch</b><span>Market research, buyer criteria, creative, landing pages and tracking.</span></li>
        <li><b>Days 1–30</b><span>Launch and test markets, products and messages.</span></li>
        <li><b>Days 31–60</b><span>Refine targeting and qualification with sales feedback.</span></li>
        <li><b>Days 61–90</b><span>Focus spending on the most promising campaigns.</span></li>
      </ol>
      <p class="exp-small">Reporting covers qualified enquiries and their cost, performance by country and product, sales progress, and attributed orders and revenue where tracked. After day 90, we can assess additional markets and products.</p>
    </div>
  </div>
</section>

<!-- ============ BUYER QUALIFICATION ============ -->
<section class="band">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">Buyer qualification</span>
      <h2>Give your sales team <span class="grad">enquiries they can act on</span></h2>
      <p>We agree on qualification criteria before launch. Depending on the product, we target importers, distributors, wholesalers, industrial and OEM buyers, private-label teams or institutional procurement.</p>
    </div>
    <div class="fit">
      <div class="card yes">
        <h3>What counts as qualified</h3>
        <ul>
          <li>Matches the agreed target market and buyer profile</li>
          <li>Shows interest in an agreed product category</li>
          <li>Meets the stated order or commercial criteria</li>
          <li>Provides valid company and contact details</li>
        </ul>
      </div>
      <div class="card no">
        <h3>What's excluded</h3>
        <ul>
          <li>Retail and one-off personal purchases</li>
          <li>Spam and fake contact details</li>
          <li>Duplicate enquiries</li>
          <li>Requests outside your agreed products or markets</li>
        </ul>
      </div>
    </div>
    <p class="exp-small exp-center">Your sales team handles further commercial verification and order closure.</p>
  </div>
</section>

<!-- ============ WHY ACQUIRELY ============ -->
<section class="band white">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">Why Acquirely</span>
      <h2>Built by people who understand <span class="grad">B2B sales</span></h2>
      <p>We’ve applied our digital customer acquisition expertise across industries, including B2B. We’re building our export portfolio and don’t yet have export-specific case studies.</p>
    </div>
    <div class="team">
      <div class="card person">
        <div class="avatar"><img src="/ecommerce/img/mausam-arora.jpg" alt="Mausam Arora" loading="lazy"></div>
        <div>
          <h3>Mausam Arora</h3>
          <p class="role">Co-founder · Growth &amp; Strategy</p>
          <p>Spent over a decade building a B2B publishing business that served 2,000+ schools through a 20-person field sales team. That taught him how much B2B sales depend on trust, multiple decision-makers, product evaluation and consistent follow-up.</p>
          <a href="https://www.linkedin.com/in/mausamarora" target="_blank" rel="noopener">${LINKEDIN}LinkedIn</a>
        </div>
      </div>
      <div class="card person">
        <div class="avatar"><img src="/ecommerce/img/kunal-mandal.jpg" alt="Kunal Mandal" loading="lazy"></div>
        <div>
          <h3>Kunal Mandal</h3>
          <p class="role">Co-founder · Performance</p>
          <p>₹30Cr+ ad spend managed across 30+ brands in EdTech, ecommerce and real estate. A hands-on strategist who runs full-funnel systems across Meta and Google.</p>
          <a href="https://www.linkedin.com/in/kunal-meta-ads" target="_blank" rel="noopener">${LINKEDIN}LinkedIn</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ THE COMMITMENT (dark) ============ -->
<section class="band dark" id="commitment">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">The performance commitment</span>
      <h2>50 qualified international buyer enquiries in 90 days</h2>
      <p>If an eligible Growth Engine or Done-For-You campaign falls short, we keep managing it with no additional management fees after day 90 until we reach the agreed target.</p>
    </div>
    <div class="stats three">
      <div class="stat reveal"><b>50</b><span>Qualified buyer enquiries</span></div>
      <div class="stat reveal"><b>90 days</b><span>From agreed campaign launch</span></div>
      <div class="stat reveal"><b>₹0</b><span>Additional management fees during the waiver</span></div>
    </div>
    <p class="exp-terms">Eligibility is subject to market feasibility, agreed products and target markets, buyer qualification criteria, advertising budget, timely approvals, campaign continuity and client cooperation. Advertising spend remains payable by the client. The commitment covers qualified enquiries. Orders and revenue depend on the buyer and your sales process.</p>
  </div>
</section>

<!-- ============ PACKAGES ============ -->
<section class="band" id="pricing">
  <div class="wrap">
    <div class="head">
      <span class="pub-pill">Packages &amp; pricing</span>
      <h2>Choose your engine.</h2>
      <p>Monthly fees are shown below. GST and advertising spend are separate.</p>
    </div>

    <div class="pub-plans exp-plans">
      <div class="pub-plan">
        <span class="pub-plan-name">Lead Engine</span>
        <div class="pub-amt"><b>₹75,000</b><span>+ GST / month</span></div>
        <p class="pub-founding">Founding rate · <s>₹1,00,000</s> → <b>₹75,000</b></p>
        <p class="pub-group">Included</p>
        <ul class="pub-feats">
          <li><b>Managed Facebook and Instagram campaigns</b></li>
          <li><b>Conversion tracking and unlimited creative testing</b></li>
          <li><b>Lead scoring, intent screening and phone OTP validation</b></li>
        </ul>
        <a class="btn line" href="#book">Discuss Lead Engine</a>
      </div>

      <div class="pub-plan feat">
        <span class="pub-badge">Includes the 90-day commitment</span>
        <span class="pub-plan-name">Growth Engine</span>
        <div class="pub-amt"><b>₹1,00,000</b><span>+ GST / month</span></div>
        <p class="pub-founding">Founding rate · <s>₹1,50,000</s> → <b>₹1,00,000</b></p>
        <p class="pub-group">Everything in Lead Engine, plus</p>
        <ul class="pub-feats">
          <li><b>Google Search, Performance Max, YouTube and LinkedIn ads</b></li>
          <li><b>Landing pages and lead capture</b></li>
          <li><b>WhatsApp and email reminders, plus automated follow-up</b></li>
          <li><b>Closed-deal feedback to Meta and Google, with weekly reporting</b></li>
          <li><b>Eligible for the 90-day exporter commitment <em class="pub-tag">50 enquiries</em></b></li>
        </ul>
        <a class="btn blue" href="#book">Discuss Growth Engine ${ARROW}</a>
      </div>

      <div class="pub-plan">
        <span class="pub-plan-name">Done-For-You Engine</span>
        <div class="pub-amt"><b>₹2,50,000</b><span>+ GST / month</span></div>
        <p class="pub-founding">Your complete digital presence, handled</p>
        <p class="pub-group">Everything in Growth Engine, plus</p>
        <ul class="pub-feats">
          <li><b>Instagram and LinkedIn profile management</b></li>
          <li><b>SEO and AI search optimisation</b></li>
          <li><b>Google Business Profile and social media management</b></li>
          <li><b>Website and landing page build and maintenance</b></li>
          <li><b>Eligible for the 90-day exporter commitment</b></li>
        </ul>
        <a class="btn line" href="#book">Discuss Done-For-You</a>
      </div>
    </div>

    <p class="exp-small exp-center">Confirm the right package, market scope and ad budget during your Export Growth Audit. <a href="/lead-gen#pricing">See Acquirely’s lead generation pricing</a>.</p>
  </div>
</section>

<!-- ============ FAQ ============ -->
<section class="band white" id="faq">
  <div class="wrap">
    <div class="head">
      <span class="eyebrow">FAQ</span>
      <h2>Common questions from exporters</h2>
    </div>
    <div class="faq">
      <details><summary>Have you worked with exporters before?</summary><p>We’re building our export-specific portfolio and don’t yet have export case studies. Our experience is in digital customer acquisition across industries, including B2B.</p></details>
      <details><summary>How do you work with our sales team?</summary><p>We extend your team’s reach, qualify enquiries using agreed criteria and share them directly. Your team handles buyer relationships, quotations and commercial negotiations.</p></details>
      <details><summary>Can you target specific countries or niche products?</summary><p>Yes, subject to feasibility. We assess demand and the available buyer pool, then select countries, products and the right mix of channels for your audience.</p></details>
      <details><summary>How do you handle irrelevant enquiries?</summary><p>We agree on buyer type, geography, product and order criteria before launch. Only enquiries meeting those criteria count toward the commitment.</p></details>
      <details><summary>What happens if you miss the target?</summary><p>For eligible campaigns that fall short at day 90, we waive additional management fees until the agreed enquiry target is reached, subject to the campaign terms. You continue to pay ad spend.</p></details>
      <details><summary>Do you guarantee orders or work as an export agent?</summary><p>No. Acquirely is a digital customer acquisition partner. The commitment covers qualified enquiries. You handle commercial verification, contracting and order closure directly with buyers.</p></details>
      <details><summary>Who owns the ad accounts and buyer information?</summary><p>Your business owns the ad accounts, enquiry data and buyer relationships.</p></details>
      <details><summary>How much do we need to invest?</summary><p>Budget depends on the product category, markets, competition and goals. Packages start at ₹75,000 per month plus GST and ad spend. Compare package fees and inclusions in the Packages section above.</p></details>
    </div>
  </div>
</section>

<!-- ============ FINAL CTA: EXPORT GROWTH AUDIT ============ -->
<section class="band" id="book">
  <div class="wrap">
    <div class="dcard">
      <div>
        <span class="eyebrow">30-minute Export Growth Audit</span>
        <h2 style="margin-top:10px">Find your next <span class="grad">export growth opportunity.</span></h2>
        <p style="margin-top:12px">Discuss your products, markets and goals. Your plan covers potential markets, buyer profiles, product positioning, recommended channels, an indicative budget and a proposed 90-day strategy.</p>
        <p class="exp-for">Who the audit is for</p>
        <ul class="ticks">
          <li>Established manufacturers and exporters with about ₹2 crore+ annual turnover</li>
          <li>Existing export activity</li>
          <li>Capacity and compliance for bulk orders</li>
          <li>A person or team to handle enquiries</li>
          <li>Room for a consistent marketing budget</li>
        </ul>
      </div>

      <div id="exp-form-slot">
      <form class="dform exp-form" id="exp-form" novalidate>
        <h3 id="exp-form-title">Get My Export Growth Plan</h3>
        <p class="exp-step" id="exp-progress">Step 1 of 2 · Your business</p>
        <input type="text" name="${EXPORTER_TRAP}" hidden tabindex="-1" autocomplete="off" aria-hidden="true" data-1p-ignore data-lpignore="true" data-bwignore>
        <fieldset id="exp-business">
          <legend class="exp-sr">Your business</legend>
          <label>Company name<input name="company" autocomplete="organization" required maxlength="160"></label>
          <label>Product category<input name="product" required maxlength="160" placeholder="For example, engineering castings"></label>
          <label>Current status<select name="exporting" required><option value="">Select one</option>${EXPORTING_OPTIONS.map((o) => `<option>${o}</option>`).join("")}</select></label>
          ${radios("adSpend", "Current monthly ad spend (Meta + Google)", EXPORTER_AD_SPEND_OPTIONS)}
          ${radios("budget", EXPORTER_BUDGET_QUESTION, EXPORTER_BUDGET_OPTIONS)}
          <button type="button" class="btn blue" id="exp-continue">Continue ${ARROW.replace(/18/g, "16")}</button>
        </fieldset>
        <fieldset id="exp-contact" hidden disabled>
          <legend class="exp-sr">Your contact details</legend>
          <label>Full name<input name="name" autocomplete="name" required maxlength="160"></label>
          <label>Role<input name="role" autocomplete="organization-title" required maxlength="120"></label>
          <label>Work email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
          <label>Phone <span class="exp-opt">(optional)</span><input name="phone" type="tel" autocomplete="tel" maxlength="35"></label>
          <div class="exp-actions"><button type="button" class="btn line" id="exp-back">Back</button><button type="submit" class="btn blue" id="exp-submit">Get My Growth Plan</button></div>
        </fieldset>
        <p class="exp-error" id="exp-error" role="alert" hidden></p>
        <div id="exp-result" class="exp-result" hidden tabindex="-1">
          <h3 id="exp-result-title">Thanks, we’ve got your details</h3>
          <p id="exp-result-text">Our team will review them and get back to you within 24 hours to schedule your Export Growth Audit.</p>
        </div>
        <p class="note" id="exp-note">We reply within 24 hours. Your details are used only to contact you about the audit.</p>
      </form>
      </div>
    </div>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="fine">
      <p>© 2026 Acquirely. All rights reserved.</p>
      <p>This site is not part of the Meta or Facebook website and is not endorsed by Meta Platforms, Inc. Meta and Facebook are trademarks of Meta Platforms, Inc.</p>
    </div>
  </div>
</footer>

<!-- The hero button opens the form above in this popup: ExportersLanding moves it in, and back on close. -->
<dialog class="exp-modal" id="exp-modal" aria-labelledby="exp-form-title">
  <button type="button" class="exp-modal-x" id="exp-modal-close" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="dcard" id="exp-modal-body"></div>
</dialog>

<div class="mcta"><a class="btn" href="#book">Get My Export Growth Plan</a></div>
`;

export default withImgDims(markup);
