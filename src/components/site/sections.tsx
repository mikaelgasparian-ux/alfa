import { FileText, MapPin } from "lucide-react";

import vehicle from "@/assets/branded-vehicle.jpg.asset.json";
import { advantages, company, contacts, directions, licenseFields } from "@/content/site";
import { cn } from "@/lib/utils";

import { LeadForm } from "./LeadForm";
import { Container, EditorNote, Eyebrow, FieldValue, Placeholder } from "./primitives";
import { Reveal } from "./Reveal";

export function VehiclePhoto({
  priority = false,
  className,
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <img
      src={vehicle.url}
      alt="Фирменный автомобиль «Альфа Охрана» с маркировкой компании"
      width={1536}
      height={681}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("object-cover", className)}
    />
  );
}

export function DirectionsList() {
  return (
    <ol className="border-t border-ink/15">
      {directions.map((direction, index) => (
        <li key={direction.number} className="border-b border-ink/15">
          <Reveal delay={index * 80}>
            <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 py-8 transition-colors duration-300 hover:bg-paper/70 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-8 sm:px-4 lg:grid-cols-[11rem_minmax(0,1fr)] lg:py-11">
              <span
                aria-hidden
                className="text-5xl font-extrabold leading-none tracking-[-0.04em] text-ink/15 tabular-nums transition-colors duration-300 group-hover:text-brand sm:text-6xl lg:text-7xl"
              >
                {direction.number}
              </span>
              <div className="min-w-0">
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-mute">
                  Направление {direction.number}
                </p>
                <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-[-0.015em] text-ink sm:text-2xl">
                  {direction.title || (
                    <Placeholder className="text-sm sm:text-lg">
                      Согласовать название и описание
                    </Placeholder>
                  )}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-mute">
                  {direction.description ||
                    "Здесь появится краткое описание направления — после утверждения перечня услуг."}
                </p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function DirectionsNote() {
  return (
    <EditorNote>
      Перечень услуг ещё не утверждён, поэтому конкретные направления не указаны. Карточки ниже —
      заготовки: заказчик заменит названия и описания после согласования.
    </EditorNote>
  );
}

export function AdvantagesGrid({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const line = dark ? "border-snow/15" : "border-ink/15";
  const [lead, ...rest] = advantages;

  return (
    <div className={cn("border-t", line)}>
      <Reveal>
        <div
          className={cn(
            "grid gap-6 border-b py-9 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-10 lg:py-12",
            line,
          )}
        >
          <p className="text-[clamp(4.5rem,16vw,9rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-brand">
            30+
          </p>
          <div className="min-w-0">
            <h3
              className={cn(
                "text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl",
                dark ? "text-snow" : "text-ink",
              )}
            >
              {lead.title}
            </h3>
            <p
              className={cn(
                "mt-3 max-w-xl text-base leading-relaxed sm:text-lg",
                dark ? "text-snow/70" : "text-mute",
              )}
            >
              {lead.text}
            </p>
          </div>
        </div>
      </Reveal>
      <ul className="grid sm:grid-cols-2">
        {rest.map((item, index) => (
          <li
            key={item.key}
            className={cn(
              "border-b py-8 sm:py-10",
              line,
              index === rest.length - 1 && rest.length % 2 === 1
                ? "sm:col-span-2"
                : index % 2 === 0
                  ? "sm:border-r sm:pr-10"
                  : "sm:pl-10",
            )}
          >
            <Reveal delay={(index % 2) * 90}>
              <p
                className={cn(
                  "text-xs font-bold tabular-nums tracking-[0.2em]",
                  dark ? "text-snow/45" : "text-ink/40",
                )}
              >
                0{index + 2}
              </p>
              <h3
                className={cn(
                  "mt-4 text-xl font-extrabold leading-snug tracking-[-0.015em] sm:text-2xl",
                  dark ? "text-snow" : "text-ink",
                )}
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  "mt-3 max-w-md text-base leading-relaxed",
                  dark ? "text-snow/70" : "text-mute",
                )}
              >
                {item.text}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LicenseBlock() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5">
        <div className="relative mx-auto flex aspect-[3/4] w-full max-w-sm flex-col items-center justify-center gap-5 border border-dashed border-ink/35 bg-paper bg-hatch p-8 text-center lg:mx-0 lg:max-w-none">
          <span aria-hidden className="absolute left-0 top-0 h-14 w-1 bg-brand" />
          <span aria-hidden className="absolute left-0 top-0 h-1 w-14 bg-brand" />
          <FileText aria-hidden className="size-10 text-ink/40" strokeWidth={1.25} />
          <div>
            <p className="text-lg font-extrabold tracking-[-0.01em] text-ink sm:text-xl">
              Место для скана лицензии
            </p>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              Изображение документа добавляется после проверки
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="lg:col-span-7" delay={100}>
        <Eyebrow>Лицензия и доверие</Eyebrow>
        <h2 className="mt-5 text-[clamp(1.75rem,5.4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-ink">
          Работаем на основании лицензии
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
          Частная охранная деятельность — лицензируемая сфера. Для клиента лицензия означает
          работу в правовом поле и понятную ответственность исполнителя.
        </p>

        <dl className="mt-9 border-t border-ink/15">
          {licenseFields.map((field) => (
            <div
              key={field.label}
              className="grid gap-2 border-b border-ink/15 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6"
            >
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">
                {field.label}
              </dt>
              <dd className="min-w-0 text-base font-semibold text-ink">
                <FieldValue field={field} />
              </dd>
            </div>
          ))}
        </dl>

        <EditorNote className="mt-7">
          Сведения о лицензии и её скан нужно добавить после проверки документа. До этого номер и
          реквизиты на сайте не указываются.
        </EditorNote>
      </Reveal>
    </div>
  );
}

export function ContactList({ className }: { className?: string }) {
  const items = [contacts.phone, contacts.email, contacts.address];
  return (
    <dl className={cn("border-t border-ink/15", className)}>
      {items.map((field) => (
        <div
          key={field.label}
          className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6"
        >
          <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">
            {field.label}
          </dt>
          <dd className="min-w-0 text-lg font-bold text-ink">
            <FieldValue field={field} />
          </dd>
        </div>
      ))}
      <div className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6">
        <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">Город</dt>
        <dd className="min-w-0 text-lg font-bold text-ink">
          {company.city}, {company.region}
        </dd>
      </div>
    </dl>
  );
}

export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-h-72 flex-col items-center justify-center gap-4 border border-dashed border-ink/35 bg-snow bg-grid-lines p-8 text-center",
        className,
      )}
    >
      <span className="inline-flex size-12 items-center justify-center border border-ink/20 bg-snow text-ink/50">
        <MapPin aria-hidden className="size-5" strokeWidth={1.5} />
      </span>
      <div className="bg-snow/90 px-3 py-2">
        <p className="text-lg font-extrabold tracking-[-0.01em] text-ink sm:text-xl">
          Карта — добавить после подтверждения адреса
        </p>
        <p className="mt-2 text-sm text-mute">
          {company.city}, {company.region}
        </p>
      </div>
    </div>
  );
}

export function RequestSection() {
  return (
    <section id="request" className="scroll-mt-20 bg-paper py-16 lg:py-28">
      <Container>
        <div className="grid lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between gap-12 overflow-hidden bg-brand-deep p-7 text-snow sm:p-10 lg:p-12">
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-10 -right-24 h-[140%] w-56 -skew-x-12 bg-brand"
              />
              <div className="relative">
                <Eyebrow tone="dark">Заявка</Eyebrow>
                <h2 className="mt-5 text-[clamp(1.75rem,5.4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  Расскажите о вашем объекте
                </h2>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-snow/80 sm:text-lg">
                  Оставьте заявку — уточним задачу и предложим индивидуальное решение по охране.
                </p>
              </div>
              <ol className="relative space-y-4 text-base font-semibold">
                {[
                  "Вы описываете объект и задачу",
                  "Мы связываемся и уточняем детали",
                  "Готовим индивидуальное предложение",
                ].map((step, index) => (
                  <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline">
                    <span className="text-xs font-bold tabular-nums tracking-[0.16em] text-snow/60">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={100}>
            <div className="h-full bg-snow p-6 sm:p-10 lg:p-14">
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
