"use client";

import { useState } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Linkedin, Check, Copy } from "lucide-react";
import { WhatsAppQR } from "@/components/QRCode";
import { VCardButton } from "@/components/VCardButton";
import { ContactForm } from "@/components/ContactForm";
import { CalendlyButton } from "@/components/CalendlyButton";
import { useI18n } from "@/lib/i18n";
import { personalInfo } from "@/lib/data";

const contactButtons = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    external: false,
    copyable: true,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: personalInfo.whatsapp,
    href: personalInfo.whatsappLink,
    external: true,
    copyable: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "@matias-aguero-ventrice",
    href: personalInfo.linkedinUrl,
    external: true,
    copyable: false,
  },
];

export function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent, value: string) => {
    e.preventDefault();
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const block = "relative overflow-hidden rounded-2xl border p-5 sm:p-6";
  const blockStyle = { backgroundColor: "var(--surface)", borderColor: "var(--border)" };

  return (
    <section id="contacto" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Bento: presentacion (4/6) + QR (2/6); tres canales (2/6 c/u); formulario (6/6) */}
        <div className="grid gap-4 lg:grid-cols-6">
          <motion.div
            className={`${block} lg:col-span-4 sm:p-8`}
            style={blockStyle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="pointer-events-none absolute top-0 left-0 -translate-x-1/3 -translate-y-1/2"
              style={{ width: 320, height: 320, background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)" }}
            />
            <div className="relative flex h-full flex-col justify-center">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl" style={{ color: "var(--text-primary)" }}>
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
                {t.contact.subtitle}
              </p>
            </div>
          </motion.div>

          <motion.div
            className={`${block} flex flex-col items-center justify-center gap-4 text-center lg:col-span-2`}
            style={blockStyle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <WhatsAppQR url={personalInfo.whatsappLink} size={100} />
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{t.contact.scanQr}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <VCardButton />
              <CalendlyButton />
            </div>
          </motion.div>

          {contactButtons.map((btn, i) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              target={btn.external ? "_blank" : undefined}
              rel={btn.external ? "noopener noreferrer" : undefined}
              onClick={btn.copyable ? (e) => handleCopy(e, btn.value) : undefined}
              className="border-glow-hover group relative flex flex-col items-center justify-center gap-2 rounded-2xl border p-5 text-center transition-colors sm:p-6 lg:col-span-2"
              style={{ ...blockStyle, color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 + i * 0.1 }}
            >
              <btn.icon className="h-6 w-6" style={{ color: "var(--accent)" }} />
              <span className="text-sm font-medium">{btn.label}</span>
              <span className="flex items-center gap-1 text-xs break-all" style={{ color: "var(--text-secondary)" }}>
                {btn.value}
                {btn.copyable && (
                  <Copy className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                )}
              </span>
            </motion.a>
          ))}

          <motion.div
            className={`${block} lg:col-span-6 sm:p-8`}
            style={blockStyle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto max-w-2xl [&>form]:mt-0">
              <ContactForm />
            </div>
          </motion.div>
        </div>

        {/* Toast de copiado */}
        <AnimatePresence>
          {copied && (
            <motion.div
              className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-lg border px-4 py-2.5 shadow-lg"
              style={{ backgroundColor: "var(--surface)", borderColor: "var(--accent)", color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <Check className="h-4 w-4" style={{ color: "var(--accent)" }} />
              <span className="text-sm">{t.contact.copied}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
