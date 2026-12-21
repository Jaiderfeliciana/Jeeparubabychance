import { site } from "@/data/site";

/** Lines of the booking message, in order. Each name matches a control in BookingForm. */
const fields = [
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
  ["driverAge", "Main driver is 23 or older"],
  ["airline", "Flight airline"],
  ["flightNumber", "Flight number"],
  ["hotel", "Apartment / hotel"],
] as const;

export type Booking = { subject: string; customerEmail: string; details: Record<string, string> };

export function readBooking(form: HTMLFormElement): Booking {
  const data = new FormData(form);
  // The phone number has two controls (country code and number) sharing one name.
  const value = (name: string) => data.getAll(name).filter(Boolean).join(" ");
  return {
    subject: `New online booking — ${value("carType")} — ${value("firstName")} ${value("lastName")}`,
    customerEmail: value("email"),
    details: Object.fromEntries(fields.map(([name, label]) => [label, value(name) || "—"])),
  };
}

/**
 * Emails the booking to site.email through FormSubmit (https://formsubmit.co).
 * Throws unless the service explicitly confirms it accepted the booking.
 */
export async function sendBooking({ subject, customerEmail, details }: Booking) {
  const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...details, _subject: subject, _replyto: customerEmail, _template: "table" }),
    signal: AbortSignal.timeout(20_000),
  });
  const result = await response.json();
  if (!response.ok || String(result.success) !== "true") {
    throw new Error(result.message || `Booking service answered ${response.status}`);
  }
}

/** Links that carry the whole booking, for when automatic sending fails. */
export function bookingLinks({ subject, details }: Booking) {
  const rows = Object.entries(details).map(([label, value]) => `${label}: ${value}`);
  const text = encodeURIComponent(`New booking request from the ${site.name} website\n\n${rows.join("\n")}\n`);
  return {
    whatsapp: `${site.whatsappUrl}?text=${text}`,
    email: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${text}`,
  };
}
