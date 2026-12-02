
/** Общие тексты и демонстрационные данные сайта. */
export type EditableField = { label: string; placeholder: string; value: string };
export type ContactChannel = "phone" | "telegram" | "vk" | "max";

export const company = {
  brand: "Альфа Охрана",
  brandFull: "Альфа Охрана Групп",
  legalName: "ООО ЧОО «АЛЬФА ОХРАНА ГРУПП»",
  kind: "Частная охранная организация",
  city: "Симферополь",
  region: "Республика Крым",
  slogan: "Охрана объектов в Крыму",
  lead: "Постовая охрана, патрулирование и контроль доступа для коммерческих объектов",
};

export const navItems = [
  { to: "/", label: "Главная" },
  { to: "/about", label: "О компании" },
  { to: "/services", label: "Услуги" },
  { to: "/advantages", label: "Преимущества" },
  { to: "/contacts", label: "Контакты" },
] as const;

export const contacts = {
  phone: { label: "Телефон", placeholder: "Тестовый контакт", value: "+7 (978) 000-00-00" },
  email: { label: "Электронная почта", placeholder: "Тестовый адрес", value: "alpha-security@example.com" },
  address: { label: "Адрес", placeholder: "Тестовый адрес", value: "г. Симферополь, ул. Примерная, 10" },
} satisfies Record<string, EditableField>;

export const licenseFields: EditableField[] = [
  { label: "Номер", placeholder: "", value: "ДЕМО-000000" },
  { label: "Кем выдана", placeholder: "", value: "Условный орган (макет)" },
  { label: "Дата выдачи", placeholder: "", value: "01.01.2026 (пример)" },
  { label: "Действует до", placeholder: "", value: "31.12.2030 (пример)" },
];

export const requisites: EditableField[] = [
  { label: "Полное наименование", placeholder: "", value: company.legalName },
  { label: "ИНН", placeholder: "Добавить после проверки документов", value: "" },
  { label: "ОГРН", placeholder: "Добавить после проверки документов", value: "" },
  { label: "Юридический адрес", placeholder: "Добавить после проверки документов", value: "" },
];

export type Direction = { number: string; title: string; description: string };
export const directions: Direction[] = [
  { number: "01", title: "Постовая охрана объектов", description: "Дежурство на входных группах и ключевых участках коммерческих объектов, контроль порядка и событий на посту." },
  { number: "02", title: "Патрулирование территории", description: "Плановые обходы внутренних помещений и периметра с фиксацией замечаний и передачей информации ответственному лицу." },
  { number: "03", title: "Пропускной режим", description: "Проверка допуска посетителей и транспорта, ведение журналов и соблюдение согласованного регламента объекта." },
  { number: "04", title: "Видеонаблюдение и техническая охрана", description: "Организация видеоконтроля, тревожной сигнализации и обработки сообщений по сценарию, согласованному с заказчиком." },
  { number: "05", title: "Охрана мероприятий", description: "Контроль входа, навигация потока посетителей и координация с организатором на площадке." },
];

export const galleryItems = [
  { number: "01", title: "Контроль входной группы", alt: "Сотрудник охраны у входа в коммерческий объект", position: "0% 0%" },
  { number: "02", title: "Постовая служба", alt: "Сотрудник охраны в современном бизнес-центре", position: "100% 0%" },
  { number: "03", title: "Диспетчерский пункт", alt: "Оператор наблюдает за экранами видеоконтроля", position: "0% 100%" },
  { number: "04", title: "Наблюдение за объектом", alt: "Охранник патрулирует территорию вечером", position: "100% 100%" },
] as const;

export const advantages = [
  { key: "experience", title: "Более 30 лет опыта в охранной сфере", text: "Практический опыт помогает оценивать особенности объекта и выстраивать понятный порядок работы." },
  { key: "license", title: "Работа на основании лицензии", text: "Деятельность ведётся в правовом поле; реквизиты лицензии необходимо сверить с оригиналом документа." },
  { key: "region", title: "Работа в Республике Крым", text: "Базируемся в Симферополе и предлагаем решения для объектов в регионе." },
  { key: "individual", title: "Подход под задачу", text: "Посты, маршруты и порядок допуска согласуются с особенностями конкретной площадки." },
  { key: "professional", title: "Понятные регламенты", text: "Фиксируем порядок действий, точки контроля и порядок связи с ответственными лицами." },
  { key: "responsibility", title: "Постоянная координация", text: "Поддерживаем рабочую связь с представителем заказчика на этапах организации охраны." },
] as const;

export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
