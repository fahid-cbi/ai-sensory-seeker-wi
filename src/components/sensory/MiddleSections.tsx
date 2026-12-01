import { GoldLabel, GoldDivider, CtaButton, BUNDLE_URL } from "./SensoryUI";

/**
 * TESTIMONIALS — "FROM MOMS USING IT"
 * Placed right after the "Print them big" section, before "What changes at your house."
 */
export function SectionTestimonials() {
  const quotes = [
    {
      text: "My daughter loves the Steamroller. She asks for it now! But the biggest change was the picture boards. She walks over, points to how her body feels on My Body Feels, then picks her own activity from the Sensory Menu. Some she does on her own, some we do together. It gave her a say in it, and that's made a huge difference for her.",
      name: "— Jessica, mom of a sensory seeker, Canada",
    },
    {
      text: "The biggest thing I learned was to give my son input throughout the day instead of waiting for the meltdown. He's so much calmer. Setting up the Regulation Station Lindsey suggested was a game changer. It's his own little spot to get his big energy out and choose what he needs. And adding heavy work, then deep pressure, before bed means he settles and falls asleep so much faster.",
      name: "— Ashley, mom of a sensory seeker, Nevada",
    },
  ];

  return (
    <>
      <section className="max-w-4xl mx-auto px-6 py-10 sm:py-14 space-y-8">
        <div className="text-center space-y-3">
          {/* Social proof line directly above the testimonials */}
          <p className="text-accent text-sm sm:text-base font-medium max-w-xl mx-auto">
            2.5 million views on Instagram, and hundreds of comments from moms
            who recognized their own child.
          </p>
          <GoldLabel>FROM MOMS USING IT</GoldLabel>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {quotes.map((q, idx) => (
            <div
              key={idx}
              className="bg-cream border border-accent/40 rounded-xl p-6 sm:p-8 shadow-sm space-y-4 relative"
            >
              <span
                className="block font-serif leading-none select-none"
                style={{
                  color: "hsl(var(--accent))",
                  fontSize: "64px",
                  fontWeight: 700,
                  height: "32px",
                }}
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
                {q.text}
              </p>
              <p
                className="font-sans text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold"
                style={{ color: "hsl(var(--primary))" }}
              >
                {q.name}
              </p>
            </div>
          ))}
        </div>
      </section>
      <GoldDivider />
    </>
  );
}

export function SectionKidBoards({
  onCheckout,
  imageSrc,
}: {
  onCheckout: () => void;
  imageSrc: string;
}) {
  return (
    <>
      <section className="bg-picture-band py-10 sm:py-14 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <GoldLabel>THE PART YOUR CHILD WILL ACTUALLY USE</GoldLabel>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-primary font-bold leading-snug">
              “I don’t know what’s wrong” becomes “I need this one.”
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90 pt-2">
              Most meltdowns start with a body that feels off and a kid who
              can’t explain it. These two picture boards hand your child the
              words. They point. You know what to do.
            </p>

            {/* Three short points with small icons */}
            <ul className="space-y-3 text-left max-w-2xl mx-auto pt-4">
              <li className="flex items-start gap-3">
                <span className="shrink-0 mt-1 text-accent" aria-hidden="true">
                  ◆
                </span>
                <span className="text-base text-foreground/90 leading-relaxed">
                  <strong className="text-primary font-semibold">
                    When their body feels off, words go offline.
                  </strong>{" "}
                  A child who can’t explain what’s wrong can still point to how
                  they feel.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="shrink-0 mt-1 text-accent" aria-hidden="true">
                  ◆
                </span>
                <span className="text-base text-foreground/90 leading-relaxed">
                  <strong className="text-primary font-semibold">
                    The board shows what helps.
                  </strong>{" "}
                  Instead of crashing into you, they point to wall push-ups or a
                  pillow sandwich.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="shrink-0 mt-1 text-accent" aria-hidden="true">
                  ◆
                </span>
                <span className="text-base text-foreground/90 leading-relaxed">
                  <strong className="text-primary font-semibold">
                    Pointing gives them a say.
                  </strong>{" "}
                  Kids push back less when they pick from the board instead of
                  being told what to do.
                </span>
              </li>
            </ul>
          </div>

          <div className="py-4">
            <img
              src={imageSrc}
              alt="My Body Feels and My Sensory Menu picture boards"
              className="w-full h-auto object-contain mx-auto toolkit-lift"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white border border-accent/30 p-6 shadow-md space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold">
                My Body Feels
              </h3>
              <p className="text-base text-foreground/90 leading-relaxed">
                12 picture cues, like Buzzy, Heavy, Tight, and Just Right. Your
                child points to how their body feels right now.
              </p>
            </div>

            <div className="bg-white border border-accent/30 p-6 shadow-md space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold">
                My Sensory Menu
              </h3>
              <p className="text-base text-foreground/90 leading-relaxed">
                20 picture activities in four groups. Your child points to what
                would help, from wall push-ups to a pillow sandwich to a crunchy
                snack.
              </p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto grid sm:grid-cols-3 gap-6 pt-4 text-center">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-full bg-cta text-white font-bold text-lg flex items-center justify-center mx-auto shadow-md">
                1
              </div>
              <p className="text-base text-foreground/90">
                They point to how their body feels.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-full bg-teal-accent text-white font-bold text-lg flex items-center justify-center mx-auto shadow-md">
                2
              </div>
              <p className="text-base text-foreground/90">
                The board shows which activities help.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-full bg-yellow-accent text-white font-bold text-lg flex items-center justify-center mx-auto shadow-md">
                3
              </div>
              <p className="text-base text-foreground/90">
                They pick one. Their choice, every time.
              </p>
            </div>
          </div>

          {/* Quote under the numbered steps */}
          <p className="italic text-base sm:text-lg text-foreground/90 max-w-2xl mx-auto text-center pt-6">
            <span className="text-accent font-serif">“</span>The biggest change
            was the picture boards. She walks over, points to how her body
            feels, then picks her own activity.
            <span className="text-accent font-serif">”</span> — Jessica, mom of
            a sensory seeker, Canada
          </p>

          <div className="max-w-2xl mx-auto border-2 border-accent bg-white/80 p-5 text-center space-y-2 my-4 shadow-sm">
            <p className="font-serif text-[30px] font-bold text-primary leading-snug">
              Print them big.
            </p>
            <span
              className="inline-block bg-accent text-accent-foreground uppercase rounded-full shadow"
              style={{
                fontFamily: "var(--font-sans, 'Montserrat'), sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                padding: "8px 20px",
              }}
            >
              $19 VALUE
            </span>
            <p className="text-base font-bold text-primary leading-snug">
              2 poster-size files: print them 18x24 for the wall, or 8.5x11 at
              home.
            </p>
            <p className="text-base text-foreground/90">
              Both boards are sharp enough to print as 18x24 posters at any
              print shop.
            </p>
          </div>

          <p className="text-center text-sm text-foreground/75">
            Plus three more picture boards: My Sensory Day, My Bedtime Routine,
            and My Regulation Station.
          </p>
        </div>
      </section>
      <GoldDivider />
    </>
  );
}

export function SectionBeforeAfter({ onCheckout }: { onCheckout: () => void }) {
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
        <div className="text-center">
          <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug">
            What changes at your house.
          </h2>
        </div>

        <div className="overflow-hidden border border-primary/20 my-6 shadow-sm">
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="bg-primary text-white font-serif text-base sm:text-lg">
                <th className="p-3 sm:p-4 font-semibold border-r border-white/20 w-1/2">
                  BEFORE
                </th>
                <th className="p-3 sm:p-4 font-semibold w-1/2">AFTER</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/15 bg-white">
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  You’re the crash pad, all day long.
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  You give the input first, so they come looking for it less.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  You send them out to run it off, and they come back wilder.
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  You know which movement settles their body, and you finish
                  with it.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  After school, they explode at the door.
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  You know exactly what to do in the first thirty minutes.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  “What’s wrong?” “I DON’T KNOW!”
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  They point to a picture, and you both know what to do.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  You go to bed replaying the moment you yelled.
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  You go to bed knowing you gave their body what it needed
                  today.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90 text-center">
          Every child is different, and this isn’t a quick fix. It’s a plan you
          can start tonight.
        </p>

        <div className="text-center pt-3 flex flex-col items-center">
          <CtaButton onClick={onCheckout} className="w-full sm:w-auto" />
        </div>
      </section>
      <GoldDivider />
    </>
  );
}

export function SectionEverythingYouGet({
  onCheckout,
  imageSrc,
}: {
  onCheckout: () => void;
  imageSrc?: string;
}) {
  const items = [
    "A plan for every hard part of your day, in one 80-page toolkit",
    "Know exactly where to start tonight, with the Sensory Snapshot and a seven-day starting plan",
    "Help for after school, errands, the mouth, and bedtime, one module for each",
    "Your child shows you what they need instead of melting down, with 5 picture boards",
    "Their own daily menu and nighttime menu, with My Sensory Day and My Bedtime Routine",
    "Stop trying to remember it all in the moment, with 10 printables",
    "See what's working so you stop guessing, with Detective Logs",
    "Find the right page fast, even mid-meltdown, with clickable contents",
  ];

  return (
    <>
      <section className="bg-brand-navy py-12 sm:py-16 px-6">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="font-serif text-[40px] sm:text-5xl text-white font-bold leading-tight">
            Here’s everything you get
          </h2>

          {/* Printables image moved from the deleted "Nine printables" section */}
          {imageSrc && (
            <div className="pt-1 pb-1 flex justify-center">
              <img
                src={imageSrc}
                alt="All ten printables from the Sensory Seeker Survival Toolkit"
                className="w-full h-auto object-contain max-w-xl toolkit-lift"
              />
            </div>
          )}

          {/* Checklist with gold checkmarks */}
          <ul className="space-y-3 text-left max-w-xl mx-auto">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="shrink-0 mt-1 text-accent font-bold text-lg">
                  ✓
                </span>
                <span className="text-base sm:text-lg text-white/90 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <p className="font-sans text-[15px] sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto">
            Two of the picture boards print as big 18x24 posters, so your child
            can see them from across the room.
          </p>

          {/* Total value */}
          <div className="pt-4 space-y-1">
            <p
              className="font-sans text-[12px] uppercase text-accent-light"
              style={{ letterSpacing: "0.3em" }}
            >
              Total value
            </p>
            <p className="font-serif font-bold text-[72px] leading-none text-accent-light">
              <span className="price-slash">$77</span>
            </p>
          </div>

          {/* Hairline gold divider */}
          <div
            className="h-px bg-accent mx-auto my-4"
            style={{ width: "120px" }}
            aria-hidden="true"
          />

          {/* Yours for */}
          <div className="space-y-1">
            <p className="font-serif italic text-[26px] text-white">
              Yours for
            </p>
            <p
              className="font-serif font-bold text-[96px] leading-none text-white"
              style={{ fontVariantNumeric: "lining-nums" }}
            >
              $27
            </p>
          </div>

          {/* CTA */}
          <div className="pt-2 flex flex-col items-center gap-3">
            <CtaButton
              onClick={onCheckout}
              label="Get the Toolkit · $27"
              className="w-full sm:w-auto"
            />
            <p className="font-sans text-[14px] text-section-muted max-w-md mx-auto">
              Less than the cost of one therapy session.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

const ADHD_FAN_IMAGE =
  "https://vibe.filesafe.space/1796128511739450328/attachments/e2f88bc1-d1f5-4ee0-96c8-7fc462e812fd.png";

/**
 * NEW SECTION: HAVE A CHILD WITH ADHD TOO?
 * Placed immediately after Section 9 ("Yours for $27" / SectionEverythingYouGet)
 */
export function SectionAdhdToo({ onCheckout }: { onCheckout: () => void }) {
  return (
    <section className="bg-adhd-coral py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white border border-accent/40 rounded-2xl shadow-lg px-6 py-10 sm:px-10 sm:py-12 space-y-6 text-center">
          {/* Eyebrow — coral pill badge */}
          <div className="flex justify-center">
            <span className="bg-adhd-pill text-white font-bold uppercase tracking-[0.15em] text-[16px] rounded-full px-5 py-2 leading-none">
              Have a child with ADHD too?
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-bold leading-tight">
            Big feelings. Hard transitions. A brain that’s always on.
          </h2>

          {/* Body */}
          <p className="text-base sm:text-lg leading-relaxed text-foreground/90 max-w-2xl mx-auto">
            The ADHD Survival Toolkit for Parents is the plan for the rest of
            the day: meltdowns, big feelings, routines, and the moments your
            child can’t put into words. No diagnosis needed. If you’re already
            seeing it, now is the time to start.
          </p>

          {/* Image ADHD-0-Fan: full width under body text, full color, no opacity/filter */}
          <div className="pt-2 pb-2 flex justify-center">
            <img
              src={ADHD_FAN_IMAGE}
              alt="The ADHD Survival Toolkit for Parents - Fanout"
              className="w-full h-auto object-contain max-w-2xl"
              style={{ opacity: 1, filter: "none" }}
            />
          </div>

          {/* Short checklist with gold diamonds */}
          <ul className="space-y-2.5 max-w-xl mx-auto text-left text-base sm:text-lg text-foreground/90 py-2">
            <li className="flex items-start gap-3">
              <span
                className="shrink-0 mt-1"
                style={{ color: "hsl(var(--accent))" }}
              >
                ◆
              </span>
              <span>90-page plan from an OT mom</span>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="shrink-0 mt-1"
                style={{ color: "hsl(var(--accent))" }}
              >
                ◆
              </span>
              <span>
                11 printables, including the Engine Meter, Feelings Thermometer,
                Calm-Down Menu and My Body Clues
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="shrink-0 mt-1"
                style={{ color: "hsl(var(--accent))" }}
              >
                ◆
              </span>
              <span>Scripts for big feelings, meltdowns and rejection</span>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="shrink-0 mt-1"
                style={{ color: "hsl(var(--accent))" }}
              >
                ◆
              </span>
              <span>Morning and bedtime routines</span>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="shrink-0 mt-1"
                style={{ color: "hsl(var(--accent))" }}
              >
                ◆
              </span>
              <span>Ages 4 to 10</span>
            </li>
          </ul>

          {/* Price line */}
          <p className="font-serif text-xl sm:text-2xl text-primary font-semibold pt-2">
            On its own, $27. Add it to your Sensory Seeker Toolkit for just $17
            more.
          </p>

          {/* Two full-width buttons, stacked */}
          <div className="pt-2 flex flex-col items-center gap-3 w-full max-w-md mx-auto">
            {/* First button: navy with gold border, gold text, small cream line under */}
            <a
              href={BUNDLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bundle w-full text-center"
              style={{ height: "auto", padding: "0.85rem 1.5rem" }}
            >
              <span>Add the ADHD Toolkit · +$17</span>
              <span
                className="btn-bundle__sub"
                style={{ color: "hsl(var(--cream))" }}
              >
                Get both toolkits, $44 total
              </span>
            </a>

            {/* Second button: orange "Just the Sensory Seeker Toolkit" / "$27" — two lines, wraps to fit */}
            <button
              type="button"
              onClick={onCheckout}
              className="w-full text-center"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "2px",
                height: "auto",
                padding: "0.85rem 1.5rem",
                borderRadius: "0.625rem",
                backgroundColor: "hsl(var(--cta))",
                color: "hsl(var(--cta-foreground))",
                fontFamily: "var(--font-sans, 'Montserrat'), sans-serif",
                fontWeight: 600,
                letterSpacing: "0.05em",
                fontSize: "20px",
                lineHeight: 1.15,
                boxShadow: "0 10px 22px -8px rgba(212, 97, 34, 0.55)",
                cursor: "pointer",
              }}
            >
              <span>Just the Sensory Seeker Toolkit</span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                $27
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
