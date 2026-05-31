import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  CalendarDays,
  Calculator,
  Check,
  ChevronRight,
  CirclePlay,
  Clock3,
  Eye,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Layers3,
  ListChecks,
  MessageCircleMore,
  MessagesSquare,
  Radio,
  Route,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { ButtonLink, Footer, Navbar } from "@/components/site-shell";

const painPoints = [
  {
    icon: Route,
    title: "Pas de méthode claire",
    copy: "Beaucoup d’élèves commencent l’année sans savoir quoi travailler ni dans quel ordre avancer.",
  },
  {
    icon: Layers3,
    title: "Des lacunes qui s’accumulent",
    copy: "Une notion mal comprise suffit pour rendre les chapitres suivants beaucoup plus difficiles.",
  },
  {
    icon: WalletCards,
    title: "Des cours particuliers coûteux",
    copy: "Un suivi régulier en plusieurs matières devient vite difficile à financer sur toute l’année.",
  },
  {
    icon: Eye,
    title: "Peu de visibilité pour les parents",
    copy: "Les parents n’ont pas toujours une vision claire du rythme et des efforts de leur enfant.",
  },
];

const programBenefits = [
  { icon: BookOpenCheck, label: "Cours structurés" },
  { icon: ListChecks, label: "Exercices progressifs" },
  { icon: FileCheck2, label: "Corrigés détaillés" },
  { icon: Radio, label: "Lives chaque semaine" },
  { icon: CirclePlay, label: "Replays disponibles" },
  { icon: MessageCircleMore, label: "Suivi régulier" },
];

const weeklyRhythm = [
  {
    icon: Radio,
    title: "Live de la semaine",
    copy: "Comprendre les notions clés",
    badge: "En direct",
  },
  {
    icon: ListChecks,
    title: "Exercices progressifs",
    copy: "T’entraîner avec méthode",
    badge: "À ton rythme",
  },
  {
    icon: CirclePlay,
    title: "Corrigés et replay",
    copy: "Revoir les points difficiles",
    badge: "Disponibles",
  },
];

const subjects = [
  {
    icon: Calculator,
    title: "Maths",
    copy: "Construis des bases solides, maîtrise les notions importantes et avance avec méthode dès la rentrée.",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    icon: FlaskConical,
    title: "Physique-Chimie",
    copy: "Comprends les concepts essentiels et entraîne-toi progressivement avec des corrigés détaillés.",
    accent: "bg-indigo-50 text-indigo-600",
  },
];

const steps = [
  {
    icon: UsersRound,
    title: "Rejoins la liste d’attente",
    copy: "Indique ta filière et les matières qui t’intéressent.",
  },
  {
    icon: MessagesSquare,
    title: "On te contacte sur WhatsApp",
    copy: "Tu reçois les informations pratiques pour la suite.",
  },
  {
    icon: BadgeCheck,
    title: "Choisis ton offre",
    copy: "Sélectionne la formule adaptée à tes objectifs.",
  },
  {
    icon: Banknote,
    title: "Confirme ton inscription",
    copy: "Le paiement se fait plus tard par virement bancaire.",
  },
  {
    icon: GraduationCap,
    title: "Démarre en septembre",
    copy: "Tu rejoins la première cohorte TOUT EN UN.",
  },
];

const faqs = [
  {
    question: "Est-ce que le programme est pour SVT et Sciences Physiques ?",
    answer:
      "Oui. TOUT EN UN s’adresse aux élèves Bac SVT et Bac Sciences Physiques-Chimie.",
  },
  {
    question: "Est-ce que le contenu est différent selon la filière ?",
    answer:
      "Non. Le contenu et l’accompagnement sont les mêmes pour les deux filières. Ta filière nous aide simplement à mieux connaître ton profil.",
  },
  {
    question: "Comment se fait le paiement ?",
    answer:
      "Le paiement ne se fait pas sur le site. Après ton inscription, les modalités de virement bancaire et la confirmation seront communiquées via WhatsApp.",
  },
  {
    question: "Quand commence le programme ?",
    answer:
      "La première cohorte commencera en septembre. Le lancement et les confirmations d’inscription sont prévus fin août.",
  },
  {
    question: "Est-ce que je peux choisir une seule matière ?",
    answer:
      "Oui. Tu peux choisir les Maths, la Physique-Chimie ou le pack complet Maths + Physique-Chimie.",
  },
  {
    question: "Comment rejoindre la première cohorte ?",
    answer:
      "Rejoins la liste d’attente et renseigne ton profil. Nous te contacterons ensuite sur WhatsApp pour finaliser ton choix.",
  },
];

const sectionClass = "mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-x-0 top-0 h-[580px] bg-gradient-to-b from-blue-50/80 to-white" />
          <div className={`${sectionClass} relative py-16 sm:py-20 lg:py-24`}>
            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-2 text-xs font-extrabold tracking-[0.13em] text-[#2563EB] uppercase shadow-sm">
                  <Sparkles aria-hidden="true" size={14} />
                  Première cohorte · Septembre
                </div>
                <h1 className="mt-7 max-w-3xl font-display text-[2.65rem] leading-[1.08] font-extrabold tracking-[-0.055em] text-[#0B1F45] sm:text-6xl lg:text-[4.25rem]">
                  Réussis ta rentrée Bac en{" "}
                  <span className="text-[#2563EB]">Maths</span> et{" "}
                  <span className="text-[#2563EB]">Physique-Chimie</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                  Un accompagnement structuré pour les élèves de Bac Sciences
                  Physiques-Chimie et SVT : cours clairs, exercices corrigés,
                  lives hebdomadaires et suivi sérieux dès septembre.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/waitlist">
                    Rejoindre la liste d’attente
                    <ArrowRight aria-hidden="true" size={17} />
                  </ButtonLink>
                  <ButtonLink href="#prix" variant="secondary">
                    Voir les offres
                    <ChevronRight aria-hidden="true" size={17} />
                  </ButtonLink>
                </div>
                <p className="mt-6 flex items-start gap-2 text-sm font-semibold leading-6 text-slate-600">
                  <Clock3
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#2563EB]"
                    size={17}
                  />
                  Lancement prévu fin août — places limitées pour la première
                  cohorte.
                </p>
              </div>

              <div className="soft-glow hero-grid relative mx-auto w-full min-w-0 max-w-[560px] rounded-[28px] border border-blue-100 p-4 shadow-[0_30px_80px_rgba(15,23,42,0.14)] sm:p-6">
                <div className="rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-lg shadow-blue-900/5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold tracking-[0.16em] text-[#2563EB] uppercase">
                        Ton plan de rentrée
                      </p>
                      <p className="mt-2 font-display text-xl font-extrabold text-[#0B1F45]">
                        Chaque semaine, tu sais quoi faire.
                      </p>
                    </div>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                      <CalendarDays aria-hidden="true" size={21} />
                    </span>
                  </div>

                  <div className="mt-7 space-y-3">
                    {weeklyRhythm.map(({ badge, copy, icon: Icon, title }) => (
                      <div
                        className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5"
                        key={title}
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-sm">
                          <Icon aria-hidden="true" size={18} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#0B1F45]">
                            {title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">{copy}</p>
                        </div>
                        <span className="hidden rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#2563EB] sm:inline">
                          {badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#0B1F45] p-4 text-white">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200">
                      <MessageCircleMore aria-hidden="true" size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-blue-200">
                        Un accompagnement humain
                      </p>
                      <p className="mt-1 text-sm font-extrabold">
                        Suivi régulier via WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-3 -bottom-5 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-xl shadow-slate-900/10 sm:-right-6">
                  <p className="flex items-center gap-2 text-xs font-bold text-[#0B1F45]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="text-emerald-500"
                      size={17}
                    />
                    2 matières · 1 méthode
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F7FA] py-16 sm:py-20 lg:py-24">
          <div className={sectionClass}>
            <div className="max-w-2xl">
              <p className="section-kicker">Le constat</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] text-[#0B1F45] sm:text-4xl">
                Commencer l’année sans méthode, c’est prendre du retard trop
                vite.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Le Bac demande de la régularité. Sans cadre clair, les efforts
                se dispersent et les difficultés deviennent plus lourdes à
                rattraper.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {painPoints.map(({ icon: Icon, title, copy }) => (
                <article
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/5"
                  key={title}
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-[#0B1F45]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className={`${sectionClass} grid items-center gap-12 lg:grid-cols-2`}>
            <div>
              <p className="section-kicker">La solution</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] text-[#0B1F45] sm:text-4xl">
                Un cadre simple, sérieux et pensé pour avancer toute l’année.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-600">
                TOUT EN UN rassemble l’essentiel dans un programme structuré :
                Maths, Physique-Chimie, exercices progressifs, lives chaque
                semaine, replays et accompagnement régulier.
              </p>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">
                Les informations importantes sont communiquées via WhatsApp,
                simplement et clairement.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {programBenefits.map(({ icon: Icon, label }) => (
                <div
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/5"
                  key={label}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <span className="text-sm font-bold text-[#0B1F45]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F5F7FA] py-16 sm:py-20 lg:py-24" id="programme">
          <div className={sectionClass}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-kicker">Le programme</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] text-[#0B1F45] sm:text-4xl">
                Deux matières clés. Une méthode claire.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Choisis une seule matière ou combine les deux pour préparer ta
                rentrée avec un accompagnement complet.
              </p>
            </div>
            <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
              {subjects.map(({ icon: Icon, title, copy, accent }) => (
                <article
                  className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.06)] sm:p-7"
                  key={title}
                >
                  <span
                    className={`flex size-12 items-center justify-center rounded-2xl ${accent}`}
                  >
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-[#0B1F45]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
                  <ul className="mt-6 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-2">
                    {[
                      "Cours structurés",
                      "Exercices progressifs",
                      "Corrigés détaillés",
                      "Lives et replays",
                    ].map((item) => (
                      <li className="flex items-center gap-2" key={item}>
                        <Check
                          aria-hidden="true"
                          className="shrink-0 text-emerald-500"
                          size={16}
                          strokeWidth={3}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-7 max-w-3xl rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-center text-sm leading-6 font-semibold text-[#0B1F45]">
              Le programme est le même pour les élèves Bac Sciences
              Physiques-Chimie et SVT. Ta filière nous aide simplement à mieux
              connaître ton profil.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24" id="prix">
          <div className={sectionClass}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-kicker">Les offres</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] text-[#0B1F45] sm:text-4xl">
                Des tarifs clairs pour démarrer sereinement.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Profite du tarif de lancement pour rejoindre la première cohorte
                dès septembre.
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-4xl items-stretch gap-5 md:grid-cols-2">
              <article className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-extrabold tracking-[0.15em] text-slate-500 uppercase">
                    Une matière
                  </p>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-extrabold tracking-[0.08em] text-[#2563EB] uppercase">
                    Offre de lancement
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold text-[#0B1F45]">
                  Maths ou Physique-Chimie
                </h3>
                <p className="mt-6 text-sm text-slate-500 line-through">
                  Tarif normal : 149 DH/mois
                </p>
                <p className="mt-1 flex items-end gap-1 text-[#0B1F45]">
                  <span className="font-display text-4xl font-extrabold tracking-tight">
                    99 DH
                  </span>
                  <span className="mb-1 text-sm font-semibold text-slate-500">
                    /mois
                  </span>
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Pour te concentrer sur la matière où tu veux progresser.
                </p>
                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-700">
                  {["Cours structurés", "Lives et replays", "Exercices corrigés"].map(
                    (item) => (
                      <li className="flex items-center gap-2" key={item}>
                        <Check
                          aria-hidden="true"
                          className="shrink-0 text-emerald-500"
                          size={15}
                          strokeWidth={3}
                        />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </article>

              <article className="relative rounded-[22px] border-2 border-[#2563EB] bg-[#0B1F45] p-6 text-white shadow-[0_22px_48px_rgba(11,31,69,0.22)] md:-my-3 md:py-9">
                <span className="absolute -top-3 left-6 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-extrabold tracking-[0.12em] text-white uppercase">
                  Recommandé
                </span>
                <p className="text-xs font-extrabold tracking-[0.15em] text-blue-200 uppercase">
                  Pack complet
                </p>
                <h3 className="mt-4 font-display text-xl font-extrabold">
                  Maths + Physique-Chimie
                </h3>
                <p className="mt-6 text-sm text-slate-300 line-through">
                  Prix normal : 250 DH/mois
                </p>
                <p className="mt-1 flex items-end gap-1">
                  <span className="font-display text-4xl font-extrabold tracking-tight">
                    198 DH
                  </span>
                  <span className="mb-1 text-sm font-semibold text-blue-200">
                    /mois
                  </span>
                </p>
                <p className="mt-2 text-xs font-bold text-blue-200">
                  Soit 99 DH/mois par matière au lancement
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-200">
                  Pour avancer avec un cadre complet dans les deux matières.
                </p>
                <ul className="mt-6 space-y-3 border-t border-white/12 pt-5 text-sm font-semibold text-slate-100">
                  {[
                    "Les deux matières",
                    "Lives et replays",
                    "Exercices corrigés",
                  ].map((item) => (
                    <li className="flex items-center gap-2" key={item}>
                      <Check
                        aria-hidden="true"
                        className="shrink-0 text-blue-300"
                        size={15}
                        strokeWidth={3}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="mx-auto mt-9 grid max-w-5xl gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-extrabold tracking-[0.14em] text-[#2563EB] uppercase">
                  Formule 3 mois
                </p>
                <p className="mt-3 text-sm font-bold text-[#0B1F45]">
                  119 DH/mois par matière
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  1 matière : <strong>357 DH</strong> · 2 matières :{" "}
                  <strong>714 DH</strong>
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-xs font-extrabold tracking-[0.14em] text-[#2563EB] uppercase">
                  Année scolaire complète
                </p>
                <p className="mt-3 text-sm font-bold text-[#0B1F45]">
                  9 mois à 99 DH/mois par matière
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  1 matière : <strong>891 DH</strong> · 2 matières :{" "}
                  <strong>1782 DH</strong>
                </p>
              </div>
            </div>
            <div className="mx-auto mt-7 flex max-w-3xl flex-col items-center gap-4 text-center">
              <p className="text-sm leading-6 text-slate-500">
                Le paiement ne se fait pas sur le site. Les modalités seront
                confirmées via WhatsApp.
              </p>
              <ButtonLink href="/waitlist">
                Profiter du tarif de lancement
                <ArrowRight aria-hidden="true" size={17} />
              </ButtonLink>
            </div>
          </div>
        </section>

        <section className="bg-[#0B1F45] py-16 text-white sm:py-20 lg:py-24" id="fonctionnement">
          <div className={sectionClass}>
            <div className="max-w-2xl">
              <p className="section-kicker text-blue-300!">Comment ça marche</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] sm:text-4xl">
                Une inscription simple, sans paiement en ligne.
              </h2>
              <p className="mt-4 leading-7 text-slate-300">
                Tu rejoins la liste d’attente en quelques minutes. Nous organisons
                ensuite chaque étape avec toi via WhatsApp.
              </p>
            </div>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map(({ icon: Icon, title, copy }, index) => (
                <li className="relative" key={title}>
                  <div className="h-full rounded-2xl border border-white/12 bg-white/8 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-blue-400/14 text-blue-200">
                        <Icon aria-hidden="true" size={18} />
                      </span>
                      <span className="text-xs font-extrabold tracking-[0.13em] text-blue-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-base font-extrabold">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-50 py-16 sm:py-20">
          <div className={`${sectionClass} grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr]`}>
            <div className="rounded-[22px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
                  <ShieldCheck aria-hidden="true" size={30} />
                </span>
                <div>
                  <p className="text-xs font-extrabold tracking-[0.15em] text-[#2563EB] uppercase">
                    Parents informés
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0B1F45]">
                    Des étapes simples et transparentes
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-700">
                {[
                  "Confirmation d’inscription",
                  "Modalités de paiement",
                  "Rappels importants et suivi général",
                ].map((item) => (
                  <li className="flex items-center gap-2" key={item}>
                    <Check
                      aria-hidden="true"
                      className="shrink-0 text-emerald-500"
                      size={15}
                      strokeWidth={3}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="section-kicker">Pour les parents</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] text-[#0B1F45] sm:text-4xl">
                Une communication claire pour suivre les étapes importantes.
              </h2>
              <p className="mt-5 max-w-3xl leading-7 text-slate-600">
                Les parents seront informés via WhatsApp : confirmation
                d’inscription, paiement, rappels importants et suivi général.
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">
                Aucune donnée de paiement n’est demandée sur le site. Les
                modalités de virement sont confirmées directement par WhatsApp.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24" id="faq">
          <div className={`${sectionClass} grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:gap-14`}>
            <div>
              <p className="section-kicker">FAQ</p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.035em] text-[#0B1F45] sm:text-4xl">
                Les réponses avant de commencer.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Tout ce qu’il faut savoir pour rejoindre la première cohorte
                TOUT EN UN.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map(({ question, answer }) => (
                <details
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/5"
                  key={question}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-[#0B1F45] marker:hidden">
                    {question}
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563EB] transition group-open:rotate-90">
                      <ChevronRight aria-hidden="true" size={16} />
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-600">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <div className="soft-glow relative mx-auto max-w-[1200px] overflow-hidden rounded-[26px] border border-blue-100 px-6 py-12 text-center shadow-[0_22px_56px_rgba(37,99,235,0.12)] sm:px-10 sm:py-16">
            <div className="absolute -top-14 left-1/2 size-44 -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.15em] text-[#2563EB] uppercase">
                Places limitées · Première cohorte
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.04em] text-[#0B1F45] sm:text-5xl">
                Rejoins la première cohorte TOUT EN UN
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Prépare ta rentrée avec un cadre clair et indique les matières
                qui t’intéressent.
              </p>
              <ButtonLink className="mt-7" href="/waitlist">
                Rejoindre la liste d’attente
                <ArrowRight aria-hidden="true" size={17} />
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
