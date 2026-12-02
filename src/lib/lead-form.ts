export type LeadValues = {
  name: string;
  phone: string;
  objectType: string;
  comment: string;
  consent: boolean;
};

export type LeadErrors = Partial<Record<keyof LeadValues, string>>;

export const emptyLead: LeadValues = {
  name: "",
  phone: "",
  objectType: "",
  comment: "",
  consent: false,
};

export const LEAD_LIMITS = { name: 100, objectType: 160, comment: 1000 } as const;

/** Обязательные поля: имя, телефон, тип объекта/задача, согласие. Комментарий — по желанию. */
export function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};

  const name = values.name.trim();
  if (!name) errors.name = "Укажите имя";
  else if (name.length > LEAD_LIMITS.name) errors.name = "Имя не длиннее 100 символов";

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "").length;
  if (!phone) errors.phone = "Укажите телефон";
  else if (!/^[+\d\s()-]+$/.test(phone) || digits < 10 || digits > 15)
    errors.phone = "Введите корректный номер телефона";

  const objectType = values.objectType.trim();
  if (!objectType) errors.objectType = "Опишите тип объекта или задачу";
  else if (objectType.length > LEAD_LIMITS.objectType)
    errors.objectType = "Не длиннее 160 символов";

  if (values.comment.trim().length > LEAD_LIMITS.comment)
    errors.comment = "Комментарий не длиннее 1000 символов";

  if (!values.consent) errors.consent = "Необходимо согласие с политикой конфиденциальности";

  return errors;
}
