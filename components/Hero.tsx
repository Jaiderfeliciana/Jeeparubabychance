import { asset } from "@/lib/asset";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div id="hero-bg" className="fill">
        <img className="cover" src={asset("/assets/hero-jeep-coast.webp")} alt="" fetchPriority="high" />
      </div>
      <div className="fill hero-shade" />
      <div className="hero-inner">
        <div id="hero-copy" className="hero-copy">
          <h1>
            Jeep Rental<span>Aruba</span>
          </h1>
          <p className="hero-tagline">Your Island. Your Adventure.</p>
          <p className="hero-text">
            Explore Aruba in style with our Jeep rentals. Free delivery to your hotel, the airport or cruise port.
          </p>
          <a className="btn btn-red hero-book" href="#fleet">Book Your Jeep Today →</a>
        </div>
      </div>
      <div className="hero-road" aria-hidden="true">
        <div id="hero-dash" />
      </div>
      <div id="hero-jeep" aria-hidden="true">
        <img src={asset("/assets/jeep-softtop.png")} alt="" />
      </div>
    </section>
  );
}
