import { FlagHeart } from "@/components/icons";
import { IslandLogo } from "@/components/IslandLogo";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export function Header() {
  return (
    <header className="header">
      <a className="header-logo" href="#top" aria-label={site.name}>
        <span className="logo-jeeps">
          <FlagHeart />
          <img className="logo-gladiator" src={asset("/assets/jeep-gladiator.png")} alt="" />
          <img className="logo-wrangler" src={asset("/assets/logo-jeep-white2.png")} alt="" />
        </span>
        <span className="logo-name">
          <IslandLogo className="island-logo-header" />
          <span className="logo-by">by Chance</span>
        </span>
      </a>
      <nav className="nav">
        <a className="active" href="#top">Home</a>
        <a href="#fleet">Our Fleet</a>
        <a href="#explore">Explore Aruba</a>
        <a href="#why">About Us</a>
        <a href="#contact">Contact</a>
        <span className="languages">EN · ES · NL · PAP</span>
      </nav>
      <a className="btn btn-red header-book" href="#reserve">Book Now</a>
    </header>
  );
}
