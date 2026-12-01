import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Brand + product assets
const LOGO_URL =
  "https://vibe.filesafe.space/1781129704271182437/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png";
const TOOLKIT_FANNED_COVER =
  "https://vibe.filesafe.space/1796128511739450328/attachments/e174d6e8-ddcb-4f7a-b648-4ac7a7532e6c.png";
const SCHOOL_PACK_BUNDLE_IMAGE =
  "https://vibe.filesafe.space/1796128511739450328/attachments/f81c49af-1726-43ef-a092-dd51d9c569f2.png";

const TOOLKIT_CHECKOUT = "https://go.modernmomuniversity.com/sensory-checkout";
const SCHOOL_PACK_CHECKOUT =
  "https://go.modernmomuniversity.com/sensory-and-school-pack-page";

const GoldDiamond = () => (
  <span className="inline-block text-accent shrink-0 text-sm leading-none select-none">
    ◆
  </span>
);

const GoldRule = ({ className = "" }: { className?: string }) => (
  <div className={`w-12 h-0.5 bg-accent ${className}`} />
);

const toolkitIncludes = [
  "The 80-page guide, written by an OT and mom",
  "5 kid picture boards: My Sensory Menu, My Body Feels, My Sensory Day, My Bedtime Routine and My Regulation Station",
  "Heavy-work and movement ideas for real family life",
  "After-school and bedtime routines that work",
];

const schoolPackIncludes = [
  "3 kid picture boards: My Classroom Breaks, Ready to Learn? and My Break Cards",
  "A ready-to-send teacher letter and email",
  "An “All About Me” page for every teacher and aide",
  "A School-to-Home Note for hard days",
  "Conversation starters for your next school meeting",
  "A note for coaches and activity leaders",
];

const Confetti = () => (
  <>
    <span
      className="absolute left-[8%] top-6 text-confetti-coral text-xl"
      aria-hidden
    >
      ✦
    </span>
    <span
      className="absolute right-[12%] top-2 text-confetti-teal text-lg"
      aria-hidden
    >
      ★
    </span>
    <span
      className="absolute left-[22%] top-16 text-confetti-yellow text-base"
      aria-hidden
    >
      •
    </span>
    <span
      className="absolute right-[28%] top-20 text-confetti-purple text-xl"
      aria-hidden
    >
      ✦
    </span>
    <span
      className="absolute left-[42%] -top-1 text-confetti-teal text-sm"
      aria-hidden
    >
      ★
    </span>
    <span
      className="absolute right-[6%] top-24 text-confetti-coral text-base"
      aria-hidden
    >
      •
    </span>
    <span
      className="absolute left-[62%] top-4 text-confetti-yellow text-lg"
      aria-hidden
    >
      ★
    </span>
  </>
);

const BulletList = ({
  items,
  dark = false,
}: {
  items: string[];
  dark?: boolean;
}) => (
  <ul className="space-y-3">
    {items.map((item, idx) => (
      <li
        key={idx}
        className="grid grid-cols-[1.25rem_1fr] gap-2.5 items-start"
      >
        <span className="pt-[0.1rem]">
          <GoldDiamond />
        </span>
        <span
          className={`text-sm leading-snug font-medium ${
            dark ? "text-primary-foreground/90" : "text-ink"
          }`}
        >
          {item}
        </span>
      </li>
    ))}
  </ul>
);

export default function Choose() {
  const navigate = useNavigate();

  const openCheckout = (url: string) =>
    window.open(url, "_blank", "noopener,noreferrer");

  return (
    <div className="min-h-screen bg-sunny-blue text-foreground font-sans selection:bg-accent/20">
      {/* BRAND HEADER */}
      <header className="pt-8 pb-4 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary/60 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <img
            src={LOGO_URL}
            alt="Modern Mom University"
            className="h-10 md:h-14 object-contain drop-shadow-sm"
          />
          <span className="w-10 md:w-16" aria-hidden />
        </div>
      </header>

      {/* PAGE INTRO — sunny blue band */}
      <section className="px-6 pb-10 md:pb-14 text-center relative overflow-hidden">
        <Confetti />
        <div className="max-w-3xl mx-auto space-y-5 relative pt-6">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-primary font-medium leading-tight">
            Add the School Pack for just $9?
          </h1>
          <GoldRule className="mx-auto" />
          <p className="text-base md:text-lg text-primary/80 font-light leading-relaxed">
            You&apos;re getting the full Sensory Seeker Survival Toolkit. Want
            the ready-to-send pack for your child&apos;s teacher and coach too?
          </p>

          {/* Yes/No add-on question — toolkit on the left, School Pack on the right */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-lg mx-auto pt-3 items-stretch">
            {/* NO — white, on the LEFT */}
            <div className="flex flex-col rounded-lg border border-accent/30 bg-card p-4 text-left shadow-sm">
              <span className="font-serif text-lg md:text-xl font-semibold text-primary leading-tight">
                No thanks, just the toolkit
              </span>
              <span className="mt-1 font-serif text-2xl md:text-3xl font-bold text-primary leading-none">
                $27
              </span>
              <button
                onClick={() => openCheckout(TOOLKIT_CHECKOUT)}
                className="mt-3 rounded-lg bg-bright-cta px-3 py-2.5 text-xs font-bold text-bright-cta-foreground shadow-sm transition active:scale-[0.99]"
              >
                Just the toolkit →
              </button>
            </div>
            {/* YES — navy, on the RIGHT */}
            <div className="flex flex-col rounded-lg bg-brand-navy p-4 text-left shadow-md">
              <span className="font-serif text-lg md:text-xl font-semibold text-primary-foreground leading-tight">
                Yes, add the School Pack
              </span>
              <span className="mt-1 font-serif text-2xl md:text-3xl font-bold text-primary-foreground leading-none">
                +$9
              </span>
              <button
                onClick={() => openCheckout(SCHOOL_PACK_CHECKOUT)}
                className="mt-3 rounded-lg bg-bright-cta px-3 py-2.5 text-xs font-bold text-bright-cta-foreground shadow-sm transition active:scale-[0.99]"
              >
                Yes, add it for $9 →
              </button>
              <span className="mt-2 text-[10px] sm:text-xs text-primary-foreground/80 font-medium">
                $36 total with your toolkit
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TWO CONTAINERS */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
          {/* LEFT — TOOLKIT ONLY (first on mobile and desktop) */}
          <div
            id="toolkit"
            className="flex flex-col h-full bg-card border border-accent/25 rounded-sm shadow-sm overflow-hidden scroll-mt-4"
          >
            <div className="flex items-center justify-center pt-6">
              <img
                src={TOOLKIT_FANNED_COVER}
                alt="The Sensory Seeker Survival Toolkit cover and picture boards"
                className="w-full h-auto object-contain drop-shadow-lg"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow space-y-5">
              <div className="space-y-3">
                <span className="text-xs tracking-[0.2em] uppercase text-accent font-semibold">
                  JUST THE TOOLKIT
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-primary font-medium leading-tight">
                  The Sensory Seeker Survival Toolkit
                </h2>
                <p className="text-sm md:text-base text-ink font-medium leading-relaxed">
                  The 80-page guide plus the printable pack — for home,
                  transitions, and bedtime.
                </p>
              </div>

              <BulletList items={toolkitIncludes} />

              <div className="mt-auto pt-2 space-y-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif text-4xl text-primary font-bold leading-none">
                    $27
                  </span>
                  <span className="text-base text-primary/50 line-through font-medium">
                    $39
                  </span>
                  <span className="text-xs text-accent font-semibold tracking-wide">
                    launch price
                  </span>
                </div>
                <Button
                  onClick={() => openCheckout(TOOLKIT_CHECKOUT)}
                  className="w-full h-14 bg-bright-cta hover:bg-bright-cta/90 text-bright-cta-foreground rounded-lg px-8 tracking-wide text-base font-bold shadow-md transition-transform duration-150 active:scale-[0.99]"
                >
                  Just the Toolkit · $27
                </Button>
                <p className="text-xs text-ink/70 font-medium text-center">
                  Immediate digital download • No diagnosis needed
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — SCHOOL PACK ADD-ON (second on mobile and desktop) */}
          <div
            id="toolkit-school-pack"
            className="flex flex-col h-full bg-brand-navy text-primary-foreground rounded-sm shadow-lg overflow-hidden relative border border-accent/40 scroll-mt-4"
          >
            <div className="absolute top-0 left-0 bg-accent text-accent-foreground px-3 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] rounded-br-sm z-10">
              Best for school-age kids
            </div>
            <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-3 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] rounded-bl-sm z-10">
              Add-on
            </div>
            <div className="flex items-center justify-center pt-12">
              <img
                src={SCHOOL_PACK_BUNDLE_IMAGE}
                alt="The School Pack classroom breaks board and printables for your child's teacher and coach"
                className="w-full h-auto object-contain drop-shadow-lg"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow space-y-5">
              <div className="space-y-3">
                <span className="text-xs tracking-[0.2em] uppercase text-accent font-semibold">
                  THE SCHOOL PACK
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-medium leading-tight">
                  Add the School Pack for just $9
                </h2>
                <p className="text-sm md:text-base text-primary-foreground/90 font-normal leading-relaxed">
                  11 pages for your child&apos;s teacher and coach. Hand it over
                  this week.
                </p>
              </div>

              <BulletList items={schoolPackIncludes} dark />

              <div className="mt-auto pt-2 space-y-4">
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-4xl font-bold leading-none">
                    +$9
                  </span>
                  <span className="text-xs text-primary-foreground/85 font-medium tracking-wide">
                    Your total with the toolkit: $36
                  </span>
                </div>
                <Button
                  onClick={() => openCheckout(SCHOOL_PACK_CHECKOUT)}
                  className="w-full h-14 bg-bright-cta hover:bg-bright-cta/90 text-bright-cta-foreground rounded-lg px-8 tracking-wide text-base font-bold shadow-lg transition-transform duration-150 active:scale-[0.99]"
                >
                  Yes, Add the School Pack for $9
                </Button>
                <p className="text-xs text-primary-foreground/85 font-medium text-center">
                  Immediate digital download • No diagnosis needed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 border-t border-accent/30 bg-sunny-blue text-center text-xs text-ink font-medium space-y-3">
        <p className="font-serif text-base text-primary font-medium">
          Modern Mom University
        </p>
        <p>
          © {new Date().getFullYear()} Modern Mom University. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}
