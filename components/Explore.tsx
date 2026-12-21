import { places } from "@/data/site";
import { asset } from "@/lib/asset";

export function Explore() {
  return (
    <section id="explore" className="explore">
      <div id="explore-bg" className="fill">
        <img className="cover" src={asset("/assets/explore-sunset.webp")} alt="" loading="lazy" />
      </div>
      <div className="fill explore-shade" />
      <div className="explore-inner">
        <div className="explore-copy" data-rise>
          <h2>
            Explore Aruba’s<span>Best Destinations</span>
          </h2>
          <p>From Arikok National Park to Eagle Beach, your Jeep is the key to unforgettable experiences.</p>
          <a className="btn btn-red" href="#reserve">Discover Aruba →</a>
        </div>
        <div className="places" data-rise>
          {places.map((place) => (
            <figure key={place.name} style={{ transform: `rotate(${place.rotate}deg)` }}>
              <img
                src={asset(place.image)}
                alt={place.name}
                width={150}
                height={150}
                style={{ objectPosition: place.position }}
                loading="lazy"
              />
              <figcaption>{place.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
