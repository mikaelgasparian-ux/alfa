import { createFileRoute, Link } from "@tanstack/react-router";

import logo from "@/assets/company-logo.webp.asset.json";
import {
  ButtonArrow,
  Container,
  CtaBand,
  Eyebrow,
  PageHero,
  SectionHeading,
  buttonOutline,
} from "@/components/site/primitives";
import { Reveal } from "@/components/site/Reveal";
import { LicenseBlock, VehiclePhoto } from "@/components/site/sections";
import { company, pageMeta } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "О компании — Альфа Охрана",
      "ООО ЧОО «АЛЬФА ОХРАНА ГРУПП» — частная охранная организация из Симферополя. Совокупный опыт руководства и сотрудников — более 30 лет.",
    ),
  }),
  component: AboutPage,
});

const principles = [
  {
    title: "Профессионализм",
    text: "Работу выполняют специалисты с практическим опытом в сфере безопасности.",
  },
  {
    title: "Ответственность",
    text: "Отвечаем за взятые обязательства и держим клиента в курсе происходящего.",
  },
  {
    title: "Индивидуальный подход",
    text: "Каждый объект и каждая задача рассматриваются отдельно, без шаблонных решений.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="О компании"
        title="Частная охранная организация из Симферополя"
        lead={`${company.legalName} обеспечивает профессиональную охрану объектов в Республике Крым.`}
      />

      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-xs sm:max-w-sm lg:mx-0 lg:max-w-md">
                <span
                  aria-hidden
                  className="absolute left-2 top-6 h-[78%] w-10 -skew-x-12 bg-brand sm:-left-8 sm:w-12 lg:-left-3"
                />
                <div className="relative aspect-square overflow-hidden rounded-full">
                  <img
                    src={logo.url}
                    alt="Логотип ООО ЧОО «Альфа Охрана Групп»"
                    width={800}
                    height={800}
                    className="size-full scale-[1.02] object-cover"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <Eyebrow>Кто мы</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,5.4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-ink">
                Опытная команда и внимательное отношение к каждому клиенту
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-mute sm:text-lg">
                <p>
                  «Альфа Охрана Групп» работает в Симферополе и на территории Республики Крым.
                  Наша задача — обеспечить клиенту безопасность, которой можно доверять.
                </p>
                <p>
                  Мы не предлагаем готовых шаблонов: сначала разбираемся в особенностях объекта и
                  задаче клиента, затем предлагаем индивидуальное решение.
                </p>
                <p>Охранная деятельность компании ведётся на основании лицензии.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-snow lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="text-[clamp(6rem,26vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-brand">
                30+
              </p>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <SectionHeading
                tone="dark"
                eyebrow="Опыт команды"
                title="Более 30 лет совокупного опыта"
                lead="Это суммарный профессиональный опыт руководства и сотрудников компании — не возраст организации. За этой цифрой стоят люди, которые знают работу на практике."
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Принципы" title="Как мы работаем" />
          </Reveal>
          <ul className="mt-10 grid border-t border-ink/15 lg:mt-14 lg:grid-cols-3">
            {principles.map((item, index) => (
              <li
                key={item.title}
                className={cn(
                  "border-b border-ink/15 py-8 lg:py-10",
                  index > 0 && "lg:border-l lg:pl-10",
                  index < 2 && "lg:pr-10",
                )}
              >
                <Reveal delay={index * 90}>
                  <p className="text-xs font-bold tabular-nums tracking-[0.2em] text-ink/40">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-mute">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-12 lg:mt-16">
            <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep sm:aspect-[1536/681]">
              <VehiclePhoto className="absolute inset-0 size-full object-[58%_50%]" />
            </div>
            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mute">
                Фирменный автомобиль «Альфа Охрана»
              </p>
              <Link to="/advantages" className={buttonOutline}>
                Наши преимущества
                <ButtonArrow />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <LicenseBlock />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
