import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export function CallToAction() {
  return (
    <section className="cta">
      <div className="fill">
        <img className="cover" src={asset("/assets/cta-sunset2.png")} alt="" loading="lazy" />
      </div>
      <div className="fill cta-shade" />
      <div className="cta-inner">
        <h2>
          Your Aruba Adventure <span className="script">Starts Here</span>
        </h2>
        <div className="cta-actions">
          <a className="btn btn-yellow" href="#reserve">Book Now →</a>
          <a className="btn btn-outline" href={site.whatsappUrl}>WhatsApp Us</a>
        </div>
      </div>
    </section>
  );
}
