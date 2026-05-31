import {
  BadgeCheck,
  Check,
  MessageCircleMore,
  ShieldCheck,
} from "lucide-react";
import { Footer, Navbar } from "@/components/site-shell";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";

export default function WaitlistPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#F5F7FA]">
        <section className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-blue-50/80 to-white" />
          <div className="relative mx-auto max-w-[1200px] px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
            <p className="section-kicker">TOUT EN UN · Septembre</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.05em] text-[#0B1F45] sm:text-5xl">
              Rejoins la première cohorte
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Renseigne ton profil et les matières qui t’intéressent. Notre
              équipe te contactera sur WhatsApp pour te communiquer les
              prochaines étapes.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:grid-cols-[0.72fr_1.28fr] lg:px-8 lg:py-16">
          <aside className="order-2 space-y-5 lg:order-1">
            <div className="rounded-[22px] bg-[#0B1F45] p-6 text-white shadow-[0_18px_40px_rgba(11,31,69,0.16)]">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-blue-200">
                <MessageCircleMore aria-hidden="true" size={22} />
              </span>
              <h2 className="mt-6 font-display text-xl font-extrabold">
                Et après ?
              </h2>
              <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-200">
                {[
                  "Nous recevons ta demande.",
                  "Nous te contactons sur WhatsApp.",
                  "Tu choisis l’offre adaptée à tes besoins.",
                  "Tu confirmes plus tard par virement bancaire.",
                ].map((item) => (
                  <li className="flex gap-2.5" key={item}>
                    <Check
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-blue-300"
                      size={15}
                      strokeWidth={3}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px] border border-blue-100 bg-blue-50 p-5">
              <p className="flex items-center gap-2 text-sm font-extrabold text-[#0B1F45]">
                <ShieldCheck aria-hidden="true" className="text-[#2563EB]" size={18} />
                Simple et transparent
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Aucun paiement en ligne et aucun compte à créer. Les
                informations importantes sont communiquées sur WhatsApp.
              </p>
            </div>
          </aside>

          <div className="order-1 rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_16px_36px_rgba(15,23,42,0.06)] sm:p-7 lg:order-2 lg:p-8">
            <div className="mb-8 flex items-start gap-3 border-b border-slate-200 pb-6">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <BadgeCheck aria-hidden="true" size={21} />
              </span>
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#0B1F45]">
                  Ton inscription en quelques minutes
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Tous les champs sont obligatoires sauf ton message.
                </p>
              </div>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
