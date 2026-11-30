"use client";

import { useId, useMemo, useState } from "react";
import {
  COUNTRIES,
  DEFAULT_COUNTRY_ISO,
  POPULAR_ISO,
  findCountry,
  flagEmoji,
  joinPhone,
  splitPhone,
} from "@/data/country-codes";

type PhoneInputProps = {
  /** Name of the hidden field that carries the combined value, e.g. "+91 98765 43210". */
  name?: string;
  /** Initial combined value. Later changes are reported through `onChange`. */
  initialValue?: string;
  onChange?: (combined: string) => void;
  required?: boolean;
  placeholder?: string;
  /** Wrapper classes: sets the border, background and radius to match the host form. */
  className?: string;
  invalid?: boolean;
  describedBy?: string;
  id?: string;
};

/**
 * Phone field with a country-code picker covering every country.
 * Submits one combined value (country code + number) so existing endpoints keep working.
 */
export default function PhoneInput({
  name = "phone",
  initialValue = "",
  onChange,
  required = true,
  placeholder = "98765 43210",
  className = "",
  invalid,
  describedBy,
  id,
}: PhoneInputProps) {
  const autoId = useId();
  const inputId = id ?? `${autoId}-phone`;

  const initial = useMemo(
    () => splitPhone(initialValue, DEFAULT_COUNTRY_ISO),
    [initialValue],
  );
  const [iso, setIso] = useState(initial.iso);
  const [national, setNational] = useState(initial.national);

  const country = findCountry(iso);
  const combined = joinPhone(iso, national);

  const popular = POPULAR_ISO.map((code) => findCountry(code));

  const emit = (nextIso: string, nextNational: string) =>
    onChange?.(joinPhone(nextIso, nextNational));

  return (
    <div
      className={`pi ${className}`.trim()}
      data-invalid={invalid ? "true" : undefined}
    >
      <label className="pi-code">
        <span className="pi-flag" aria-hidden="true">
          {flagEmoji(country.iso)}
        </span>
        <span className="pi-dial">+{country.dial}</span>
        <svg
          className="pi-caret"
          viewBox="0 0 12 8"
          width="10"
          height="7"
          aria-hidden="true"
        >
          <path
            d="M1 1.5 6 6.5 11 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <select
          className="pi-select"
          aria-label="Country code"
          value={iso}
          onChange={(event) => {
            setIso(event.target.value);
            emit(event.target.value, national);
          }}
        >
          <optgroup label="Popular">
            {popular.map((c) => (
              <option key={`p-${c.iso}`} value={c.iso}>
                {flagEmoji(c.iso)} {c.name} (+{c.dial})
              </option>
            ))}
          </optgroup>
          <optgroup label="All countries">
            {COUNTRIES.map((c) => (
              <option key={c.iso} value={c.iso}>
                {flagEmoji(c.iso)} {c.name} (+{c.dial})
              </option>
            ))}
          </optgroup>
        </select>
      </label>

      <input
        id={inputId}
        className="pi-num"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={national}
        required={required}
        maxLength={18}
        pattern="[0-9 \-\(\)\.]{4,18}"
        title="Enter your phone number without the country code (digits only)"
        placeholder={placeholder}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => {
          setNational(event.target.value);
          emit(iso, event.target.value);
        }}
      />

      {name ? <input type="hidden" name={name} value={combined} /> : null}
    </div>
  );
}
