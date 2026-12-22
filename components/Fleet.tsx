import { Icon } from "@/components/icons";
import { fleet, insurance, type Car } from "@/data/fleet";
import { asset } from "@/lib/asset";

function Price({ car }: { car: Car }) {
  if (car.pricing === "daily") {
    return (
      <>
        <div className="price-daily">
          <span>From</span>
          <strong>{car.day}</strong>
          <span>/ day</span>
        </div>
        <span className="price-small">{car.week} / 7 days</span>
      </>
    );
  }
  const seasons = [
    { label: "Low season", ...car.low },
    { label: "High season", ...car.high },
  ];
  return (
    <div className="price-seasonal">
      {seasons.map((season) => (
        <div className="season" key={season.label}>
          <span className="season-label">
            {season.label}
            <span>{season.dates}</span>
          </span>
          <span className="season-price">
            <span>
              <strong>{season.price}</strong> <span className="season-unit">{car.unit}</span>
            </span>
            <span className="season-week">{season.week}</span>
          </span>
        </div>
      ))}
      <span className="season-note">{car.note}</span>
    </div>
  );
}

function CarCard({ car }: { car: Car }) {
  return (
    <article className="car">
      <div className="car-photo">
        <img
          className="cover"
          src={asset(car.photo)}
          alt={car.name}
          style={{ objectPosition: car.photoPosition }}
          loading="lazy"
        />
        <span className="car-available">Available</span>
      </div>
      <div className="car-body">
        <span className="car-kind">{car.kind}</span>
        <h3>{car.name}</h3>
        <div className="car-specs">
          {car.specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
        <Price car={car} />
        <div className="car-actions">
          <a className="btn car-view" href="#reserve">{car.viewLabel}</a>
          <a className="btn btn-red" href="#reserve">Book Now →</a>
        </div>
      </div>
    </article>
  );
}

export function Fleet() {
  return (
    <section id="fleet" className="fleet">
      <div className="fleet-heading">
        <h2>Our Fleet</h2>
      </div>
      <p className="fleet-subtitle">Choose the perfect ride for your adventure</p>
      <div id="fleet-track">
        {fleet.map((car) => (
          <CarCard key={car.name} car={car} />
        ))}
      </div>
      <div className="fleet-perks">
        <span>
          <Icon name="truck" color="#FBE122" />
          FREE delivery &amp; pickup
        </span>
        <span>
          <Icon name="shield" color="#FBE122" />
          Taxes &amp; basic insurance included
        </span>
        <span>
          <Icon name="card" color="#FBE122" />
          Credit card payments <span className="yellow">+10%</span>
        </span>
      </div>
      <div className="insurance">
        <h3>Additional Insurance</h3>
        <p className="insurance-intro">
          <strong>Collision Damage Waiver (CDW)</strong> reduces what you pay if the vehicle is damaged in a collision
          during your rental.
        </p>
        <div className="insurance-cards">
          {insurance.map(({ vehicles, day, deductible }) => (
            <article className="insurance-card" key={vehicles}>
              <div className="insurance-title">
                <span>CDW</span>
                <h4>{vehicles}</h4>
              </div>
              <div className="insurance-facts">
                <span>
                  <span>Price</span>
                  <strong>
                    {day}
                    <small> / day</small>
                  </strong>
                </span>
                <span className="deductible">
                  <span>Max deductible</span>
                  <strong>{deductible}</strong>
                </span>
              </div>
              <span className="insurance-note">Optional · Add at booking</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
