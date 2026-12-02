
import type { ContactChannel } from "@/content/site";

export type LeadValues = {
  name: string;
  phone: string;
  contactChannel?: ContactChannel;
  objectType: string;
  comment: string;
  consent: boolean;
};

export type LeadErrors = Partial<Record<keyof LeadValues, string>>;

export const emptyLead: LeadValues = {
  name: "",
  phone: "",
  contactChannel: "phone",
  objectType: "",
  comment: "",
  consent: false,
};

export const LEAD_LIMITS = { name: 100, objectType: 160, comment: 1000 } as const;

export function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Укажите имя";
  else if (name.length > LEAD_LIMITS.name) errors.name = "Имя не длиннее 100 символов";

  const channel = values.contactChannel ?? "phone";
  const contact = values.phone.trim();
  const digits = contact.replace(/\D/g, "").length;
  if (!contact) errors.phone = channel === "phone" ? "Укажите телефон" : "Укажите телефон, логин или ссылку";
  else if (channel === "phone" && (!/^[+\d\s()-]+$/.test(contact) || digits < 10 || digits > 15))
    errors.phone = "Введите корректный номер телефона";
  else if (channel !== "phone" && contact.length > 160)
    errors.phone = "Контакт не длиннее 160 символов";

  const objectType = values.objectType.trim();
  if (!objectType) errors.objectType = "Опишите тип объекта или задачу";
  else if (objectType.length > LEAD_LIMITS.objectType)
    errors.objectType = "Не длиннее 160 символов";

  if (values.comment.trim().length > LEAD_LIMITS.comment)
    errors.comment = "Комментарий не длиннее 1000 символов";
  if (!values.consent) errors.consent = "Необходимо согласие с политикой конфиденциальности";
  return errors;
}
