/**
 * Единый источник текстов и данных компании.
 * Поля с пустым `value` показываются на сайте как заметные заглушки —
 * впишите реальное значение, и заглушка исчезнет.
 */

export type EditableField = {
  label: string;
  /** Текст заглушки, пока значение не подтверждено. */
  placeholder: string;
  /** Реальное значение. Пустая строка = показывать заглушку. */
  value: string;
};

export const company = {
  brand: "Альфа Охрана",
  brandFull: "Альфа Охрана Групп",
  legalName: "ООО ЧОО «АЛЬФА ОХРАНА ГРУПП»",
  kind: "Частная охранная организация",
  city: "Симферополь",
  region: "Республика Крым",
  slogan: "Безопасность, которой можно доверять",
  lead: "Профессиональная охрана объектов в Крыму. Опытная команда, индивидуальные решения и ответственный подход к каждому клиенту",
};

export const navItems = [
  { to: "/", label: "Главная" },
  { to: "/about", label: "О компании" },
  { to: "/services", label: "Услуги" },
  { to: "/advantages", label: "Преимущества" },
  { to: "/contacts", label: "Контакты" },
] as const;

export const contacts = {
  phone: { label: "Телефон", placeholder: "Телефон компании", value: "" },
  email: { label: "Электронная почта", placeholder: "Электронная почта", value: "" },
  address: { label: "Адрес", placeholder: "Адрес офиса", value: "" },
} satisfies Record<string, EditableField>;

const afterCheck = "Добавить после проверки документа";

export const licenseFields: EditableField[] = [
  { label: "Номер лицензии", placeholder: afterCheck, value: "" },
  { label: "Дата выдачи", placeholder: afterCheck, value: "" },
  { label: "Кем выдана", placeholder: afterCheck, value: "" },
  { label: "Срок действия", placeholder: afterCheck, value: "" },
];

export const requisites: EditableField[] = [
  { label: "Полное наименование", placeholder: "", value: company.legalName },
  { label: "ИНН", placeholder: "Добавить после проверки", value: "" },
  { label: "ОГРН", placeholder: "Добавить после проверки", value: "" },
  { label: "Юридический адрес", placeholder: "Добавить после проверки", value: "" },
];

export type Direction = { number: string; title: string; description: string };

/** Перечень услуг не утверждён: заполните title и description после согласования. */
export const directions: Direction[] = [
  { number: "01", title: "", description: "" },
  { number: "02", title: "", description: "" },
  { number: "03", title: "", description: "" },
];

export const advantages = [
  {
    key: "experience",
    title: "Более 30 лет совокупного опыта",
    text: "Суммарный профессиональный опыт руководства и сотрудников компании превышает 30 лет. Это опыт людей в команде, а не возраст организации.",
  },
  {
    key: "license",
    title: "Лицензированная деятельность",
    text: "Охранная деятельность ведётся на основании лицензии — в правовом поле и с соблюдением требований законодательства.",
  },
  {
    key: "region",
    title: "Работа в Республике Крым",
    text: "Находимся в Симферополе и работаем с объектами на территории Республики Крым.",
  },
  {
    key: "individual",
    title: "Индивидуальный подход",
    text: "Решение по охране формируется под конкретный объект и задачу клиента, а не по шаблону.",
  },
  {
    key: "professional",
    title: "Профессионализм",
    text: "В команде — специалисты с практическим опытом в сфере безопасности.",
  },
  {
    key: "responsibility",
    title: "Ответственность",
    text: "Отвечаем за взятые обязательства и остаёмся на связи с клиентом на всех этапах работы.",
  },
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
