import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

import logo from "@/assets/company-logo.webp.asset.json";
import { company, contacts, navItems } from "@/content/site";

import { Container, FieldValue } from "./primitives";

const columnTitle = "text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-snow/50";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-snow">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="block size-20 shrink-0 overflow-hidden rounded-full">
                <img
                  src={logo.url}
                  alt="Логотип ООО ЧОО «Альфа Охрана Групп»"
                  width={800}
                  height={800}
                  loading="lazy"
                  className="size-full scale-[1.02] object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="text-lg font-extrabold uppercase tracking-[0.05em]">
                  Альфа Охрана Групп
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-snow/55">
                  {company.kind}
                </p>
              </div>
            </div>
            <p className="mt-8 max-w-sm text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
              {company.slogan}.
            </p>
          </div>

          <nav aria-label="Навигация в подвале" className="lg:col-span-3">
            <p className={columnTitle}>Разделы</p>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-base font-semibold text-snow/80 transition-colors hover:text-snow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className={columnTitle}>Контакты</p>
            <ul className="mt-5 space-y-3">
              <li className="flex items-center gap-2">
                <Phone aria-hidden className="size-4 shrink-0 text-brand" />
                <FieldValue field={contacts.phone} tone="dark" />
              </li>
              <li className="flex items-center gap-2">
                <Mail aria-hidden className="size-4 shrink-0 text-brand" />
                <FieldValue field={contacts.email} tone="dark" />
              </li>
              <li className="flex items-center gap-2">
                <MapPin aria-hidden className="size-4 shrink-0 text-brand" />
                <FieldValue field={contacts.address} tone="dark" />
              </li>
            </ul>
            <div aria-label="Демонстрационные мессенджеры" className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 border border-snow/20 px-3 py-2 text-xs font-bold"><Send aria-hidden className="size-4 text-brand" />Telegram</span>
              <span className="inline-flex items-center gap-2 border border-snow/20 px-3 py-2 text-xs font-bold"><MessageCircle aria-hidden className="size-4 text-brand" />MAX</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-snow/50">
              Демонстрационные контакты — заменить перед запуском.
            </p>
            <p className="mt-5 text-base font-semibold text-snow/80">
              {company.city}, {company.region}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-snow/15 pt-7 text-sm text-snow/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName}
          </p>
          <Link
            to="/privacy"
            className="font-semibold text-snow/75 underline decoration-snow/30 underline-offset-4 transition-colors hover:text-snow hover:decoration-brand"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </Container>
    </footer>
  );
}
