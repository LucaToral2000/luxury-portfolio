"use client";

import { useActionState, useEffect, useState } from "react";
import { sendBrief, type ContactState } from "@/app/actions/contact";
import EmailLink from "@/components/EmailLink";
import type { Dictionary } from "@/content/types";
import { track } from "@/lib/track";

type Props = { form: Dictionary["contact"]["form"]; emailCode: string };

const selectArrow =
  `appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2712%27%20height=%278%27%3E%3Cpath%20d=%27M1%201l5%205%205-5%27%20stroke=%27%23a3a3a3%27%20fill=%27none%27/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_1.1rem_center] bg-no-repeat pr-10`;

const field =
  "w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-neutral-600 transition-colors duration-300 focus:border-white/50 focus:outline-none";

export default function ContactForm({ form, emailCode }: Props) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendBrief, { status: "idle" });
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- marca de tiempo anti-bots, solo en el navegador
    setStartedAt(String(Date.now()));
  }, []);

  useEffect(() => {
    if (state.status === "sent") track("generate_lead");
  }, [state.status]);

  const bad = (name: string) => state.status === "invalid" && state.fields?.includes(name);
  const border = (name: string) => (bad(name) ? "border-red-400/70" : "border-white/15");

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-white/15 p-8 md:p-10">
        <p className="mb-3 text-2xl font-light">{form.sent}</p>
        <p className="text-neutral-400">{form.sentText}</p>
      </div>
    );
  }

  return (
    <form action={action} aria-busy={pending} className="grid gap-5">
      {/* Trampa para bots: invisible para personas */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-neutral-400">
          {form.name}
          <input name="name" required maxLength={120} autoComplete="name" aria-invalid={bad("name")} className={`${field} ${border("name")}`} />
        </label>
        <label className="grid gap-2 text-sm text-neutral-400">
          {form.email}
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            aria-invalid={bad("email")}
            className={`${field} ${border("email")}`}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-neutral-400">
          <span>
            {form.brand} <span className="text-neutral-600">({form.brandHint})</span>
          </span>
          <input name="brand" maxLength={120} autoComplete="organization" className={`${field} ${border("brand")}`} />
        </label>
        <label className="grid gap-2 text-sm text-neutral-400">
          {form.type}
          <select name="type" required defaultValue="" aria-invalid={bad("type")} className={`${field} ${border("type")} ${selectArrow}`}>
            <option value="" disabled>
              {form.choose}
            </option>
            {form.types.map((t) => (
              <option key={t.value} value={t.value} className="bg-black">
                {t.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-sm text-neutral-400">
        {form.message}
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          placeholder={form.messageHint}
          aria-invalid={bad("message")}
          className={`${field} ${border("message")} resize-y`}
        />
      </label>

      <label className="grid gap-2 text-sm text-neutral-400">
        <span>
          {form.files} <span className="text-neutral-600">({form.brandHint})</span>
        </span>
        <input
          name="files"
          type="url"
          maxLength={500}
          placeholder={form.filesHint}
          aria-invalid={bad("files")}
          className={`${field} ${border("files")}`}
        />
      </label>

      <div aria-live="polite" className="text-sm">
        {state.status === "invalid" && <p className="text-red-300">{form.errorGeneric}</p>}
        {(state.status === "fallback" || state.status === "error") && (
          <p className="text-neutral-300">
            {form.fallback} <EmailLink code={emailCode} className="underline underline-offset-4" />
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center rounded-full bg-white px-8 text-sm tracking-wide text-black transition duration-500 hover:bg-neutral-200 disabled:opacity-60"
        >
          {pending ? (
            form.sending
          ) : (
            <>
              {form.submit}
              <span aria-hidden className="ml-2">
                ↗
              </span>
            </>
          )}
        </button>
        <p className="text-sm text-neutral-500">{form.privacy}</p>
      </div>
    </form>
  );
}
