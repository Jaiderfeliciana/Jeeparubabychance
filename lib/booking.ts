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
 * Emails the booking through Web3Forms (https://web3forms.com) to the inbox its key belongs to.
 * Throws unless the service explicitly confirms it accepted the booking.
 */
export async function sendBooking({ subject, customerEmail, details }: Booking) {
  const { Email: _, ...rows } = details;
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: site.bookingFormKey,
      subject,
      from_name: `${site.name} website`,
      ...rows,
      email: customerEmail, // also makes "Reply" go to the customer
    }),
    signal: AbortSignal.timeout(15_000),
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
