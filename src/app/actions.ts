"use server";

import { z } from "zod";
import { publicClient } from "@/lib/supabase/public";

const item = z.object({
  name: z.string().max(200),
  code: z.string().max(40).nullable(),
  variant: z.record(z.string(), z.string().max(200)),
  quantity: z.number().int().min(1).max(9999),
});

const schema = z.object({
  type: z.enum(["pedido", "mayorista", "contacto"]),
  customer_name: z.string().trim().max(120).optional().default(""),
  business_name: z.string().trim().max(160).optional().default(""),
  location: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  email: z.union([z.literal(""), z.string().trim().email().max(160)]).optional().default(""),
  business_type: z.string().trim().max(80).optional().default(""),
  interests: z.string().trim().max(400).optional().default(""),
  message: z.string().trim().max(3000).optional().default(""),
  products: z.array(item).max(200).optional(),
  website: z.string().optional(), // honeypot
});

export type InquiryInput = z.input<typeof schema>;
export type InquiryResult = { ok: true; stored: boolean } | { ok: false; error: string };

/**
 * Registra una consulta (pedido del carrito, formulario mayorista o de contacto).
 * Si Supabase no está configurado, responde `stored: false` y la interfaz
 * ofrece continuar por WhatsApp.
 */
export async function submitInquiry(input: InquiryInput): Promise<InquiryResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Revisá los datos ingresados." };
  const d = parsed.data;
  if (d.website) return { ok: true, stored: false }; // bot

  if (d.type !== "pedido") {
    if (d.customer_name.length < 2) return { ok: false, error: "Ingresá tu nombre." };
    if (!d.phone && !d.email) return { ok: false, error: "Dejanos un teléfono o un email para responderte." };
  }

  const sb = publicClient();
  if (!sb) return { ok: true, stored: false };

  const message = [d.interests && `Productos de interés: ${d.interests}`, d.message].filter(Boolean).join("\n\n");
  const { error } = await sb.from("inquiries").insert({
    type: d.type,
    customer_name: d.customer_name || null,
    business_name: d.business_name || null,
    location: d.location || null,
    phone: d.phone || null,
    email: d.email || null,
    business_type: d.business_type || null,
    products: d.products ?? null,
    message: message || null,
    status: "nuevo",
  });
  if (error) {
    console.error("[inquiry]", error.message);
    return { ok: false, error: "No pudimos registrar la consulta. Probá nuevamente o escribinos por WhatsApp." };
  }
  return { ok: true, stored: true };
}
