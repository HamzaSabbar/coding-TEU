import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

type ButtonLinkProps = {
  children: React.ReactNode;
  className?: string;
  href: string;
  variant?: "primary" | "secondary";
};

const buttonVariants = {
  primary:
    "bg-[#2563EB] text-white shadow-[0_12px_24px_rgba(37,99,235,0.24)] hover:bg-[#1D4ED8]",
  secondary:
    "border border-[#CBD5E1] bg-white text-[#0B1F45] hover:border-[#93C5FD] hover:bg-[#EFF6FF]",
};

export function ButtonLink({
  children,
  className = "",
  href,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-200 focus-visible:outline-2 ${buttonVariants[variant]} ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      aria-label="TOUT EN UN - Accueil"
      className="inline-flex items-center gap-2.5"
      href="/"
    >
      <span
        className={`flex size-10 items-center justify-center rounded-xl ${
          inverted ? "bg-white/12 text-white" : "bg-[#EFF6FF] text-[#2563EB]"
        }`}
      >
        <GraduationCap aria-hidden="true" size={21} strokeWidth={2.5} />
      </span>
      <span
        className={`font-display text-base font-extrabold tracking-[0.12em] ${
          inverted ? "text-white" : "text-[#0B1F45]"
        }`}
      >
        TOUT EN UN
      </span>
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Logo />
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 md:flex"
        >
          {[
            ["Programme", "#programme"],
            ["Prix", "#prix"],
            ["Comment ça marche", "#fonctionnement"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <Link
              className="text-sm font-semibold text-slate-600 transition hover:text-[#2563EB]"
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <ButtonLink href="/waitlist">
            Rejoindre la liste d’attente
            <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
        </div>
        <div className="sm:hidden">
          <ButtonLink className="px-3.5" href="/waitlist">
            Liste d’attente
            <ArrowRight aria-hidden="true" size={15} />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#071632] py-10 text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-5 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="max-w-md">
          <Logo inverted />
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Un accompagnement structuré en Maths et Physique-Chimie pour
            préparer ta rentrée Bac.
          </p>
        </div>
        <nav
          aria-label="Navigation secondaire"
          className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"
        >
          <Link className="transition hover:text-white" href="/#programme">
            Programme
          </Link>
          <Link className="transition hover:text-white" href="/#prix">
            Prix
          </Link>
          <Link className="transition hover:text-white" href="/#faq">
            FAQ
          </Link>
          <Link className="text-blue-300 transition hover:text-white" href="/waitlist">
            Liste d’attente
          </Link>
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-[1200px] border-t border-white/10 px-5 pt-6 text-xs text-slate-500 sm:px-6 lg:px-8">
        © TOUT EN UN. Tous droits réservés.
      </div>
    </footer>
  );
}
