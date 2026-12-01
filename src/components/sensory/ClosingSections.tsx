import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { GoldDivider, CtaButton } from "./SensoryUI";

export function SectionWhoItsFor() {
  return (
    <>
      <section className="max-w-4xl mx-auto px-6 py-8 sm:py-12">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white border border-accent/30 p-6 sm:p-8 shadow-md space-y-4">
            <h3 className="font-serif text-2xl text-primary font-bold">
              This is for you if
            </h3>
            <ul className="space-y-3 text-base text-foreground/90">
              <li className="flex items-start gap-3">
                <span className="text-accent shrink-0 mt-1">◆</span>
                <span>
                  Your child is 4 to 10 and crashes, climbs, chews, stomps, or
                  can’t sit still.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent shrink-0 mt-1">◆</span>
                <span>You want a clear plan, not a list of fifty ideas.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent shrink-0 mt-1">◆</span>
                <span>
                  You’re waiting on an evaluation, already in OT, or not sure
                  where to start.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-accent/30 p-6 sm:p-8 shadow-md space-y-4">
            <h3 className="font-serif text-2xl text-primary font-bold">
              This isn’t for you if
            </h3>
            <ul className="space-y-3 text-base text-foreground/90">
              <li className="flex items-start gap-3">
                <span className="text-accent shrink-0 mt-1">◆</span>
                <span>
                  You’re looking for a diagnosis. This is education, not an
                  evaluation.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent shrink-0 mt-1">◆</span>
                <span>
                  Your child avoids input: covers their ears, hates tags, backs
                  away from touch. This toolkit is written for seekers.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <GoldDivider />
    </>
  );
}

export function SectionQuestions() {
  const faqs = [
    {
      q: "What ages is this for?",
      a: "Ages 4 to 10. The strategies can work for older kids too, and the picture boards are designed with younger children in mind.",
    },
    {
      q: "Is this a physical book?",
      a: "No. It’s an instant download: one PDF you can read on your phone and print at home.",
    },
    {
      q: "Can I read it on my phone?",
      a: "Yes. The contents page is clickable, so you can jump straight to any module or printable.",
    },
    {
      q: "Do I need special equipment?",
      a: "No. Most activities use things you already have: pillows, blankets, a ball, snacks, and a wall.",
    },
    {
      q: "How do I print the boards big?",
      a: "Ask any print shop to print pages 73 and 74 at 18x24, pick “fit to page,” and add lamination.",
    },
    {
      q: "My child has ADHD. How do I know if they’re a sensory seeker?",
      a: "Start with the Sensory Snapshot at the front of the toolkit. It walks you through what to look for and tells you where to begin.",
    },
    {
      q: "Is this therapy? Does it replace OT?",
      a: "No. This is education from an OT and mom, not a diagnosis or treatment. The toolkit includes a section on when to get an evaluation.",
    },
    {
      q: "Is there anything for my child’s teacher?",
      a: "Yes. You can add The School Pack at checkout for $9. It has a letter for the teacher, an All About Me page, and a classroom breaks picture board.",
    },
  ];

  return (
    <>
      <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
        <div className="text-center">
          <h2 className="font-serif text-3xl sm:text-5xl text-primary font-bold leading-snug">
            Questions moms ask.
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-2">
          {faqs.map((item, idx) => (
            <AccordionItem
              key={idx}
              value={`q-${idx}`}
              className="bg-white border border-accent/25 px-4 rounded-lg shadow-sm"
            >
              <AccordionTrigger className="text-left font-serif text-lg sm:text-xl text-primary font-semibold hover:no-underline py-4">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-4">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <GoldDivider />
    </>
  );
}

export function SectionLastCall({ onCheckout }: { onCheckout: () => void }) {
  return (
    <section className="bg-navy-band py-14 sm:py-20 px-6">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold leading-snug">
          Tonight can be the last night you go to bed guessing.
        </h2>

        <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl mx-auto">
          Download it in the next two minutes. Read the first section while the
          kids are in the bath. Try your first strategy tomorrow after school.
        </p>

        <p className="font-serif text-2xl sm:text-3xl text-white font-bold">
          See the child behind the behavior.
        </p>

        <div className="space-y-3 pt-2 flex flex-col items-center">
          <CtaButton onClick={onCheckout} className="w-full sm:w-auto" />

          <p className="text-xs sm:text-sm text-white/70 italic max-w-xl mx-auto pt-2">
            P.S. The two picture boards alone are worth it. Print them big, hang
            them up, and watch your child start pointing to what their body
            needs.
          </p>
        </div>
      </div>
    </section>
  );
}
