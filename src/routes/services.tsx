import { createFileRoute } from "@tanstack/react-router";

import { Container, CtaBand, PageHero, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/Reveal";
import { DirectionsList, DirectionsNote } from "@/components/site/sections";
import { pageMeta } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: pageMeta(
      "Услуги — Альфа Охрана",
      "Направления деятельности ООО ЧОО «АЛЬФА ОХРАНА ГРУПП»: профессиональная охрана объектов в Республике Крым с индивидуальным подходом.",
    ),
  }),
  component: ServicesPage,
});

const steps = [
  {
    title: "Обращение",
    text: "Вы оставляете заявку и коротко описываете объект или задачу.",
  },
  {
    title: "Изучение задачи",
    text: "Уточняем особенности объекта и ваши пожелания.",
  },
  {
    title: "Индивидуальное предложение",
    text: "Готовим решение под конкретный объект, а не по шаблону.",
  },
  {
    title: "Договор и начало работы",
    text: "Согласуем условия и приступаем к работе.",
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Услуги"
        title="Направления деятельности"
        lead="Профессиональная охрана объектов в Республике Крым. Решение подбирается индивидуально — под объект и задачу клиента."
      />

      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Перечень"
                  title="Что мы делаем"
                  lead="Раздел будет дополнен после утверждения перечня услуг."
                />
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

      <section className="bg-ink py-16 text-snow lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Подход"
              title="Как мы подходим к задаче"
              lead="Каждое решение начинается с разговора о вашем объекте."
            />
          </Reveal>
          <ol className="mt-10 grid border-t border-snow/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className={cn(
                  "border-b border-snow/15 py-8 lg:border-b-0 lg:py-10",
                  index % 2 === 1 && "sm:border-l sm:pl-8",
                  index % 2 === 0 && "sm:pr-8",
                  index > 0 && "lg:border-l lg:pl-8",
                  index < 3 && "lg:pr-8",
                )}
              >
                <Reveal delay={index * 80}>
                  <p className="text-5xl font-extrabold leading-none tracking-[-0.04em] text-brand">
                    0{index + 1}
                  </p>
                  <h3 className="mt-6 text-xl font-extrabold leading-snug tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-snow/70">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
