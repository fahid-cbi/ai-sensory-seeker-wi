import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GoldLabel,
  GoldDivider,
  CtaButton,
  ToolkitValueBadge,
} from "@/components/sensory/SensoryUI";
import {
  SectionKidBoards,
  SectionTestimonials,
  SectionBeforeAfter,
  SectionEverythingYouGet,
  SectionAdhdToo,
} from "@/components/sensory/MiddleSections";
import {
  SectionWhoItsFor,
  SectionQuestions,
  SectionLastCall,
} from "@/components/sensory/ClosingSections";

const LOGO_URL =
  "https://vibe.filesafe.space/1781129704271182437/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png";

const IMG_01_HERO =
  "https://vibe.filesafe.space/1796128511739450328/attachments/0dd9f443-7715-48d3-8d7d-7ef8f7ab2764.png";
const IMG_02_LINDSEY =
  "https://vibe.filesafe.space/1796128511739450328/attachments/f908d055-a5db-4941-9bd0-8fc8460e3093.jpg";
const IMG_03_KID_BOARDS =
  "https://vibe.filesafe.space/1796128511739450328/attachments/fa1534cd-2300-4779-ae47-a6c9a8f2412e.png";
const IMG_04_PRINTABLES =
  "https://vibe.filesafe.space/1796128511739450328/attachments/449a9611-8124-4101-9e90-cf30c90a1f1d.png";
const IMG_05_INSIDE_BOOK =
  "https://vibe.filesafe.space/1796128511739450328/attachments/1026e04d-974f-4f32-ac8b-f4278aebda25.png";

export default function SensorySeeker() {
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Sub-account product: "Sensory Seeker Survival Toolkit" ($27).
    // Native Payments checkout redirects post-purchase to the
    // /brain-boost-offer one-click upsell page.
    navigate("/brain-boost-offer");
  };

  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const ctas = Array.from(document.querySelectorAll(".cta-anchor"));
    if (ctas.length === 0) return;
    const heroCta = ctas[0];
    const state = { heroPassed: false, anyVisible: false };
    const update = () => setShowSticky(state.heroPassed && !state.anyVisible);
    const onScroll = () => {
      const rect = heroCta.getBoundingClientRect();
      state.heroPassed = rect.bottom < 0;
      update();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        state.anyVisible = entries.some((e) => e.isIntersecting);
        update();
      },
      { threshold: 0.01 },
    );
    ctas.forEach((c) => observer.observe(c));
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20 pb-20 md:pb-0">
      {/* SECTION 1: TOP OF THE PAGE — teal band, single centered column */}
      <section className="bg-picture-band pt-8 pb-14 sm:pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* 1. Emblem — user-uploaded full-brightness circular emblem, same size & position */}
          <div className="flex justify-center pb-5 sm:pb-7">
            <img
              src="https://vibe.filesafe.space/1796128511739450328/attachments/bb737662-7542-41b7-8b82-738ffcdb882b.png"
              alt="Modern Mom University Emblem"
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
            />
          </div>

          {/* 2. Kicker line */}
          <GoldLabel>
            FOR THE CHILD WHO CRASHES, CLIMBS, CHEWS, STOMPS, AND NEVER STOPS
            MOVING
          </GoldLabel>

          {/* 2. Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-bold leading-[1.15] tracking-tight mt-5">
            Your child isn’t being bad.
            <br />
            Their body is craving input.
          </h1>

          {/* 3. Fanned printables image — large on mobile */}
          <div className="mt-6 w-full flex justify-center">
            <img
              src={IMG_01_HERO}
              alt="The Sensory Seeker Survival Toolkit cover and picture boards"
              className="w-full h-auto object-contain mx-auto toolkit-lift"
            />
          </div>

          {/* 4. One-line subhead */}
          <p className="text-base sm:text-lg md:text-xl text-foreground/90 leading-relaxed max-w-xl mx-auto mt-5">
            The wrong movement winds them up. The right kind settles their body.
            Here’s which is which.
          </p>

          {/* 6. Byline under the image */}
          <p className="text-xs sm:text-sm text-primary font-medium mt-5">
            By Lindsey Thomas, OTR/L · OT and mom of two boys with ADHD, one a
            sensory seeker.
          </p>

          {/* 7. Value badge + 8. Orange button */}
          <div className="mt-5 flex flex-col items-center">
            <ToolkitValueBadge className="mb-3" />
            <CtaButton onClick={handleCheckout} className="w-full sm:w-auto" />
          </div>

          {/* 9. Detail line under the button */}
          <p className="text-xs sm:text-sm text-primary font-medium mt-4 max-w-xl mx-auto">
            80-page plan · 10 printables · 5 picture boards · Instant download ·
            Ages 4 to 10 · Start tonight
          </p>

          {/* Short testimonial line under the price/button */}
          <p className="italic text-sm sm:text-base text-foreground/80 max-w-xl mx-auto mt-4 text-center">
            <span className="text-accent font-serif">“</span>He’s so much
            calmer.<span className="text-accent font-serif">”</span> — Ashley,
            mom of a sensory seeker, Nevada
          </p>
        </div>
      </section>

      <GoldDivider />

      {/* SECTION 2: THE FEELING */}
      <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 text-left space-y-6">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-primary font-bold leading-snug">
            You love your child so much. And you are touched out,
            overstimulated, and so tired.
          </h2>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          It’s 3:45 and you’ve just picked them up from school. By 3:50 they’ve
          jumped off the arm of the couch four times, body-slammed the beanbag,
          and knocked the lamp off the side table.
        </p>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          You sit down for one minute, and their feet are digging into your
          legs. They lean on you, climb on you, and crash into you, all day
          long.
        </p>

        <ul className="space-y-3 pl-2 text-base sm:text-lg text-foreground/90">
          <li className="flex items-start gap-3">
            <span className="text-accent shrink-0 mt-1">◆</span>
            <span>
              Their brother or sister is over it. Somebody is always getting
              bumped, grabbed, or knocked down.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent shrink-0 mt-1">◆</span>
            <span>
              The school called again. They can’t sit still. They’re bumping
              into friends. They’re too rough at recess.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent shrink-0 mt-1">◆</span>
            <span>
              Somebody in your family says they just need more discipline.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent shrink-0 mt-1">◆</span>
            <span>
              At 10 p.m. you lie in bed replaying the moment you raised your
              voice, wondering if you’re making it worse.
            </span>
          </li>
        </ul>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          You’ve told them to stop jumping. You’ve told them to just sit down.
          You’ve sent them outside to run around and get their energy out.
        </p>

        <p className="font-serif text-xl sm:text-2xl md:text-3xl text-primary font-bold leading-snug py-2">
          And somehow they come back in even more wound up.
        </p>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          You’re not imagining it, and you’re not doing it wrong. Nobody told
          you which kind of movement their body needs, so every strategy has
          been a guess.
        </p>
      </section>

      <GoldDivider />

      {/* SECTION 3: MEET LINDSEY */}
      <section className="max-w-5xl mx-auto px-6 py-8 sm:py-14">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Photo: full width above words on mobile; ~half width side-by-side with rounded corners & soft shadow on desktop */}
          <div className="w-full">
            <img
              src={IMG_02_LINDSEY}
              alt="Lindsey Thomas and her two boys"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
          </div>
          {/* Top of words lines up with top of photo */}
          <div className="w-full space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] text-primary font-bold leading-[1.2]">
              I know, because this is my house too.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
              Hi, I’m Lindsey. I’ve been an occupational therapist since 2009,
              and before that I spent years working with kids as an ABA
              therapist. I’m also a mom raising two boys with ADHD, and one of
              them is a sensory seeker. He’s the kid who crashes into walls,
              digs his feet into me on the couch, and can’t stay in his chair at
              school.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
              I knew the science, and I was still the wall he crashed into. This
              toolkit is what works in our house, written down so you don’t have
              to figure it out the hard way like I did.
            </p>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* SECTION 4: THE SCIENCE AND THE FIX */}
      <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
        <div className="text-center space-y-2">
          <GoldLabel>HERE’S WHAT NOBODY TOLD YOU</GoldLabel>
          <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug">
            “Go run it off” can make it worse.
          </h2>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          Your child’s brain runs on signals from their muscles and joints. That
          sense is called proprioception. In a sensory seeker, the brain needs a
          bigger signal before it registers, so their nervous system goes
          hunting for one. That’s the crashing, the climbing, and the feet in
          your lap.
        </p>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          But not all input does the same job. Fast, free movement like running
          in circles, spinning, and jumping tends to wake the nervous system up.
          Heavy work, where the muscles push, pull, or carry against resistance,
          and deep pressure are what organize it and bring it back down.
        </p>

        <p className="font-serif text-xl sm:text-2xl text-primary font-bold leading-snug py-2">
          So a child who is sent out to burn off energy can come back in more
          revved up than before.
        </p>

        <div className="overflow-hidden border border-primary/20 my-6 shadow-sm">
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="bg-primary text-white font-serif text-base sm:text-lg">
                <th className="p-3 sm:p-4 font-semibold border-r border-white/20 w-1/2">
                  WHAT YOU SEE
                </th>
                <th className="p-3 sm:p-4 font-semibold w-1/2">
                  WHAT THEIR BODY IS LOOKING FOR
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/15 bg-white">
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  Crashing into furniture, leaning on you, pushing their feet
                  into you
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  Deep pressure in the muscles and joints.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  Spinning, rocking, hanging upside down off the couch
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  Movement, followed by heavy work to settle.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 border-r border-primary/15 align-top">
                  Chewing sleeves, collars, and pencils
                </td>
                <td className="p-3 sm:p-4 align-top bg-picture-band">
                  Input through the mouth and jaw.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          You can’t discipline away a need. The right input at the right time of
          day settles a body, and the wrong one winds it up.
        </p>

        <p className="text-base sm:text-lg font-bold text-primary leading-relaxed">
          This toolkit shows you which is which, and exactly when to give it.
        </p>

        <div className="text-center pt-3 flex flex-col items-center">
          <CtaButton onClick={handleCheckout} className="w-full sm:w-auto" />
        </div>
      </section>

      <GoldDivider />

      {/* SECTION 5: THE KID BOARDS — teal band */}
      <SectionKidBoards
        onCheckout={handleCheckout}
        imageSrc={IMG_03_KID_BOARDS}
      />

      {/* TESTIMONIALS — after "Print them big", before "What changes at your house" */}
      <SectionTestimonials />

      {/* SECTION 6: BEFORE AND AFTER */}
      <SectionBeforeAfter onCheckout={handleCheckout} />

      {/* SECTION 8: INSIDE THE BOOK — teal band */}
      <section className="bg-picture-band py-12 sm:py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug">
              A plan for every hard part of your day.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
              80 pages, no fluff. Open to the part of the day that’s wearing you
              down and start there.
            </p>
          </div>

          <div className="py-4">
            <img
              src={IMG_05_INSIDE_BOOK}
              alt="Inside the Sensory Seeker Survival Toolkit book pages"
              className="w-full h-auto object-contain mx-auto max-w-3xl toolkit-lift"
            />
          </div>

          <ul className="space-y-3 max-w-2xl mx-auto text-base sm:text-lg text-foreground/90 pl-2">
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Start here: Your Child’s Sensory Snapshot.
                </strong>{" "}
                A checklist that tells you which module to open first.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 1: What Their Body Is Asking For.
                </strong>{" "}
                What the crashing, stomping, and leaning mean.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 2: Deep Pressure.
                </strong>{" "}
                Firm hugs, the pillow sandwich, and the steamroller, always
                child-led.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 3: Spinning, Swinging, and Hanging.
                </strong>{" "}
                Movement that helps, and when to stop.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 4: Out in the World.
                </strong>{" "}
                What to do before you walk into the store or restaurant.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 5: After-School Decompression.
                </strong>{" "}
                The first thirty minutes home.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 6: The Mouth.
                </strong>{" "}
                Why they chew everything, and what to give them.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent shrink-0 mt-1">◆</span>
              <span>
                <strong className="text-primary font-semibold">
                  Module 7: Bedtime.
                </strong>{" "}
                The order that helps their body settle for sleep.
              </span>
            </li>
          </ul>

          {/* Your first win — highlighted box with gold border */}
          <div className="max-w-2xl mx-auto border-2 border-accent bg-white/80 rounded-xl shadow-md p-6 sm:p-8 space-y-2 mt-2">
            <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold">
              Your first win.
            </h3>
            <p className="text-base text-foreground/90 leading-relaxed">
              Tonight, take the Sensory Snapshot and know exactly which part of
              the toolkit to open first. Tomorrow after school, try the
              first-thirty-minutes plan in Module 5 and see how the evening
              changes.
            </p>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* WHO IT'S FOR — moved to sit directly before Everything you get */}
      <SectionWhoItsFor />

      {/* SECTION 9: EVERYTHING YOU GET — navy band (printables image moved here) */}
      <SectionEverythingYouGet
        onCheckout={handleCheckout}
        imageSrc={IMG_04_PRINTABLES}
      />

      {/* NEW SECTION: HAVE A CHILD WITH ADHD TOO? */}
      <SectionAdhdToo onCheckout={handleCheckout} />

      {/* SECTION 11: QUESTIONS */}
      <SectionQuestions />

      {/* SECTION 12: LAST CALL — navy band */}
      <SectionLastCall onCheckout={handleCheckout} />

      {/* FOOTER */}
      <footer className="py-10 px-6 border-t border-accent/25 bg-background text-center text-xs text-foreground/70 space-y-3">
        <p className="max-w-3xl mx-auto leading-relaxed">
          This toolkit is for educational purposes only and is not a substitute
          for medical advice, diagnosis, or treatment. Always consult your
          child’s healthcare provider with questions about their development. ©
          Modern Mom University. Follow @modernmomuniversity.
        </p>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR */}
      {showSticky && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 p-2 bg-background/95 backdrop-blur-md border-t border-accent/30 z-50 flex flex-col items-center shadow-lg">
          <CtaButton
            onClick={handleCheckout}
            anchor={false}
            className="w-full"
            style={{
              height: "auto",
              padding: "0.55rem 1.5rem",
              fontSize: "16px",
            }}
          />
        </div>
      )}
    </div>
  );
}
