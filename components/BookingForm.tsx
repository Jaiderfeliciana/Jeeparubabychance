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
import { bookingLinks, readBooking, sendBooking } from "@/lib/booking";

type Status =
  | { step: "editing" | "sending" | "sent" }
  | { step: "failed"; links: ReturnType<typeof bookingLinks> };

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
        // Codes repeat (many countries share +1), so the country name is part of the value.
        <option key={name}>{`${name} (${code})`}</option>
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
  const [status, setStatus] = useState<Status>({ step: "editing" });
  const sending = status.step === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const booking = readBooking(form);
    setStatus({ step: "sending" });
    try {
      // Hidden field bots fill in. A browser's autofill can fill it too, so never claim success:
      // the customer gets the WhatsApp and email buttons instead.
      if (new FormData(form).get("website")) throw new Error("Spam check field was filled in");
      await sendBooking(booking);
      form.reset();
      setStatus({ step: "sent" });
    } catch (error) {
      console.error("Booking could not be sent:", error);
      setStatus({ step: "failed", links: bookingLinks(booking) });
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input className="bot-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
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
            <select className="control" name="phone" required aria-label="Country code" defaultValue="United States (+1)">
              <CountryOptions label="Most common" countries={commonCountries} />
              <CountryOptions label="All countries & islands" countries={allCountries} />
            </select>
            <Input name="phone" type="tel" placeholder="123 456 7890" />
          </div>
        </Field>
        <Field label="Number of passengers">
          <Select name="passengers" placeholder="Select" options={["1", "2", "3", "4", "5"]} />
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
        <label className="age-check">
          <input name="driverAge" type="checkbox" value="Yes" required />
          <span>
            I confirm the main driver is 23 or older
            <span className="required"> *</span>
          </span>
        </label>
      </div>
      <div className="form-actions" data-rise>
        <span>
          <Icon name="lock" size={16} color="#418FDE" />
          Your details are kept private
        </span>
        <button className="btn btn-red" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Book Now"}
          <Icon name="arrow" size={18} strokeWidth={2.5} />
        </button>
      </div>
      {status.step === "sent" && (
        <p className="form-message" role="status">
          Thank you! Your reservation request was received — we’ll confirm by email shortly.
        </p>
      )}
      {status.step === "failed" && (
        <div className="form-message form-failed" role="alert">
          <p>Your booking was not sent yet. Please send it to us with one of these — your details are already filled in:</p>
          <div>
            <a className="btn btn-red" href={status.links.whatsapp} target="_blank" rel="noopener">
              <Icon name="chat" size={18} />
              Send by WhatsApp
            </a>
            <a className="btn btn-yellow" href={status.links.email}>
              <Icon name="mail" size={18} />
              Send by email
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
