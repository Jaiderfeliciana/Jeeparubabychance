import { BookingForm } from "@/components/BookingForm";
import { Icon } from "@/components/icons";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

const perks = ["Free delivery & pickup", "Taxes & basic insurance included", "CDW available at booking"];

export function BookingSection() {
  return (
    <section id="reserve" className="booking">
      <div className="booking-card">
        <aside className="booking-aside" style={{ backgroundImage: `url("${asset("/assets/hero-jeep-coast.webp")}")` }}>
          <span className="fill booking-aside-shade" aria-hidden="true" />
          <div className="booking-aside-inner">
            <div>
              <span className="booking-badge">Book in 2 minutes</span>
              <h2>
                Reserve Your Jeep <span className="script">Now</span>
              </h2>
              <p>Tell us your trip and we’ll have your Jeep ready and waiting — confirmed by email.</p>
            </div>
            <ul>
              {perks.map((perk) => (
                <li key={perk}>
                  <Icon name="check" size={20} color="#FBE122" strokeWidth={2.5} />
                  {perk}
                </li>
              ))}
            </ul>
            <a className="btn btn-outline booking-whatsapp" href={site.whatsappUrl}>
              <Icon name="chat" size={18} color="#FBE122" />
              Questions? WhatsApp us
            </a>
          </div>
        </aside>
        <BookingForm />
      </div>
    </section>
  );
}
