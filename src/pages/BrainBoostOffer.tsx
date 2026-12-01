import { useNavigate } from "react-router-dom";
import "../brain-boost.css";

const MOCK_URL =
  "https://vibe.filesafe.space/1796128511739450328/assets/39c01667-af2f-464a-968d-c9b27f670833.jpg";
const EMBLEM_URL =
  "https://vibe.filesafe.space/1796128511739450328/assets/c9ad863a-1543-4989-be13-c365bd22ad07.png";

const Check = ({ bg }: { bg: string }) => (
  <span className="bb-check" style={{ background: bg }}>
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  </span>
);

export default function BrainBoostOffer() {
  const navigate = useNavigate();

  /**
   * ONE-CLICK UPSELL HANDLER
   * Attach the native Payments "One Click Upsell" action for the
   * "Brain Boost Cards" ($12, one-time) product here. On success,
   * the buyer is redirected to the Thank-You / delivery page.
   * Until Payments is connected, the click routes to the thank-you page.
   */
  const handleOneClickUpsell = () => {
    navigate("/thank-you");
  };

  /** Skip link — goes straight to the Thank-You / delivery page, no charge. */
  const handleSkip = () => {
    navigate("/thank-you");
  };

  return (
    <div className="bb-page">
      {/* Top rainbow bar */}
      <div className="bb-rainbow" aria-hidden="true">
        <span style={{ background: "#3F6FD1" }} />
        <span style={{ background: "#2FA8B8" }} />
        <span style={{ background: "#F5A623" }} />
        <span style={{ background: "#E4572E" }} />
        <span style={{ background: "#7B4EA8" }} />
      </div>

      <main className="bb-wrap">
        {/* 1. ORDER PROCESSING BAR */}
        <div
          className="bb-processing"
          role="status"
          aria-label="Order processing"
        >
          <div className="bb-fill" />
          <div className="bb-label">Order Processing...</div>
        </div>

        {/* 2. HEADLINE */}
        <p className="bb-hold">Hold on! Your order isn&apos;t finished yet.</p>
        <h1>3 minutes a day to help your child focus, learn and calm down.</h1>
        <p className="bb-lead">
          You just got the toolkit that shows you <em>why</em>.
          <br />
          Brain Boost Cards are the{" "}
          <strong className="bb-hl-orange">daily practice</strong> that trains
          their brain to do it.
        </p>

        <img
          className="bb-mock"
          src={MOCK_URL}
          alt="Five Brain Boost Cards fanned out: Wake Up, Power Up and Calm Down moves starring the Brain Boost Crew"
        />

        <p className="bb-count">
          <span className="bb-num">36</span> OT-designed movement cards
        </p>
        <p className="bb-count-sub">
          to wake up, power up and calm down the brain.
        </p>
        <p className="bb-by">Designed by an occupational therapist.</p>
        <div className="bb-chips">
          <span style={{ background: "var(--bb-wake)" }}>12 WAKE UP</span>
          <span style={{ background: "var(--bb-power)" }}>12 POWER UP</span>
          <span style={{ background: "var(--bb-calm)" }}>12 CALM DOWN</span>
        </div>
        <p className="bb-pull">
          &ldquo;He&rsquo;s more focused and zoned in on the task.&rdquo;
          <span>Amber, mom in London &starf;&starf;&starf;&starf;&starf;</span>
        </p>

        {/* 3. IS THIS YOUR CHILD */}
        <div className="bb-rule" aria-hidden="true" />
        <p className="bb-eyebrow">What every parent should know</p>
        <h2>Your child&apos;s brain grows through their body.</h2>
        <div className="bb-lines">
          <p>
            Before a child can sit still, focus or calm down, their brain needs
            movement.
          </p>
          <p>
            But kids sit for hours: at school, at homework, in the car, on
            screens.
          </p>
        </div>
        <div className="bb-stat">
          <span className="bb-stat-num">1 in 5</span>
          <span className="bb-stat-txt">
            Only about 1 in 5 kids gets the hour of movement a day they need.
          </span>
          <span className="bb-src">
            Physical Activity Alliance, U.S. Report Card, 2024
          </span>
        </div>
        <p className="bb-big">
          Movement isn&apos;t a break from learning.
          <br />
          <span className="bb-hl-orange">
            It&apos;s how the brain gets ready to learn.
          </span>
        </p>

        <div className="bb-picture">
          <p className="bb-eyebrow" style={{ marginBottom: 12 }}>
            Picture this
          </p>
          <p>It&apos;s 3:45. Homework is waiting.</p>
          <p>
            Instead of the bouncing and the stalling, your child grabs three
            cards.
          </p>
          <p>
            <span className="bb-dot" style={{ background: "var(--bb-wake)" }} />
            A Ninja Punch to wake up the brain.
          </p>
          <p>
            <span
              className="bb-dot"
              style={{ background: "var(--bb-power)" }}
            />
            A Gorilla Stomp to burn off the wiggles.
          </p>
          <p>
            <span className="bb-dot" style={{ background: "var(--bb-calm)" }} />
            A Star Breath to settle down.
          </p>
          <p className="bb-pic-end">
            Three minutes later, they&apos;re ready to sit down and start.
          </p>
        </div>

        <div className="bb-review">
          <div className="bb-stars" aria-label="5 stars">
            ★★★★★
          </div>
          <p className="bb-quote">
            &ldquo;My son loves going through the cards looking for his favorite
            character, and then he does those exercises. He does 3 minutes
            before homework, and{" "}
            <span className="bb-hl-orange">
              now he gets through homework quicker because he&rsquo;s more
              focused and zoned in on the task.
            </span>
            &rdquo;
          </p>
          <p className="bb-who">Amber, mom in London</p>
        </div>

        {/* EARLY BUTTON — one-click upsell */}
        <div className="bb-cta">
          <button
            type="button"
            className="bb-btn"
            onClick={handleOneClickUpsell}
          >
            Yes! Add Brain Boost Cards
            <small>
              Just $12 · one click, no need to enter your card again
            </small>
          </button>
          <p className="bb-gone">
            This offer disappears when you leave this page.
          </p>
        </div>

        {/* 4. THE SCIENCE */}
        <div className="bb-rule" aria-hidden="true" />
        <p className="bb-eyebrow">The science</p>
        <h2>What the research shows</h2>
        <p>
          Moving sends more blood and oxygen to the brain. That&apos;s the fuel
          it needs to <strong>pay attention, slow down and listen.</strong>
        </p>

        <div className="bb-box bb-research">
          <h3>Movement before learning works</h3>
          <div className="bb-item">
            <Check bg="var(--bb-wake)" />
            <p>
              After <strong>20 minutes of moving</strong>, kids paid better
              attention and scored higher in <strong>reading and math.</strong>{" "}
              That was true for kids with and without ADHD.
              <span className="bb-src">
                Pontifex et al., Journal of Pediatrics, 2013
              </span>
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              In classrooms, short movement breaks helped kids stay on task, and{" "}
              <strong>the kids who struggled most improved the most.</strong>
              <span className="bb-src">
                Mahar et al., Medicine &amp; Science in Sports &amp; Exercise,
                2006
              </span>
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-power)" />
            <p>
              And for kids with ADHD, regular movement improved{" "}
              <strong>self-control, working memory and switching tasks.</strong>
              <span className="bb-src">Meta-analysis, PLOS ONE, 2023</span>
            </p>
          </div>
        </div>

        {/* 5. NEUROPLASTICITY + CONSISTENCY */}
        <div className="bb-rule" aria-hidden="true" />
        <p className="bb-eyebrow">Neuroplasticity</p>
        <h2>
          Once is a break.
          <br />
          Every day is training.
        </h2>
        <p>
          Your child&apos;s brain is still building itself. Every time they
          practice a skill, the brain makes that pathway{" "}
          <strong>stronger.</strong>
        </p>
        <p className="bb-big">
          <span className="bb-hl-teal">
            A few minutes every day is how focus, self-control and calm get
            stronger.
          </span>
        </p>

        {/* 6. HOW IT WORKS */}
        <div className="bb-rule" aria-hidden="true" />
        <p className="bb-eyebrow">How it works</p>
        <h2>The 3-minute Brain Boost Break</h2>
        <p>
          Your child picks <strong>one card from each color</strong>, in order:
        </p>
        <div className="bb-colors">
          <div className="bb-color" style={{ background: "var(--bb-wake-t)" }}>
            <span className="bb-pill" style={{ background: "var(--bb-wake)" }}>
              1 · WAKE UP
            </span>
            <p>For foggy mornings and before homework</p>
          </div>
          <div className="bb-color" style={{ background: "var(--bb-power-t)" }}>
            <span className="bb-pill" style={{ background: "var(--bb-power)" }}>
              2 · POWER UP
            </span>
            <p>For when they&apos;re bouncing off the walls</p>
          </div>
          <div className="bb-color" style={{ background: "var(--bb-calm-t)" }}>
            <span className="bb-pill" style={{ background: "var(--bb-calm)" }}>
              3 · CALM DOWN
            </span>
            <p>For big feelings and bedtime</p>
          </div>
        </div>
        <p style={{ marginTop: 20 }}>
          Do it <strong>2 to 3 times a day</strong>, before the hard parts:
          before school, before homework, before bed.
        </p>

        <div className="bb-challenge">
          <p className="bb-eyebrow">Included</p>
          <h3>The 2-Week Brain Boost Challenge</h3>
          <p>
            One Brain Boost Break every day for 2 weeks. Color in the tracker
            and watch what changes.
          </p>
        </div>

        {/* 7. INSIDE */}
        <div className="bb-box bb-inside">
          <h3>Inside Brain Boost Cards</h3>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>36 illustrated move cards</strong> in 3 colors
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>The Brain Boost Crew:</strong> 6 kids your child will want
              to copy
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>Easier and Challenge versions</strong> on every card, so
              it grows with your child (ages 4 to 10)
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>&ldquo;Anywhere&rdquo; cards</strong> for the car, the
              store line and the classroom
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>Partner cards</strong> so siblings can join in
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>Printable deck plus a phone version</strong> your child
              can tap through anywhere
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>Bonus:</strong> Figure 8 Race Track and the 2-week tracker
            </p>
          </div>
          <div className="bb-item">
            <Check bg="var(--bb-calm)" />
            <p>
              <strong>A grown-up guide</strong> with the research behind the
              cards
            </p>
          </div>
        </div>

        <p className="bb-big" style={{ fontSize: 26 }}>
          No screens. No equipment.
          <br />
          Your child picks the card, so they actually{" "}
          <span className="bb-hl-orange">want</span> to do it.
        </p>

        <div className="bb-made">
          <img src={EMBLEM_URL} alt="Modern Mom University" />
          <span>
            Made by an occupational therapist
            <br />a mom of two boys with ADHD
          </span>
        </div>

        {/* 8. ONLY HERE */}
        <div className="bb-only">
          <p className="bb-eyebrow">Limited-time offer</p>
          <h3>Only on this page. Only right now.</h3>
          <p>
            Brain Boost Cards aren&apos;t sold in my shop or anywhere else. This
            is the <strong>only time</strong> you&apos;ll see this offer.
          </p>
          <p>Once you leave this page, it&apos;s gone.</p>
        </div>

        <div className="bb-value">
          <p className="bb-value-big">
            36 cards. 2 bonuses. <span className="bb-hl-orange">$12.</span>
          </p>
          <p>
            That&apos;s about <strong>33 cents a card</strong>, less than a
            coffee, for a daily brain habit your child can use for years.
          </p>
        </div>
        <p className="bb-price">
          Add Brain Boost Cards for just <span className="bb-amt">$12</span>
        </p>
        <p className="bb-oneclick">
          One click. No need to enter your card again.
        </p>

        {/* MAIN BUTTON — one-click upsell */}
        <div className="bb-cta">
          <button
            type="button"
            className="bb-btn"
            onClick={handleOneClickUpsell}
          >
            Yes! I want Brain Boost Cards for my child
          </button>
        </div>
        {/* NO THANKS — go to thank-you / delivery page */}
        <button type="button" className="bb-nothanks" onClick={handleSkip}>
          No thanks, I&apos;ll skip this offer
        </button>

        <p className="bb-fine">
          Fun movement breaks for home. Not medical advice, therapy or a
          treatment for ADHD. A grown-up should be nearby.
        </p>
      </main>
    </div>
  );
}
