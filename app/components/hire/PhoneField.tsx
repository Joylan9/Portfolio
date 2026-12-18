'use client';

import { CountryCode, getCountries, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js/min";
import { useEffect, useId, useMemo, useRef, useState } from "react";

/** Countries not offered in the picker. */
const EXCLUDED: CountryCode[] = ['PK'];
const DEFAULT_COUNTRY: CountryCode = 'IN';

export interface Country { code: CountryCode; name: string; dial: string }

let cache: Country[] | null = null;
export const getCountryList = (): Country[] => {
  if (cache) return cache;
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  cache = getCountries()
    .filter((c) => !EXCLUDED.includes(c))
    .map((code) => ({ code, name: names.of(code) ?? code, dial: `+${getCountryCallingCode(code)}` }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return cache;
};

/** Returns the number in international format, or null if it is not valid. */
export const toInternational = (country: CountryCode, raw: string) => {
  const p = parsePhoneNumberFromString(raw, country);
  if (!p || !p.isValid() || EXCLUDED.includes(p.country as CountryCode)) return null;
  return p.formatInternational();
};

const Flag = ({ code }: { code: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/flags/${code}.svg`} alt="" width={24} height={16} loading="lazy"
    className="h-4 w-6 shrink-0 rounded-[2px] object-cover" />
);

interface Props {
  id: string;
  name: string;
  countryName: string;
  error?: string;
  errorId: string;
  inputClass: string;
}

/**
 * Phone number with a searchable country picker (flag + calling code).
 * The selected country goes in a hidden input so the form reads it.
 */
const PhoneField = ({ id, name, countryName, error, errorId, inputClass }: Props) => {
  const countries = useMemo(() => getCountryList(), []);
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRY);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const current = countries.find((c) => c.code === country)!;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, '');
    if (!q) return countries;
    return countries.filter((c) =>
      c.name.toLowerCase().includes(q) || c.dial.slice(1).startsWith(q) || c.code.toLowerCase() === q);
  }, [countries, query]);

  const openList = () => {
    setQuery('');
    setActive(Math.max(0, countries.findIndex((c) => c.code === country)));
    setOpen(true);
  };
  const close = (focusButton = true) => {
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  };
  const choose = (c: Country) => {
    setCountry(c.code);
    close(false);
    document.getElementById(id)?.focus();
  };

  // Focus the search box on open; close on outside click.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    // Capture phase: the homepage form layer stops bubbling to keep clicks off the 3D scene.
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (filtered[active]) choose(filtered[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  // If someone pastes a full international number, switch the country to match.
  const onPhoneBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value.trim();
    if (!v.startsWith('+')) return;
    const p = parsePhoneNumberFromString(v);
    if (p?.country && !EXCLUDED.includes(p.country)) {
      setCountry(p.country);
      e.currentTarget.value = p.formatNational();
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      <label htmlFor={id} className="text-[15px] text-white/85">Phone number</label>
      <input type="hidden" name={countryName} value={country} />
      <div className="mt-2 flex gap-2">
        <button ref={buttonRef} type="button"
          aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
          aria-label={`Country code: ${current.name} ${current.dial}. Change country`}
          onClick={() => (open ? close() : openList())}
          onKeyDown={(e) => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); openList(); } }}
          className="flex min-h-12 shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-[16px] text-white transition-transform duration-100 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60">
          <Flag code={current.code} />
          <span>{current.dial}</span>
          <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <input id={id} name={name} type="tel" inputMode="tel" autoComplete="tel-national" required
          placeholder="Phone number"
          aria-invalid={!!error} aria-describedby={error ? errorId : undefined}
          onBlur={onPhoneBlur}
          className={`${inputClass} !mt-0 min-w-0 flex-1`} />
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-white/15 bg-[#141414] sm:right-auto sm:w-[340px]">
          <input ref={searchRef} type="text" value={query} placeholder="Search country or code"
            role="combobox" aria-expanded="true" aria-controls={listId} aria-autocomplete="list"
            aria-activedescendant={filtered[active] ? `${listId}-${filtered[active].code}` : undefined}
            aria-label="Search country or calling code"
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onSearchKey}
            className="block w-full border-b border-white/10 bg-transparent px-4 py-3 text-[16px] text-white placeholder:text-white/40 outline-none" />
          <ul ref={listRef} id={listId} role="listbox" aria-label="Countries"
            className="max-h-64 overflow-y-auto overscroll-contain py-1">
            {filtered.length === 0 && <li className="px-4 py-3 text-[15px] text-white/50">No country found</li>}
            {filtered.map((c, i) => (
              <li key={c.code} id={`${listId}-${c.code}`} data-index={i} role="option" aria-selected={c.code === country}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(c)}
                className={`flex min-h-11 cursor-pointer items-center gap-3 px-4 text-[15px] ${i === active ? 'bg-white/10' : ''} ${c.code === country ? 'text-white' : 'text-white/80'}`}>
                <Flag code={c.code} />
                <span className="flex-1 truncate">{c.name}</span>
                <span className="text-white/55">{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {error && <p id={errorId} className="mt-2 text-[14px] text-[#ffb3b3]">{error}</p>}
    </div>
  );
};

export default PhoneField;
