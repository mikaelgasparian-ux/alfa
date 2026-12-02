import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import {
  LEAD_LIMITS,
  emptyLead,
  validateLead,
  type LeadErrors,
  type LeadValues,
} from "@/lib/lead-form";
import { cn } from "@/lib/utils";

import { ButtonArrow, buttonOutline, buttonPrimary } from "./primitives";

const fieldOrder = ["name", "phone", "objectType", "comment", "consent"] as const;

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
      <label
        htmlFor={id}
        className="mb-2 block text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ink/70"
      >
        {label}
        {required ? (
          <span aria-hidden className="text-brand">
            {" "}
            *
          </span>
        ) : (
          <span className="font-semibold normal-case tracking-normal text-ink/45">
            {" "}
            — по желанию
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-brand-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function LeadForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<LeadValues>(emptyLead);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sentName, setSentName] = useState<string | null>(null);

  const successRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so it is in view and announced after the form is replaced.
  useEffect(() => {
    if (sentName !== null) successRef.current?.focus();
  }, [sentName]);

  const idFor = (key: keyof LeadValues) => `${uid}-${key}`;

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
      ? { "aria-invalid": true as const, "aria-describedby": `${idFor(key)}-error` }
      : {};
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(idFor(firstInvalid))}`)?.focus();
      return;
    }
    // Демонстрационный режим: данные никуда не отправляются и не сохраняются.
    setSentName(values.name.trim());
    setValues(emptyLead);
  }

  if (sentName !== null) {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="flex h-full scroll-mt-24 flex-col justify-center py-4 outline-none"
      >
        <span className="inline-flex size-14 items-center justify-center bg-brand text-snow">
          <Check aria-hidden className="size-7" />
        </span>
        <h3 className="mt-7 text-3xl font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
          Спасибо, {sentName}! Заявка принята
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-mute sm:text-lg">
          Мы свяжемся с вами по указанному телефону, чтобы уточнить детали.
        </p>
        <p className="mt-6 max-w-md border border-dashed border-ink/30 px-4 py-3 text-sm leading-relaxed text-mute">
          Демонстрационный режим: данные формы никуда не передаются и не сохраняются. Перед
          запуском сайта нужно подключить приём заявок.
        </p>
        <div className="mt-8">
          <button type="button" onClick={() => setSentName(null)} className={buttonOutline}>
            Отправить ещё одну заявку
          </button>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6">
      {errorCount > 0 ? (
        <p
          role="alert"
          className="border-l-2 border-brand bg-paper px-4 py-3 text-sm font-semibold text-brand-deep"
        >
          Проверьте отмеченные поля — заявка не отправлена.
        </p>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={idFor("name")} label="Имя" required error={errors.name}>
          <input
            id={idFor("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LEAD_LIMITS.name}
            placeholder="Как к вам обращаться"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={cn(controlClass, "h-13")}
            {...describe("name")}
          />
        </Field>
        <Field id={idFor("phone")} label="Телефон" required error={errors.phone}>
          <input
            id={idFor("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            placeholder="+7 (___) ___-__-__"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={cn(controlClass, "h-13")}
            {...describe("phone")}
          />
        </Field>
      </div>

      <Field
        id={idFor("objectType")}
        label="Тип объекта / задача"
        required
        error={errors.objectType}
      >
        <input
          id={idFor("objectType")}
          name="objectType"
          type="text"
          maxLength={LEAD_LIMITS.objectType}
          placeholder="Объект или задача"
          value={values.objectType}
          onChange={(event) => update("objectType", event.target.value)}
          className={cn(controlClass, "h-13")}
          {...describe("objectType")}
        />
      </Field>

      <Field id={idFor("comment")} label="Комментарий" error={errors.comment}>
        <textarea
          id={idFor("comment")}
          name="comment"
          rows={4}
          maxLength={LEAD_LIMITS.comment}
          placeholder="Дополнительные сведения и пожелания"
          value={values.comment}
          onChange={(event) => update("comment", event.target.value)}
          className={cn(controlClass, "min-h-32 resize-y py-3 leading-relaxed")}
          {...describe("comment")}
        />
      </Field>

      <div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
          <input
            id={idFor("consent")}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            className="mt-0.5 size-5 cursor-pointer accent-brand"
            {...describe("consent")}
          />
          <label
            htmlFor={idFor("consent")}
            className="cursor-pointer text-sm leading-relaxed text-ink/75"
          >
            Согласен(на) на обработку персональных данных в соответствии с{" "}
            <Link
              to="/privacy"
              className="font-semibold text-ink underline decoration-brand underline-offset-4 hover:text-brand-deep"
            >
              политикой конфиденциальности
            </Link>
          </label>
        </div>
        {errors.consent ? (
          <p
            id={`${idFor("consent")}-error`}
            role="alert"
            className="mt-2 text-sm font-semibold text-brand-deep"
          >
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className={cn(buttonPrimary, "w-full sm:w-auto")}>
          Отправить заявку
          <ButtonArrow />
        </button>
        <p className="text-xs text-mute">
          <span aria-hidden className="text-brand">
            *
          </span>{" "}
          — обязательные поля
        </p>
      </div>
    </form>
  );
}
