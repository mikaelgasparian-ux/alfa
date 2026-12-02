import { createFileRoute } from "@tanstack/react-router";

import {
  Container,
  EditorNote,
  FieldValue,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import { Reveal } from "@/components/site/Reveal";
import { ContactList, MapPlaceholder, RequestSection } from "@/components/site/sections";
import { pageMeta, requisites } from "@/content/site";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: pageMeta(
      "Контакты — Альфа Охрана",
      "Контакты ООО ЧОО «АЛЬФА ОХРАНА ГРУПП»: Симферополь, Республика Крым. Оставьте заявку на охрану объекта.",
    ),
  }),
  component: ContactsPage,
});

function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Свяжитесь с нами"
        lead="Симферополь, Республика Крым. Оставьте заявку — мы ответим и уточним детали вашей задачи."
      />

      <section className="bg-snow py-16 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <SectionHeading eyebrow="Как связаться" title="Контактные данные" />
              <ContactList className="mt-9" />
              <EditorNote className="mt-7">
                Телефон, электронная почта и адрес офиса будут указаны после подтверждения
                заказчиком.
              </EditorNote>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={100}>
              <MapPlaceholder className="h-full min-h-80 lg:min-h-[30rem]" />
            </Reveal>
          </div>
        </Container>
      </section>

      <RequestSection />

      <section className="bg-snow py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <SectionHeading eyebrow="Реквизиты" title="Сведения об организации" />
            </Reveal>
            <Reveal className="lg:col-span-8" delay={100}>
              <dl className="border-t border-ink/15">
                {requisites.map((field) => (
                  <div
                    key={field.label}
                    className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center sm:gap-6"
                  >
                    <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-mute">
                      {field.label}
                    </dt>
                    <dd className="min-w-0 text-base font-bold text-ink">
                      <FieldValue field={field} />
                    </dd>
                  </div>
                ))}
              </dl>
              <EditorNote className="mt-7">
                Реквизиты добавляются после проверки учредительных документов.
              </EditorNote>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
