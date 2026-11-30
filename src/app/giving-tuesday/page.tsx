import type { Metadata } from "next";
import PartnerForm from "@/components/PartnerForm";

// GivingTuesday landing — the destination of Joe's "Click Here To Give Today"
// email button. Readers have just read his letter in the email, so this page
// is only the give form (the same one the partner-page popup opens), already
// set to a one-time $14 gift. No letter, no hero, nothing to scroll past.
export const metadata: Metadata = {
  title: "GivingTuesday — Following the Leader",
  description:
    "Please consider giving just $14 today to Morning With Jesus — about five cents for each morning devotional.",
};

export default function GivingTuesdayPage() {
  return (
    <section className="bg-ink px-4 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-cream shadow-2xl">
        <div className="px-6 pt-8 text-center sm:px-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold">
            GivingTuesday
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Give $14 today
          </h1>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-body">
            About five cents for each Morning With Jesus devotional. Any gift is appreciated.
          </p>
        </div>
        <div className="px-6 pb-8 pt-6 sm:px-8">
          <PartnerForm
            bare
            oneTimeOnly
            initialAmount="$14"
            initialFrequency="One-time"
            presets={["$14", "$25", "$50", "$100"]}
          />
        </div>
      </div>
    </section>
  );
}
