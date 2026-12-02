import { Link } from "@tanstack/react-router";
import { ArrowRight, PencilLine } from "lucide-react";
import type { ReactNode } from "react";

import type { EditableField } from "@/content/site";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-16", className)}>
      {children}
    </div>
  );
}

const buttonBase =
  "group inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3 text-[0.8125rem] font-bold uppercase tracking-[0.1em] transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

export const buttonPrimary = cn(buttonBase, "bg-brand text-snow hover:bg-brand-deep");
export const buttonOutline = cn(
  buttonBase,
  "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
);
export const buttonLight = cn(buttonBase, "bg-snow text-ink hover:bg-ink hover:text-snow");
export const buttonOnDark = cn(
  buttonBase,
  "border border-snow/30 text-snow hover:border-snow hover:bg-snow hover:text-ink",
);

export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
    />
  );
}

export const textLink =
  "group inline-flex items-center gap-2 border-b border-current pb-1 text-[0.8125rem] font-bold uppercase tracking-[0.1em] transition-colors hover:text-brand";

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-3 text-[0.6875rem] font-bold uppercase leading-relaxed tracking-[0.2em]",
        tone === "light" ? "text-brand-deep" : "text-snow/70",
      )}
    >
      <span aria-hidden className="mt-[0.55em] h-px w-8 shrink-0 bg-brand" />
      <span className="min-w-0">{children}</span>
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-5 text-[clamp(1.75rem,5.4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em]",
          tone === "light" ? "text-ink" : "text-snow",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-mute" : "text-snow/70",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Заметная заглушка для данных, которые заказчик впишет после проверки. */
export function Placeholder({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      title="Заглушка — заменить на подтверждённые данные"
      className={cn(
        "inline-flex max-w-full items-center gap-2 border border-dashed px-2.5 py-1 text-[0.9375rem] font-semibold leading-snug",
        tone === "light" ? "border-ink/35 bg-snow/70 text-ink/80" : "border-snow/35 text-snow/85",
        className,
      )}
    >
      <PencilLine aria-hidden className="size-3.5 shrink-0 text-brand" />
      <span className="min-w-0">{children}</span>
    </span>
  );
}

export function FieldValue({
  field,
  tone = "light",
  className,
}: {
  field: EditableField;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (field.value) return <span className={className}>{field.value}</span>;
  return <Placeholder tone={tone}>{field.placeholder}</Placeholder>;
}

/** Короткая пометка для заказчика рядом с заготовками. */
export function EditorNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex max-w-2xl items-start gap-3 border-l-2 border-brand bg-paper px-4 py-3 text-sm leading-relaxed text-mute",
        className,
      )}
    >
      <PencilLine aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
      <span className="min-w-0">{children}</span>
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 bg-paper">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-80 lg:block">
        <span className="absolute -right-16 top-0 h-full w-40 -skew-x-12 bg-brand" />
        <span className="absolute right-32 top-0 h-full w-2.5 -skew-x-12 bg-ink" />
      </div>
      <Container className="relative py-14 sm:py-20 lg:py-28">
        <div className="animate-rise lg:max-w-[62%]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[clamp(1.875rem,7vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-xl">{lead}</p>
        </div>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-brand-deep text-snow">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 md:block">
        <span className="absolute -right-24 top-0 h-full w-72 -skew-x-12 bg-brand" />
      </div>
      <Container className="relative flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between lg:py-20">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">Заявка</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.75rem,5.4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em]">
            Обсудим охрану вашего объекта
          </h2>
          <p className="mt-4 text-base leading-relaxed text-snow/80 sm:text-lg">
            Расскажите о задаче — подготовим индивидуальное решение.
          </p>
        </div>
        <Link to="/contacts" hash="request" className={cn(buttonLight, "w-full shrink-0 md:w-auto")}>
          Оставить заявку
          <ButtonArrow />
        </Link>
      </Container>
    </section>
  );
}
