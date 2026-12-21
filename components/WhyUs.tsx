import { Icon } from "@/components/icons";

const reasons = [
  { icon: "truck", label: "Free Delivery & Pickup" },
  { icon: "chat", label: "24/7 WhatsApp Support" },
  { icon: "shield", label: "No Hidden Fees" },
  { icon: "star", label: "Local & Family-Run" },
] as const;

export function WhyUs() {
  return (
    <section id="why" className="why">
      <h2>Why Choose Us?</h2>
      <div className="reasons">
        {reasons.map(({ icon, label }) => (
          <div key={label} data-rise>
            <Icon name={icon} size={34} color="#418FDE" strokeWidth={1.8} />
            <strong>{label}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
