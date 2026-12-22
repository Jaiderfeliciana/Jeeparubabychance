import { FacebookIcon, Icon, InstagramIcon, TikTokIcon } from "@/components/icons";
import { IslandLogo } from "@/components/IslandLogo";
import { site } from "@/data/site";

const contacts = [
  { icon: "chat", label: `WhatsApp ${site.whatsappLabel}`, href: site.whatsappUrl },
  { icon: "phone", label: `Toll free ${site.tollFreeLabel}`, href: site.tollFreeUrl },
  { icon: "mail", label: site.email, href: `mailto:${site.email}` },
] as const;

const socials = [
  { name: "Facebook", href: site.facebook, icon: <FacebookIcon /> },
  { name: "Instagram", href: site.instagram, icon: <InstagramIcon /> },
  { name: "TikTok", href: site.tiktok, icon: <TikTokIcon /> },
];

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-stripe" />
      <div className="footer-grid">
        <div className="footer-brand">
          <IslandLogo className="island-logo-footer" />
          <span className="footer-by">by Chance</span>
          <span className="footer-motto">Explore · Drive · Enjoy</span>
        </div>
        <div className="footer-links">
          <strong>Quick Links</strong>
          <a href="#top">Home</a>
          <a href="#fleet">Our Fleet</a>
          <a href="#explore">Explore Aruba</a>
          <a href="#why">About Us</a>
          <a href="#reserve">Book Now</a>
        </div>
        <div className="footer-links">
          <strong>Contact Us</strong>
          {contacts.map(({ icon, label, href }) => (
            <a key={href} href={href}>
              <Icon name={icon} size={18} color="#FBE122" />
              {label}
            </a>
          ))}
          <span>
            <Icon name="pin" size={18} color="#FBE122" />
            {site.address}
          </span>
        </div>
        <div className="footer-links">
          <strong>Follow Us</strong>
          <div className="socials">
            {socials.map(({ name, href, icon }) => (
              <a
                key={name}
                className={name.toLowerCase()}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-legal">
        <span>© 2026 {site.name}. All rights reserved.</span>
        <span>Made &amp; powered by Jaider Feliciana</span>
      </div>
    </footer>
  );
}
