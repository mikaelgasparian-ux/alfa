import { createFileRoute, Link } from "@tanstack/react-router";

import logo from "@/assets/company-logo.webp.asset.json";
import {
  ButtonArrow,
  Container,
  Eyebrow,
  SectionHeading,
  buttonOutline,
  buttonPrimary,
  textLink,
} from "@/components/site/primitives";
import { Reveal } from "@/components/site/Reveal";
import {
  AdvantagesGrid,
  ContactList,
  DirectionsList,
  DirectionsNote,
  LicenseBlock,
  RequestSection,
  VehiclePhoto,
} from "@/components/site/sections";
import { company, pageMeta } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Альфа Охрана — профессиональная охрана объектов в Крыму",
      "ООО ЧОО «АЛЬФА ОХРАНА ГРУПП», Симферополь. Опытная команда, индивидуальные решения и ответственный подход к охране объектов в Республике Крым.",
    ),
  }),
  component: Index,
});

const facts = [
  { value: "30+ лет", label: "совокупный опыт руководства и сотрудников" },
  { value: "Лицензия", label: "охранная деятельность в правовом поле" },
  { value: "Крым", label: "Симферополь и объекты по республике" },
  { value: "Под задачу", label: "индивидуальное решение для каждого клиента" },
];

function Index() {
  return (
    <>
      {/* Главный экран */}
      <section className="overflow-hidden bg-paper">
        <Container className="pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-14">
          <div className="animate-rise">
            <Eyebrow>
              {company.legalName} · {company.region}
            </Eyebrow>
            <h1 className="mt-6 text-[clamp(1.875rem,8.4vw,5.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] text-ink">
              Безопасность, которой можно <span className="text-brand">доверять</span>
            </h1>
          </div>

          <div className="mt-9 grid gap-9 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-14 lg:gap-y-10">
            <div className="animate-rise-late lg:col-span-4">
              <p className="max-w-md text-lg leading-relaxed text-ink/75 sm:text-xl">
                {company.lead}.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/contacts" hash="request" className={buttonPrimary}>
                  Оставить заявку
                  <ButtonArrow />
                </Link>
                <Link to="/about" className={buttonOutline}>
                  О компании
                </Link>
              </div>
            </div>

            <figure className="animate-rise-late lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
              <div className="clip-corner relative aspect-[4/3] overflow-hidden bg-paper-deep sm:aspect-[16/9] lg:aspect-[16/10]">
                <VehiclePhoto
                  priority
                  className="absolute inset-0 size-full object-[56%_55%]"
                />
              </div>
              <figcaption className="mt-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-mute">
                <span aria-hidden className="h-3 w-5 -skew-x-12 bg-brand" />
                Фирменный автомобиль «Альфа Охрана»
              </figcaption>
            </figure>

            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-t border-ink/15 pt-6 lg:col-span-4 lg:row-start-2 lg:self-end">
              <p className="text-6xl font-extrabold leading-none tracking-[-0.05em] text-brand sm:text-7xl">
                30+
              </p>
              <div className="min-w-0">
                <p className="text-base font-extrabold leading-snug text-ink">
                  лет совокупного опыта команды
                </p>
                <p className="mt-1 text-sm leading-snug text-mute">
                  Суммарный опыт руководства и сотрудников, а не возраст компании
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Коротко о главном */}
      <section aria-label="Коротко о компании" className="bg-ink text-snow">
        <Container>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <li
                key={fact.value}
                className={cn(
                  "border-snow/15 py-7 lg:py-10",
                  index > 0 && "border-t sm:border-t-0",
                  index > 1 && "sm:border-t lg:border-t-0",
                  index % 2 === 1 && "sm:border-l sm:pl-8",
                  index === 2 && "lg:border-l lg:pl-8",
                  index < 3 && "lg:pr-8",
                )}
              >
                <p className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
                  {fact.value}
                </p>
                <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-snow/65">
                  {fact.label}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Направления деятельности */}
      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Направления деятельности"
                  title="Что мы делаем"
                  lead="Профессиональная охрана объектов в Республике Крым. Формат работы подбирается под объект и задачу клиента."
                />
                <Link to="/services" className={cn(textLink, "mt-8 text-ink")}>
                  Все направления
                  <ButtonArrow />
                </Link>
              </div>
            </Reveal>
            <div className="lg:col-span-8">
              <DirectionsNote />
              <div className="mt-8">
                <DirectionsList />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* О компании */}
      <section className="bg-paper py-16 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-7">
              <Eyebrow>О компании</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,5.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-ink">
                Команда, за которой — более 30 лет{" "}
                <span className="text-brand">совокупного</span> опыта
              </h2>
              <div className="mt-8 grid gap-6 text-base leading-relaxed text-mute sm:grid-cols-2 sm:text-lg">
                <p>
                  {company.legalName} — частная охранная организация из Симферополя. Мы
                  обеспечиваем профессиональную охрану объектов в Республике Крым.
                </p>
                <p>
                  Опыт руководства и сотрудников в сумме превышает 30 лет. Он помогает внимательно
                  оценивать задачу клиента и предлагать индивидуальные решения.
                </p>
              </div>
              <Link to="/about" className={cn(buttonOutline, "mt-9")}>
                Подробнее о компании
                <ButtonArrow />
              </Link>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={120}>
              <div className="relative mx-auto max-w-xs sm:max-w-sm lg:ml-auto lg:mr-0 lg:max-w-md">
                <span
                  aria-hidden
                  className="absolute left-2 top-6 h-[78%] w-10 -skew-x-12 bg-brand sm:-left-8 sm:w-12"
                />
                <div className="relative aspect-square overflow-hidden rounded-full">
                  <img
                    src={logo.url}
                    alt="Логотип ООО ЧОО «Альфа Охрана Групп»"
                    width={800}
                    height={800}
                    loading="lazy"
                    className="size-full scale-[1.02] object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Преимущества */}
      <section className="bg-ink py-16 text-snow lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  tone="dark"
                  eyebrow="Преимущества"
                  title="На чём строится наша работа"
                  lead="Опыт, лицензия и личная ответственность перед каждым клиентом."
                />
                <Link to="/advantages" className={cn(textLink, "mt-8 text-snow")}>
                  Все преимущества
                  <ButtonArrow />
                </Link>
              </div>
            </Reveal>
            <div className="lg:col-span-8">
              <AdvantagesGrid tone="dark" />
            </div>
          </div>
        </Container>
      </section>

      {/* Лицензия и доверие */}
      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <LicenseBlock />
        </Container>
      </section>

      {/* Альфа в работе */}
      <section className="bg-paper pt-16 lg:pt-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
            <Reveal className="lg:col-span-7">
              <SectionHeading eyebrow="Альфа в работе" title="Узнаваемы на объектах и в городе" />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={100}>
              <p className="text-base leading-relaxed text-mute sm:text-lg">
                Фирменный автомобиль с маркировкой «Альфа Охрана». Раздел можно дополнить
                реальными фотографиями после согласования с заказчиком.
              </p>
            </Reveal>
          </div>
          <Reveal className="mt-10 lg:mt-14">
            <figure className="relative">
              <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep sm:aspect-[1536/681]">
                <VehiclePhoto className="absolute inset-0 size-full object-[58%_50%]" />
              </div>
              <figcaption className="absolute bottom-0 left-0 max-w-[85%] bg-ink px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-snow sm:px-6 sm:py-4">
                Фирменный автомобиль компании
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      <RequestSection />

      {/* Контакты */}
      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Контакты"
                title={`${company.city}, ${company.region}`}
                lead="Свяжитесь с нами удобным способом или оставьте заявку — мы ответим и уточним детали."
              />
              <Link to="/contacts" className={cn(textLink, "mt-8 text-ink")}>
                Страница контактов
                <ButtonArrow />
              </Link>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <ContactList />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
