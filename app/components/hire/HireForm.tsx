'use client';

import { useRef, useState } from "react";

import { CountryCode } from "libphonenumber-js/min";

import { HIRE } from "../../constants/story";
import PhoneField, { getCountryList, toInternational } from "./PhoneField";

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'name' | 'email' | 'phone' | 'need';
type Errors = Partial<Record<Field, string>>;

const ENDPOINT = 'https://api.web3forms.com/submit';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const inputClass =
  "mt-2 block w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[16px] text-white placeholder:text-white/35 " +
  "outline-none transition-colors focus:border-white/60 focus-visible:ring-2 focus-visible:ring-white/40 aria-[invalid=true]:border-[#ff8a8a]";

const chipClass =
  "inline-flex min-h-11 cursor-pointer items-center rounded-full border border-white/20 px-4 text-[15px] text-white/80 transition-[transform,colors] duration-100 " +
  "active:scale-[0.97] has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-[#0b1220] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white/60";

const validate = (data: FormData): Errors => {
  const e: Errors = {};
  const name = String(data.get('name') ?? '').trim();
  const email = String(data.get('email') ?? '').trim();
  const phone = String(data.get('phone') ?? '').trim();
  const country = String(data.get('country') ?? 'IN') as CountryCode;
  if (name.length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) e.email = 'Please enter a valid email so I can reply.';
  if (!phone) e.phone = 'Please enter your phone number.';
  else if (!toInternational(country, phone)) {
    const c = getCountryList().find((x) => x.code === country);
    e.phone = `That does not look like a valid ${c?.name ?? ''} number. Check the country code and digits.`;
  }
  if (!data.get('need')) e.need = 'Pick what you need, even roughly.';
  return e;
};

const ErrorText = ({ id, text }: { id: string; text?: string }) =>
  text ? <p id={id} className="mt-2 text-[14px] text-[#ffb3b3]">{text}</p> : null;

/** Freelance enquiry form. Sends to Joylan's inbox through Web3Forms. */
const HireForm = ({ idPrefix = 'hire' }: { idPrefix?: string }) => {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const doneRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const id = (f: string) => `${idPrefix}-${f}`;

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0] as Field | undefined;
    if (first) {
      (form.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    // Honeypot: real people never tick this hidden box.
    if (data.get('botcheck')) return;

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus('error');
      setMessage('The form is not connected yet. Please reach me on LinkedIn for now.');
      return;
    }

    const country = String(data.get('country')) as CountryCode;
    const countryName = getCountryList().find((c) => c.code === country)?.name ?? country;
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: `New project enquiry from ${data.get('name')} (joylan.dpdns.org)`,
          from_name: 'joylan.dpdns.org',
          name: data.get('name'),
          email: data.get('email'),
          phone: toInternational(country, String(data.get('phone'))),
          country: countryName,
          need: data.get('need'),
          timeline: data.get('timeline') || 'Not given',
          details: String(data.get('details') ?? '').trim() || 'Not given',
          botcheck: false,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || 'Send failed');
      setStatus('sent');
      form.reset();
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setStatus('error');
      setMessage('That did not go through. Please try again in a minute, or message me on LinkedIn.');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="py-6">
        <h3 ref={doneRef} tabIndex={-1} className="font-serif text-[clamp(28px,4vw,40px)] leading-[1.05] tracking-[-0.02em] text-white outline-none">
          Thank you. Your message is in my inbox.
        </h3>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.55] text-white/75">
          I read every enquiry myself and reply within 24 hours, usually sooner.
        </p>
        <button type="button" onClick={() => setStatus('idle')}
          className="mt-8 min-h-11 text-[15px] text-white underline underline-offset-4 active:scale-[0.97]">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Hire Joylan for a project" className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className="text-[15px] text-white/85">Your name</label>
          <input id={id('name')} name="name" type="text" autoComplete="name" required
            aria-invalid={!!errors.name} aria-describedby={errors.name ? id('name-err') : undefined} className={inputClass} />
          <ErrorText id={id('name-err')} text={errors.name} />
        </div>
        <div>
          <label htmlFor={id('email')} className="text-[15px] text-white/85">Email</label>
          <input id={id('email')} name="email" type="email" autoComplete="email" inputMode="email" required
            aria-invalid={!!errors.email} aria-describedby={errors.email ? id('email-err') : undefined} className={inputClass} />
          <ErrorText id={id('email-err')} text={errors.email} />
        </div>
      </div>

      <PhoneField id={id('phone')} name="phone" countryName="country" errorId={id('phone-err')}
        error={errors.phone} inputClass={inputClass} />

      <fieldset aria-describedby={errors.need ? id('need-err') : undefined}>
        <legend className="text-[15px] text-white/85">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {HIRE.needs.map((n) => (
            <label key={n} className={chipClass}>
              <input type="radio" name="need" value={n} className="sr-only" />
              {n}
            </label>
          ))}
        </div>
        <ErrorText id={id('need-err')} text={errors.need} />
      </fieldset>

      <fieldset>
        <legend className="text-[15px] text-white/85">When do you want to start? <span className="text-white/50">(optional)</span></legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {HIRE.timelines.map((t) => (
            <label key={t} className={chipClass}>
              <input type="radio" name="timeline" value={t} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={id('details')} className="text-[15px] text-white/85">
          Tell me about the project <span className="text-white/50">(optional)</span>
        </label>
        <textarea id={id('details')} name="details" rows={4}
          placeholder="What are you building, who is it for, and what does done look like?"
          className={`${inputClass} resize-y`} />
      </div>

      {/* Honeypot, hidden from people and screen readers. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={status === 'sending'}
          className="min-h-12 rounded-full bg-white px-8 text-[16px] font-medium text-[#0b1220] transition-transform duration-100 ease-out active:scale-[0.97] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
        <p className="text-[14px] text-white/55">Your details go only to my inbox.</p>
      </div>
      <p role="alert" className="text-[15px] text-[#ffb3b3] empty:hidden">{status === 'error' ? message : ''}</p>
    </form>
  );
};

export default HireForm;
