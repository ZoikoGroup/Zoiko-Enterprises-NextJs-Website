"use client";

import { Send } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { enquiryEndpoint } from "@/lib/site";

type Purpose = { value: string; label: string };
type Status = "idle" | "sending" | "sent" | "failed" | "offline";

const field = "mt-2 block w-full rounded-xl border-[1.5px] border-[#7f98a4] bg-white px-4 py-3 text-navy transition-colors hover:border-navy focus-visible:border-emerald aria-invalid:border-[#b3261e]";

const checks: Record<string, (v: string) => string> = {
  purpose: (v) => (v ? "" : "Choose what your enquiry is about."),
  name: (v) => (v.trim() ? "" : "Enter your name."),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? "" : "Enter an email address, like name@company.com."),
  message: (v) => (v.trim().length >= 10 ? "" : "Tell us a little more, in at least 10 characters."),
};

function PurposeFromUrl({ allowed, onPick }: { allowed: string[]; onPick: (v: string) => void }) {
  const value = useSearchParams().get("purpose");
  useEffect(() => { if (value && allowed.includes(value)) onPick(value); }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

export default function EnquiryForm({ purposes, messageHint }: { purposes: Purpose[]; messageHint: string }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [purpose, setPurpose] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const check = (name: string, value: string) => setErrors((e) => ({ ...e, [name]: checks[name]?.(value) ?? "" }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const found = Object.fromEntries(Object.entries(checks).map(([k, f]) => [k, f(data[k] ?? "")]));
    setErrors(found);
    const first = Object.keys(checks).find((k) => found[k]);
    if (first) { (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    if (data.website) return; // Hidden trap field: only bots fill it in.
    if (!enquiryEndpoint) { setStatus("offline"); return; }
    setStatus("sending");
    try {
      const { website: _trap, ...payload } = data;
      const res = await fetch(enquiryEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent"); form.current?.reset(); setPurpose("");
    } catch { setStatus("failed"); }
  }

  const bind = (name: string) => ({
    id: `${id}${name}`, name, className: field, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${id}${name}-e` : undefined,
    // Clear a fixed error while typing, so the layout does not shift under the Send button.
    onInput: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { if (errors[name]) check(name, e.currentTarget.value); },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { if (e.target.value) check(name, e.target.value); },
  });
  const error = (name: string) => errors[name] && <p id={`${id}${name}-e`} className="mt-2 text-[0.9375rem] font-medium text-[#b3261e]">{errors[name]}</p>;
  const label = "font-semibold";

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-6 rounded-card bg-white p-6 ring-1 ring-line sm:grid-cols-2 sm:p-9">
      <Suspense><PurposeFromUrl allowed={purposes.map((p) => p.value)} onPick={(v) => { setPurpose(v); setErrors((e) => ({ ...e, purpose: "" })); }} /></Suspense>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}purpose`} className={label}>What is it about?</label>
        <select {...bind("purpose")} value={purpose} onChange={(e) => { setPurpose(e.target.value); check("purpose", e.target.value); }}>
          <option value="">Choose one</option>
          {purposes.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
        {error("purpose")}
      </div>
      <div><label htmlFor={`${id}name`} className={label}>Your name</label><input {...bind("name")} autoComplete="name" />{error("name")}</div>
      <div><label htmlFor={`${id}email`} className={label}>Email</label><input {...bind("email")} type="email" autoComplete="email" />{error("email")}</div>
      <div className="sm:col-span-2"><label htmlFor={`${id}company`} className={label}>Company <span className="font-normal text-slate">(optional)</span></label><input id={`${id}company`} name="company" className={field} autoComplete="organization" /></div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}message`} className={label}>Message</label>
        <p className="text-[0.9375rem] text-slate">{messageHint}</p>
        <textarea {...bind("message")} rows={5} />{error("message")}
      </div>
      <div hidden><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="text-[0.9375rem] text-slate sm:col-span-2">We use these details only to handle this enquiry, never for marketing. Read the <Link href="/privacy/" className="font-semibold text-emerald underline underline-offset-4">privacy notice</Link>.</p>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70 sm:w-auto">{status === "sending" ? "Sending" : "Send enquiry"}<Send size={17} aria-hidden="true" /></button>
        <div role="status" className="mt-4 empty:hidden">
          {status === "sent" && <p className="rounded-xl bg-mist p-4 font-medium text-emerald-deep">Enquiry sent. Thank you. An enquiry does not guarantee onboarding or a commitment.</p>}
          {status === "failed" && <p className="rounded-xl bg-[#fdeceb] p-4 font-medium text-[#8c1d18]">Your enquiry was not sent. Your text is still here, so check your connection and try again.</p>}
          {status === "offline" && <p className="rounded-xl bg-[#fdf1df] p-4 font-medium">Online enquiries are not open yet, so nothing was sent. Please check back soon.</p>}
        </div>
      </div>
    </form>
  );
}
