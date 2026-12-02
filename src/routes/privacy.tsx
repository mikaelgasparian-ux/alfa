import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Container, EditorNote, PageHero, Placeholder } from "@/components/site/primitives";
import { company, pageMeta } from "@/content/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta(
      "Политика конфиденциальности — Альфа Охрана",
      "Порядок обработки персональных данных пользователей сайта ООО ЧОО «АЛЬФА ОХРАНА ГРУПП».",
    ),
  }),
  component: PrivacyPage,
});

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Общие положения",
    body: (
      <>
        <p>
          Настоящая политика определяет порядок обработки персональных данных пользователей сайта{" "}
          {company.legalName} (далее — Оператор) и меры по обеспечению их безопасности.
        </p>
        <p>
          Оператор обрабатывает персональные данные в соответствии с Федеральным законом от
          27.07.2006 № 152-ФЗ «О персональных данных».
        </p>
      </>
    ),
  },
  {
    title: "Какие данные мы получаем",
    body: (
      <>
        <p>Оператор обрабатывает сведения, которые пользователь сам указывает в форме заявки:</p>
        <ul>
          <li>имя;</li>
          <li>номер телефона;</li>
          <li>тип объекта или описание задачи;</li>
          <li>комментарий к заявке.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Цели обработки",
    body: (
      <ul>
        <li>связь с пользователем по его заявке;</li>
        <li>уточнение задачи и подготовка предложения;</li>
        <li>заключение и исполнение договора по обращению пользователя.</li>
      </ul>
    ),
  },
  {
    title: "Правовое основание",
    body: (
      <p>
        Основанием обработки является согласие пользователя, которое он даёт, отмечая
        соответствующее поле в форме заявки перед её отправкой.
      </p>
    ),
  },
  {
    title: "Хранение и защита данных",
    body: (
      <>
        <p>
          Оператор принимает правовые, организационные и технические меры для защиты персональных
          данных от неправомерного доступа, изменения, раскрытия или уничтожения.
        </p>
        <p className="flex flex-wrap items-center gap-2">
          Срок хранения данных: <Placeholder>Уточнить срок хранения</Placeholder>
        </p>
      </>
    ),
  },
  {
    title: "Передача третьим лицам",
    body: (
      <p>
        Оператор не передаёт персональные данные третьим лицам, за исключением случаев,
        предусмотренных законодательством Российской Федерации.
      </p>
    ),
  },
  {
    title: "Права пользователя",
    body: (
      <>
        <p>
          Пользователь вправе получить сведения об обработке своих данных, потребовать их
          уточнения или удаления, а также отозвать согласие на обработку, направив обращение
          Оператору.
        </p>
        <p className="flex flex-wrap items-center gap-2">
          Адрес для обращений: <Placeholder>Электронная почта</Placeholder>
        </p>
      </>
    ),
  },
  {
    title: "Сведения об операторе",
    body: (
      <>
        <p>{company.legalName}</p>
        <p>
          {company.city}, {company.region}
        </p>
        <p className="flex flex-wrap items-center gap-2">
          <Placeholder>Адрес офиса</Placeholder>
          <Placeholder>ИНН и ОГРН — добавить после проверки</Placeholder>
        </p>
      </>
    ),
  },
  {
    title: "Изменение политики",
    body: (
      <p>
        Оператор вправе обновлять настоящую политику. Актуальная редакция всегда размещается на
        этой странице.
      </p>
    ),
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Документы"
        title="Политика конфиденциальности"
        lead="Как мы обрабатываем персональные данные, которые вы оставляете на сайте."
      />

      <section className="bg-snow py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <EditorNote>
                  Проект документа. Перед запуском сайта текст нужно согласовать с юристом и
                  дополнить реквизитами оператора.
                </EditorNote>
                <nav aria-label="Содержание политики" className="mt-8 hidden lg:block">
                  <ol className="space-y-2.5 text-sm font-semibold text-mute">
                    {sections.map((section, index) => (
                      <li key={section.title}>
                        <a
                          href={`#p-${index + 1}`}
                          className="grid grid-cols-[2rem_minmax(0,1fr)] transition-colors hover:text-ink"
                        >
                          <span className="tabular-nums text-ink/40">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <ol className="border-t border-ink/15">
                {sections.map((section, index) => (
                  <li
                    key={section.title}
                    id={`p-${index + 1}`}
                    className="scroll-mt-24 border-b border-ink/15 py-8 sm:grid sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6 lg:py-10"
                  >
                    <p className="text-sm font-bold tabular-nums tracking-[0.16em] text-brand-deep">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="mt-2 min-w-0 sm:mt-0">
                      <h2 className="text-xl font-extrabold tracking-[-0.015em] text-ink sm:text-2xl">
                        {section.title}
                      </h2>
                      <div className="mt-4 max-w-2xl space-y-4 text-base leading-relaxed text-ink/75 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-brand">
                        {section.body}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-mute">
                Вопросы по обработке данных можно задать через{" "}
                <Link
                  to="/contacts"
                  className="font-semibold text-ink underline decoration-brand underline-offset-4 hover:text-brand-deep"
                >
                  страницу контактов
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
