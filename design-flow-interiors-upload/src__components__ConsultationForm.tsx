"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert } from "lucide-react";

const projectTypes = ["Living room", "Kitchen", "Bedroom", "Bathroom", "Whole home", "Office or commercial space", "Something else"];
const packageNames = ["Design consultation", "Full design", "Design & build", "Not sure yet"];
const budgets = ["Under ₦5 million", "₦5 – 15 million", "₦15 – 40 million", "Over ₦40 million", "I'd like advice"];

type Errors = Partial<Record<"name" | "email" | "phone" | "type" | "message", string>>;

export function ConsultationForm() {
  const [ready, setReady] = useState(false); // blocks submits before hydration, so details never end up in the URL
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [pkg, setPkg] = useState("Not sure yet");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReady(true);
    const p = new URLSearchParams(window.location.search).get("package");
    if (p && packageNames.includes(p)) setPkg(p);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) next.email = "Enter an email address like name@example.com.";
    if (v("phone").replace(/\D/g, "").length < 7) next.phone = "Enter a phone number we can call you on.";
    if (!v("type")) next.type = "Choose the space you'd like help with.";
    if (v("message").length < 10) next.message = "Tell us a little about the project (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSentTo(v("name").split(" ")[0]);
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (sentTo) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-sand bg-ivory p-8 outline-none sm:p-12">
        <h2 className="display text-[2.6rem] leading-tight">Thank you, {sentTo}<br /><em>your request is in</em></h2>
        <p className="mt-5 max-w-md text-walnut">On a live site, the studio would receive your request and call within one working day to arrange a visit.</p>
        <p className="mt-3 text-sm text-walnut">This is a demonstration: nothing was sent or stored.</p>
        <button type="button" onClick={() => setSentTo(null)} className="btn-light mt-8">Send another request</button>
      </div>
    );
  }

  const field = (name: keyof Errors) => ({
    name,
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const Err = ({ name }: { name: keyof Errors }) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-[#a4352b]">
        <CircleAlert size={15} aria-hidden="true" />{errors[name]}
      </p>
    ) : null;
  const label = "text-sm font-semibold";

  return (
    <form noValidate method="post" action="#" onSubmit={onSubmit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Your name</label>
        <input {...field("name")} autoComplete="name" className="field" />
        <Err name="name" />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input {...field("email")} type="email" autoComplete="email" className="field" />
        <Err name="email" />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone or WhatsApp</label>
        <input {...field("phone")} type="tel" autoComplete="tel" className="field" />
        <Err name="phone" />
      </div>
      <div>
        <label htmlFor="location" className={label}>Where is the property? <span className="font-normal text-walnut">(optional)</span></label>
        <input name="location" id="location" placeholder="e.g. Lekki, Ikoyi, Abuja" className="field" />
      </div>
      <div>
        <label htmlFor="type" className={label}>Space</label>
        <select {...field("type")} defaultValue="" className="field cursor-pointer">
          <option value="" disabled>Choose one</option>
          {projectTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
        <Err name="type" />
      </div>
      <div>
        <label htmlFor="package" className={label}>Service</label>
        <select name="package" id="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className="field cursor-pointer">
          {packageNames.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Approximate budget <span className="font-normal text-walnut">(optional)</span></legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="cursor-pointer">
              <input type="radio" name="budget" value={b} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border border-espresso/20 px-4 text-[0.95rem] transition-colors peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass-deep">
                {b}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Tell us about the project</label>
        <textarea {...field("message")} rows={4} placeholder="The rooms, what isn't working, what you'd love…" className="field resize-y" />
        <Err name="message" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={!ready} className="btn-dark disabled:cursor-wait disabled:opacity-60">Request a consultation</button>
        <p className="text-sm text-walnut">Demonstration form: nothing is sent or stored.</p>
      </div>
    </form>
  );
}
