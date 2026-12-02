import { FileText, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

import logo from "@/assets/company-logo.webp.asset.json";
import { advantages, company, contacts, directions, galleryItems, licenseFields } from "@/content/site";
import { cn } from "@/lib/utils";

import { LeadForm } from "./LeadForm";
import { Container, EditorNote, Eyebrow, Placeholder } from "./primitives";
import { Reveal } from "./Reveal";

export function SecurityPhoto({
  priority = false,
  className,
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <img
      src="/images/hero-security-guard.jpg"
      alt="Сотрудник охраны со спины на входе в коммерческий объект"
      width={1600}
      height={900}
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
      Предварительный перечень направлений для макета. Перед запуском сайта его нужно подтвердить с компанией.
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
        <article className="relative mx-auto w-full max-w-lg overflow-hidden border border-ink/15 bg-snow p-5 shadow-[10px_12px_0_rgba(23,25,27,0.10)] sm:p-8 lg:mx-0">
          <div className="absolute inset-x-0 top-0 h-2 bg-brand" />
          <div className="flex items-center gap-3 pt-2">
            <img src={logo.url} alt="" width={800} height={800} className="size-12 rounded-full object-cover" />
            <p className="text-xs font-black uppercase tracking-[0.12em] text-ink">Альфа Охрана Групп</p>
          </div>
          <div className="my-5 border-2 border-brand px-3 py-3 text-center text-sm font-black uppercase tracking-[0.06em] text-brand sm:text-base">
            Макет — не является лицензией
          </div>
          <div className="flex items-start gap-3">
            <FileText aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
            <div>
              <h3 className="text-xl font-bold uppercase leading-tight text-ink sm:text-2xl">Охранная деятельность</h3>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-mute">Условные сведения для макета</p>
            </div>
          </div>
          <dl className="mt-6 border-t border-ink/15">
            {licenseFields.map((field) => (
              <div key={field.label} className="grid gap-1 border-b border-ink/15 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline sm:gap-4">
                <dt className="text-[0.625rem] font-bold uppercase tracking-[0.14em] text-mute">{field.label}</dt>
                <dd className="text-sm font-bold text-ink">{field.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Reveal>

      <Reveal className="lg:col-span-7" delay={100}>
        <Eyebrow>Лицензия и доверие</Eyebrow>
        <h2 className="mt-5 text-[clamp(1.75rem,5.4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.015em] text-ink">
          Работа на основании лицензии
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
          Охранная деятельность организации ведётся на основании лицензии. Подтверждённые реквизиты документа можно добавить после сверки с оригиналом.
        </p>
        <EditorNote className="mt-7">
          Все данные на карточке условные. Перед реальным запуском макет нужно заменить сканом действующей лицензии и проверенными сведениями.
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
        <div key={field.label} className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6">
          <dt className="flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">{field.label === "Телефон" ? <Phone aria-hidden className="size-4 text-brand" /> : field.label === "Электронная почта" ? <Mail aria-hidden className="size-4 text-brand" /> : <MapPin aria-hidden className="size-4 text-brand" />}{field.label}</dt>
          <dd className="min-w-0 text-lg font-bold text-ink">{field.value}</dd>
        </div>
      ))}
      <div className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6">
        <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">Город</dt>
        <dd className="min-w-0 text-lg font-bold text-ink">{company.city}, {company.region}</dd>
      </div>
      <div className="grid gap-3 border-b border-ink/15 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6">
        <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">Мессенджеры</dt>
        <dd className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-xs font-bold"><Send aria-hidden className="size-4 text-brand" />Telegram</span>
          <span className="inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-xs font-black"><span aria-hidden className="text-brand">vk</span>ВКонтакте</span>
          <span className="inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-xs font-bold"><MessageCircle aria-hidden className="size-4 text-brand" />MAX</span>
        </dd>
      </div>
      <p className="py-4 text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep">Демо-контакты — заменить перед запуском</p>
    </dl>
  );
}

export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex min-h-72 flex-col items-center justify-center gap-4 border border-dashed border-ink/35 bg-snow bg-grid-lines p-8 text-center", className)}>
      <span className="inline-flex size-12 items-center justify-center border border-ink/20 bg-snow text-ink/50">
        <MapPin aria-hidden className="size-5" strokeWidth={1.5} />
      </span>
      <div className="bg-snow/90 px-3 py-2">
        <p className="text-lg font-bold uppercase tracking-tight text-ink sm:text-xl">Симферополь</p>
        <p className="mt-2 text-sm text-mute">Тестовая точка · не карта офиса</p>
      </div>
    </div>
  );
}

export function SecurityGallery() {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {galleryItems.map((item, index) => (
        <figure key={item.number} className={cn("group relative isolate min-h-72 overflow-hidden bg-ink sm:min-h-80", index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5")}>
          <div
            role="img"
            aria-label={item.alt}
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
            style={{
              backgroundImage: "url('/images/security-gallery-grid.jpg')",
              backgroundSize: "200% 200%",
              backgroundPosition: item.position,
            }}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 text-snow sm:p-7">
            <span className="text-xs font-bold tabular-nums tracking-[0.18em] text-snow/70">{item.number}</span>
            <span className="ml-auto max-w-[80%] text-right text-lg font-bold uppercase leading-tight sm:text-2xl">{item.title}</span>
          </figcaption>
        </figure>
      ))}
      <p className="lg:col-span-12 text-xs leading-relaxed text-mute">
        Иллюстративные временные кадры для макета. Позже замените их реальными фотографиями компании.
      </p>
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
