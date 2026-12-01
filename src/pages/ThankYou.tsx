import { useNavigate } from "react-router-dom";
import { GoldDivider } from "@/components/sensory/SensoryUI";

const DOWNLOAD_URL =
  "https://drive.google.com/file/d/1G51_DFIQ0UtgYTzy_PnrZhDl9WzMfApr/view?usp=drivesdk";

const EMBLEM_URL =
  "https://vibe.filesafe.space/1796128511739450328/attachments/bb737662-7542-41b7-8b82-738ffcdb882b.png";

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20 pb-16 md:pb-0">
      {/* Top band — same pale teal as the rest of the site */}
      <section className="bg-picture-band pt-8 pb-12 sm:pb-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Emblem */}
          <div className="flex justify-center pb-5 sm:pb-7">
            <img
              src={EMBLEM_URL}
              alt="Modern Mom University Emblem"
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
            />
          </div>

          {/* Gold kicker */}
          <span className="text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-accent font-semibold block mb-3">
            Your order is confirmed
          </span>

          {/* Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-bold leading-[1.15] tracking-tight">
            Thank You for Your Order!
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg md:text-xl text-foreground/90 leading-relaxed max-w-xl mx-auto mt-4">
            Your order has been successfully processed. You can download your
            toolkit below.
          </p>
        </div>
      </section>

      <GoldDivider />

      {/* Main download card */}
      <section className="max-w-2xl mx-auto px-6 py-8 sm:py-12">
        <div className="bg-white border border-accent/30 rounded-2xl shadow-lg p-6 sm:p-10 space-y-6 text-center">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl text-primary font-bold leading-snug">
              The Sensory Seeker Survival Toolkit
            </h2>
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed">
              Your complete toolkit is ready to access.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta"
              style={{ textDecoration: "none" }}
            >
              Download The Sensory Seeker Survival Toolkit (PDF)
            </a>
            <p className="text-xs sm:text-sm text-foreground/70 mt-3 max-w-md">
              Opens in a new tab. Your file is ready to download right away.
            </p>
          </div>
        </div>
      </section>

      {/* Order bump notice */}
      <section className="max-w-2xl mx-auto px-6 pb-6">
        <div
          className="rounded-xl p-5 sm:p-7 space-y-3 border-l-4"
          style={{
            backgroundColor: "hsl(var(--picture-band))",
            borderColor: "hsl(var(--accent))",
          }}
        >
          <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold leading-snug">
            Did you add the ADHD Survival Toolkit?
          </h3>
          <p className="text-base text-foreground/90 leading-relaxed">
            If you selected the $17 ADHD Survival Toolkit add-on at checkout,
            your digital files and guides have been sent directly to your email
            inbox. Please check your inbox (and spam/promotions folder) for your
            download access.
          </p>

          {/* Under the body text: responsive ADHD Fan image */}
          <div className="pt-4 flex justify-center">
            {/* Phone screens under 768px */}
            <img
              src="https://vibe.filesafe.space/1796128511739450328/attachments/c7298a2a-fd58-4279-8c0f-d6212d5afc1e.png"
              alt="ADHD Survival Toolkit Printables"
              className="block md:hidden w-full h-auto object-contain"
            />
            {/* Larger screens 768px and up */}
            <img
              src="https://vibe.filesafe.space/1796128511739450328/attachments/225b5a6f-b3d3-4a47-bbcb-d94b67dd9db0.png"
              alt="ADHD Survival Toolkit - 7 Kid Printables"
              className="hidden md:block w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Highlighted spam-folder note */}
      <section className="max-w-2xl mx-auto px-6 pb-6">
        <div
          className="rounded-xl p-5 sm:p-6 flex items-start gap-4 border-2"
          style={{
            backgroundColor: "hsl(var(--accent) / 0.12)",
            borderColor: "hsl(var(--accent))",
          }}
        >
          <span
            className="flex-shrink-0 mt-0.5 flex items-center justify-center w-9 h-9 rounded-full"
            style={{ backgroundColor: "hsl(var(--accent))" }}
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <path d="M3 7l9 6 9-6" />
              <rect x="3" y="5" width="18" height="14" rx="2" />
            </svg>
          </span>
          <div className="space-y-1">
            <p className="font-sans font-bold text-primary text-base sm:text-lg leading-snug">
              Didn't get the email?
            </p>
            <p className="text-sm sm:text-base text-foreground font-medium leading-relaxed">
              Please check your spam or junk folder. If it landed there, mark it
              as “not spam” so future messages come straight through.
            </p>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Support note */}
      <section className="max-w-2xl mx-auto px-6 pb-12 sm:pb-16 text-center">
        <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
          Need help with your download? Feel free to contact our support team.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-5 font-sans font-semibold text-primary underline underline-offset-4 decoration-accent/60 hover:decoration-accent transition-colors"
        >
          Back to Modern Mom University
        </button>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-accent/25 bg-background text-center text-xs text-foreground/70 space-y-3">
        <p className="max-w-3xl mx-auto leading-relaxed">
          This toolkit is for educational purposes only and is not a substitute
          for medical advice, diagnosis, or treatment. Always consult your
          child's healthcare provider with questions about their development. ©
          Modern Mom University. Follow @modernmomuniversity.
        </p>
      </footer>
    </div>
  );
}
