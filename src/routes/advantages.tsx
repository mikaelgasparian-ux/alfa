import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ButtonArrow,
  Container,
  CtaBand,
  PageHero,
  SectionHeading,
  textLink,
} from "@/components/site/primitives";
import { Reveal } from "@/components/site/Reveal";
import { AdvantagesGrid, VehiclePhoto } from "@/components/site/sections";
import { pageMeta } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/advantages")({
  head: () => ({
    meta: pageMeta(
      "Преимущества — Альфа Охрана",
      "Более 30 лет совокупного опыта команды, лицензированная деятельность, работа в Республике Крым, индивидуальный подход и ответственность.",
    ),
  }),
  component: AdvantagesPage,
});

function AdvantagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Преимущества"
        title="Почему нам доверяют охрану"
        lead="Опыт команды, лицензия, знание региона и личная ответственность перед каждым клиентом."
      />

      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Шесть оснований"
                  title="На чём строится наша работа"
                  lead="Коротко о том, что получает клиент «Альфа Охрана Групп»."
                />
                <Link to="/about" className={cn(textLink, "mt-8 text-ink")}>
                  О компании
                  <ButtonArrow />
                </Link>
              </div>
            </Reveal>
            <div className="lg:col-span-8">
              <AdvantagesGrid tone="light" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink text-snow">
        <div className="grid lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[32rem]">
            <VehiclePhoto className="absolute inset-0 size-full object-[56%_55%]" />
          </div>
          <div className="flex items-center px-5 py-14 sm:px-8 lg:col-span-5 lg:px-16 lg:py-20">
            <Reveal>
              <SectionHeading
                tone="dark"
                eyebrow="Республика Крым"
                title="Работаем там, где находимся"
                lead="Компания расположена в Симферополе и работает с объектами на территории Республики Крым."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
