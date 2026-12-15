"use server";

import { headers } from "next/headers";
import { en as dict } from "@/content/en";

/**
 * Formulario de contacto. Envía el brief por email con la API de Resend.
 *
 * Variables de entorno (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY  → obligatoria para enviar. Sin ella el formulario muestra el email como alternativa.
 *   CONTACT_TO      → opcional, destinatario (por defecto el email de la web).
 *   CONTACT_FROM    → opcional, remitente verificado en Resend, p. ej. "lucatoral.com <brief@lucatoral.com>".
 *
 * Protección: validación en servidor, campo trampa para bots, tiempo mínimo de relleno
 * y límite de envíos por IP (en memoria: frena abusos simples; para más, Vercel Firewall).
 */

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "fallback" | "error";
  fields?: string[];
};

const LIMITS = { name: 120, email: 200, brand: 120, message: 4000, files: 500 };
const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");
// Para el asunto: sin saltos de línea ni caracteres de control (auditoría 15-12-2026).
const oneLine = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();

export async function sendBrief(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Bots: rellenan el campo oculto o envían al instante. Se responde "enviado" sin hacer nada.
  // Si falta la marca de tiempo (JavaScript desactivado) no se descarta: quedan el campo trampa y el límite por IP.
  const startedAt = Number(text(formData.get("startedAt")));
  if (text(formData.get("website")) || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "sent" };
  }

  const { types } = dict.contact.form;
  const data = {
    name: text(formData.get("name")),
    email: text(formData.get("email")),
    brand: text(formData.get("brand")),
    type: text(formData.get("type")),
    message: text(formData.get("message")),
    files: text(formData.get("files")),
  };

  const invalid: string[] = [];
  if (!data.name || data.name.length > LIMITS.name) invalid.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > LIMITS.email) invalid.push("email");
  if (data.brand.length > LIMITS.brand) invalid.push("brand");
  if (!types.some((t) => t.value === data.type)) invalid.push("type");
  if (data.message.length < 10 || data.message.length > LIMITS.message) invalid.push("message");
  if (data.files && (!/^https:\/\/\S+$/.test(data.files) || data.files.length > LIMITS.files)) invalid.push("files");
  if (invalid.length) return { status: "invalid", fields: invalid };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { status: "error" };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "fallback" };

  const typeLabel = types.find((t) => t.value === data.type)?.label ?? data.type;

  // Solo texto plano: nada de lo que escribe el visitante se interpreta como HTML.
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Brand: ${data.brand || "-"}`,
    `Need: ${typeLabel}`,
    `Files: ${data.files || "-"}`,
    "",
    data.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "lucatoral.com <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || dict.site.email],
        reply_to: data.email,
        subject: oneLine(`New brief: ${typeLabel} — ${data.brand || data.name}`).slice(0, 180),
        text: body,
      }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok ? { status: "sent" } : { status: "fallback" };
  } catch {
    return { status: "fallback" };
  }
}
