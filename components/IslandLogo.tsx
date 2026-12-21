import { asset } from "@/lib/asset";

export function IslandLogo({ className }: { className: string }) {
  return (
    <span className={`island-logo ${className}`}>
      <img src={asset("/assets/logo-island-flag-alpha.png")} alt="" />
      <span>Jeep</span>
    </span>
  );
}
