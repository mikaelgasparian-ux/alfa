
import { Link } from "@tanstack/react-router";
import { Check, MessageCircle, Phone, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import {
  LEAD_LIMITS,
  emptyLead,
  validateLead,
  type LeadErrors,
  type LeadValues,
} from "@/lib/lead-form";
import type { ContactChannel } from "@/content/site";
import { cn } from "@/lib/utils";

import { ButtonArrow, buttonOutline, buttonPrimary } from "./primitives";

const fieldOrder = ["name", "phone", "objectType", "comment", "consent"] as const;
const channelOptions: { value: ContactChannel; label: string; icon: ReactNode }[] = [
  { value: "phone", label: "Звонок", icon: <Phone aria-hidden className="size-4" /> },
  { value: "telegram", label: "Telegram", icon: <Send aria-hidden className="size-4" /> },
  { value: "vk", label: "ВКонтакте", icon: <span aria-hidden className="text-xs font-black">vk</span> },
  { value: "max", label: "MAX", icon: <MessageCircle aria-hidden className="size-4" /> },
];

const controlClass =
  "w-full border border-ink/20 bg-snow px-4 text-base text-ink placeholder:text-ink/40 transition-[border-color,box-shadow] duration-200 hover:border-ink/45 focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand/30 aria-[invalid=true]:border-brand aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-brand/15";

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ink/70">
        {label}
        {required ? <span aria-hidden className="text-brand"> *</span> : <span className="font-semibold normal-case tracking-normal text-ink/45"> — по желанию</span>}
      </label>
      {children}
      {error ? <p id={id + "-error"} role="alert" className="mt-2 text-sm font-semibold text-brand-deep">{error}</p> : null}
    </div>
  );
}

export function LeadForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<LeadValues>(emptyLead);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sentName, setSentName] = useState<string | null>(null);
  const idFor = (key: keyof LeadValues) => uid + "-" + key;

  useEffect(() => {
    if (sentName !== null) successRef.current?.focus();
  }, [sentName]);

  function update<K extends keyof LeadValues>(key: K, value: LeadValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  }

  function describe(key: keyof LeadValues) {
    return errors[key]
      ? { "aria-invalid": true as const, "aria-describedby": idFor(key) + "-error" }
      : {};
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>("#" + CSS.escape(idFor(firstInvalid)))?.focus();
      return;
    }
    setSentName(values.name.trim());
  }

  const channel = values.contactChannel ?? "phone";
  const channelLabel = channelOptions.find((option) => option.value === channel)?.label ?? "Звонок";
  const contactLabel = channel === "phone" ? "Телефон" : "Контакт для " + channelLabel;
  const contactPlaceholder =
    channel === "phone" ? "+7 (___) ___-__-__" :
    channel === "telegram" ? "Телефон или @username" :
    channel === "vk" ? "Телефон или ссылка на страницу" : "Телефон или профиль MAX";

  if (sentName !== null) {
    return (
      <div ref={successRef} role="status" tabIndex={-1} className="flex h-full scroll-mt-24 flex-col justify-center py-4 outline-none">
        <span className="inline-flex size-14 items-center justify-center bg-brand text-snow"><Check aria-hidden className="size-7" /></span>
        <h3 className="mt-7 text-3xl font-bold leading-tight text-ink">Спасибо, {sentName}.</h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-mute">
          Предпочтительный способ связи: <strong>{channelLabel}</strong>.
        </p>
        <p className="mt-6 max-w-md border border-dashed border-ink/30 px-4 py-3 text-sm leading-relaxed text-mute">
          Это демонстрационная форма: данные не отправляются и не сохраняются. Перед запуском сайта нужно подключить приём заявок.
        </p>
        <div className="mt-8">
          <button type="button" onClick={() => setSentName(null)} className={buttonOutline}>Отправить ещё одну заявку</button>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;
  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6">
      {errorCount > 0 ? <p role="alert" className="border-l-2 border-brand bg-paper px-4 py-3 text-sm font-semibold text-brand-deep">Проверьте отмеченные поля — заявка не отправлена.</p> : null}

      <fieldset>
        <legend className="mb-3 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ink/70">Как с вами связаться?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {channelOptions.map((option) => (
            <label key={option.value} className={cn(
              "flex min-h-12 cursor-pointer items-center justify-center gap-2 border px-3 py-3 text-sm font-bold transition-colors",
              channel === option.value ? "border-brand bg-brand/5 text-ink ring-1 ring-brand" : "border-ink/20 bg-paper text-mute hover:border-ink/45",
            )}>
              <input
                type="radio"
                name={idFor("contactChannel")}
                value={option.value}
                checked={channel === option.value}
                onChange={() => update("contactChannel", option.value)}
                className="sr-only"
                aria-label={option.label}
              />
              {option.icon}<span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={idFor("name")} label="Имя" required error={errors.name}>
          <input id={idFor("name")} name="name" type="text" autoComplete="name" maxLength={LEAD_LIMITS.name} placeholder="Как к вам обращаться" value={values.name} onChange={(event) => update("name", event.target.value)} className={cn(controlClass, "h-13")} {...describe("name")} />
        </Field>
        <Field id={idFor("phone")} label={contactLabel} required error={errors.phone}>
          <input id={idFor("phone")} name="contact" type="text" autoComplete={channel === "phone" ? "tel" : "off"} maxLength={160} placeholder={contactPlaceholder} value={values.phone} onChange={(event) => update("phone", event.target.value)} className={cn(controlClass, "h-13")} {...describe("phone")} />
        </Field>
      </div>

      <Field id={idFor("objectType")} label="Тип объекта / задача" required error={errors.objectType}>
        <input id={idFor("objectType")} name="objectType" type="text" maxLength={LEAD_LIMITS.objectType} placeholder="Объект или задача" value={values.objectType} onChange={(event) => update("objectType", event.target.value)} className={cn(controlClass, "h-13")} {...describe("objectType")} />
      </Field>
      <Field id={idFor("comment")} label="Комментарий" error={errors.comment}>
        <textarea id={idFor("comment")} name="comment" rows={4} maxLength={LEAD_LIMITS.comment} placeholder="Дополнительные сведения и пожелания" value={values.comment} onChange={(event) => update("comment", event.target.value)} className={cn(controlClass, "min-h-32 resize-y py-3 leading-relaxed")} {...describe("comment")} />
      </Field>

      <div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
          <input id={idFor("consent")} name="consent" type="checkbox" checked={values.consent} onChange={(event) => update("consent", event.target.checked)} className="mt-0.5 size-5 cursor-pointer accent-brand" {...describe("consent")} />
          <label htmlFor={idFor("consent")} className="cursor-pointer text-sm leading-relaxed text-ink/75">
            Согласен(на) на обработку персональных данных в соответствии с{" "}
            <Link to="/privacy" className="font-semibold text-ink underline decoration-brand underline-offset-4 hover:text-brand-deep">политикой конфиденциальности</Link>
          </label>
        </div>
        {errors.consent ? <p id={idFor("consent") + "-error"} role="alert" className="mt-2 text-sm font-semibold text-brand-deep">{errors.consent}</p> : null}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className={cn(buttonPrimary, "w-full sm:w-auto")}>Обсудить сотрудничество<ButtonArrow /></button>
        <p className="text-xs text-mute">Демо-режим: данные не передаются.</p>
      </div>
    </form>
  );
}
