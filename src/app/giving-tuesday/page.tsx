import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import GiveButton from "@/components/GiveButton";
import { GIVING_TUESDAY as PARTNER, SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "GivingTuesday — Following the Leader",
  description:
    "A GivingTuesday note from Dr. Joe Pettigrew: please consider giving just $14 today, about five cents for each Morning With Jesus devotional.",
};

export default function GivingTuesdayPage() {
  return (
    <>
      <PageHero eyebrow={PARTNER.eyebrow} title={PARTNER.title} intro={PARTNER.lead} />

      {/* A note from Joe — his actual GivingTuesday letter, in his voice. */}
      <section className="bg-cream-2/50 py-14 sm:py-16">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-2xl border border-hair bg-paper p-8 shadow-sm sm:p-10">
              <p className="eyebrow text-center text-gold">{PARTNER.letter.eyebrow}</p>
              <p className="mt-6 text-lg leading-relaxed text-body">{PARTNER.letter.greeting}</p>
              <div className="mt-4 space-y-4">
                {PARTNER.letter.body.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-body">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-4 space-y-4">
                {PARTNER.letter.closing.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-body">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-5 font-display text-xl italic text-dawn-deep">{PARTNER.letter.signoff}</p>
              <div className="mt-8 text-center">
                <GiveButton
                  frequency="One-time"
                  amount="$14"
                  ariaLabel="Give a one-time gift of $14"
                  className="inline-flex items-center gap-2 rounded-full bg-dawn-deep px-8 py-3.5 text-[0.98rem] font-semibold text-white shadow-lg shadow-dawn-deep/25 transition-colors hover:bg-ink"
                >
                  Give $14 today
                  <span aria-hidden>→</span>
                </GiveButton>
                <p className="mt-4">
                  <GiveButton
                    frequency="One-time"
                    ariaLabel="Give a different amount"
                    className="text-sm font-semibold text-ink underline decoration-gold/60 underline-offset-4 hover:text-dawn-deep"
                  >
                    Give a different amount
                  </GiveButton>
                </p>
              </div>
              <p className="mt-8 border-t border-hair pt-5 text-center text-sm leading-relaxed text-muted">
                Rather mail a check? Make it payable to {PARTNER.give.mail.payee} and send it to{" "}
                {SITE.address.line}, {SITE.address.city}, {SITE.address.state} {SITE.address.zip}.
                <br />
                Following The Leader is a 501(c)(3) nonprofit ministry. Contributions are
                tax-deductible to the extent permitted by law.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
