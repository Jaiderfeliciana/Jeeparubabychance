"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import {
  airlines,
  carTypes,
  dropOffLocations,
  flightCodes,
  hotels,
  pickupLocations,
  times,
  type OptionGroup,
} from "@/data/booking";
import { allCountries, commonCountries, type Country } from "@/data/countries";
import { site } from "@/data/site";

/** Lines of the booking email, in order. Each name matches a form control below. */
const emailFields = [
  ["carType", "Car type"],
  ["pickupDate", "Pickup date"],
  ["pickupTime", "Pickup time"],
  ["pickupLocation", "Pickup location"],
  ["returnDate", "Return date"],
  ["returnTime", "Return time"],
  ["dropOffLocation", "Drop off location"],
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["email", "Email"],
  ["phone", "Phone number"],
  ["passengers", "Number of passengers"],
  ["birthDate", "Driver’s birth date (23+)"],
  ["airline", "Flight airline"],
  ["flightNumber", "Flight number"],
  ["hotel", "Apartment / hotel"],
] as const;

function bookingMailto(form: HTMLFormElement) {
  const data = new FormData(form);
  // The phone number has two controls (country code and number) sharing one name.
  const value = (name: string) => data.getAll(name).filter(Boolean).join(" ");
  const rows = emailFields.map(([name, label]) => `${label}: ${value(name) || "—"}`);
  const who = [value("firstName"), value("lastName")].filter(Boolean).join(" ");
  const subject = `New online booking — ${value("carType") || "Car"}${who ? ` — ${who}` : ""}`;
  const body = `New booking request from the ${site.name} website\n\n${rows.join("\n")}\n`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Field({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={wide ? "field field-wide" : "field"}>
      <span>
        {label}
        <span className="required"> *</span>
      </span>
      {children}
    </label>
  );
}

function Input(props: ComponentProps<"input">) {
  return <input className="control" required {...props} />;
}

type SelectProps = { name: string; placeholder: string; options?: string[]; groups?: OptionGroup[] };

function Select({ name, placeholder, options = [], groups = [] }: SelectProps) {
  return (
    <select className="control" name={name} required defaultValue="">
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
      {groups.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

function CountryOptions({ label, countries }: { label: string; countries: Country[] }) {
  return (
    <optgroup label={label}>
      {countries.map(({ name, code }) => (
        <option key={name} value={code}>{`${name} (${code})`}</option>
      ))}
    </optgroup>
  );
}

function StepHeading({ step, title, hint }: { step: number; title: string; hint: string }) {
  return (
    <div className="step-heading">
      <span className="step-number">{step}</span>
      <div>
        <strong>{title}</strong>
        <span>{hint}</span>
      </div>
    </div>
  );
}

export function BookingForm() {
  const [mailto, setMailto] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = bookingMailto(event.currentTarget);
    setMailto(url);
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.click();
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-grid" data-rise>
        <StepHeading step={1} title="Rental details" hint="When and where you need your Jeep" />
        <div className="field-wide">
          <Field label="Car type">
            <Select name="carType" placeholder="Choose your car" options={carTypes} />
          </Field>
        </div>
        <div className="trip-box">
          <strong>
            <Icon name="pin" size={16} color="#418FDE" />
            Pickup
          </strong>
          <Field label="Pickup date">
            <Input name="pickupDate" type="date" />
          </Field>
          <Field label="Pickup time">
            <Select name="pickupTime" placeholder="Choose a time" options={times} />
          </Field>
          <Field label="Pickup location">
            <Select name="pickupLocation" placeholder="Choose a location" options={pickupLocations} />
          </Field>
        </div>
        <div className="trip-box">
          <strong>
            <Icon name="flag" size={16} color="#EF3340" />
            Return
          </strong>
          <Field label="Return date">
            <Input name="returnDate" type="date" />
          </Field>
          <Field label="Return time">
            <Select name="returnTime" placeholder="Choose a time" options={times} />
          </Field>
          <Field label="Drop off location">
            <Select name="dropOffLocation" placeholder="Choose a location" options={dropOffLocations} />
          </Field>
        </div>
      </div>
      <span className="form-divider" />
      <div className="form-grid" data-rise>
        <StepHeading step={2} title="Personal information" hint="Main driver must be 23 or older" />
        <Field label="First name">
          <Input name="firstName" type="text" />
        </Field>
        <Field label="Last name">
          <Input name="lastName" type="text" />
        </Field>
        <Field label="Email">
          <Input name="email" type="email" placeholder="you@email.com" />
        </Field>
        <Field label="Phone number" wide>
          <div className="phone">
            <select className="control" name="phone" required aria-label="Country code" defaultValue="+1">
              <CountryOptions label="Most common" countries={commonCountries} />
              <CountryOptions label="All countries & islands" countries={allCountries} />
            </select>
            <Input name="phone" type="tel" placeholder="123 456 7890" />
          </div>
        </Field>
        <Field label="Number of passengers">
          <Select name="passengers" placeholder="Select" options={["1", "2", "3", "4", "5"]} />
        </Field>
        <Field label="Driver’s birth date (23+)">
          <Input name="birthDate" type="date" />
        </Field>
        <Field label="Flight airline">
          <Select name="airline" placeholder="Choose your airline" groups={airlines} />
        </Field>
        <Field label="Flight number">
          <Input
            name="flightNumber"
            type="text"
            list="flight-codes"
            autoComplete="off"
            placeholder="e.g. AA 1234 or n/a"
          />
          <datalist id="flight-codes">
            {flightCodes.map(({ code, airline }) => (
              <option key={code} value={code}>{airline}</option>
            ))}
          </datalist>
        </Field>
        <Field label="Apartment / hotel">
          <Select name="hotel" placeholder="Choose your hotel or condo" groups={hotels} />
        </Field>
      </div>
      <div className="form-actions" data-rise>
        <span>
          <Icon name="lock" size={16} color="#418FDE" />
          Your details are kept private
        </span>
        <button className="btn btn-red" type="submit">
          Book Now
          <Icon name="arrow" size={18} strokeWidth={2.5} />
        </button>
      </div>
      {mailto && (
        <p className="form-thanks" role="status">
          Thank you! Your reservation request was received — we’ll confirm by email shortly.
          <span>
            Your email app should open with your booking — press Send to finish. Didn’t open?{" "}
            <a href={mailto} target="_blank" rel="noopener">Click here to email your booking</a> to {site.email}
          </span>
        </p>
      )}
    </form>
  );
}
