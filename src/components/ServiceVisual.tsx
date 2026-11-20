import type { Service } from "@/data/services";

/** Image du service, ou à défaut un panneau dégradé indigo avec son icône. */
const ServiceVisual = ({
  service,
  className = "",
  eager = false,
}: {
  service: Service;
  className?: string;
  eager?: boolean;
}) => {
  const Icon = service.icon;
  if (service.image) {
    return (
      <img
        src={service.image}
        alt={service.title}
        loading={eager ? undefined : "lazy"}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={service.title}
      className={`w-full h-full flex items-center justify-center relative overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(circle at 30% 20%, hsl(205 95% 65% / 0.55), transparent 55%), radial-gradient(circle at 80% 80%, hsl(266 85% 62% / 0.6), transparent 55%), linear-gradient(135deg, hsl(240 70% 30%), hsl(250 65% 22%))",
      }}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <Icon className="relative w-20 h-20 text-white/90 drop-shadow-[0_0_30px_rgba(160,170,255,0.8)]" strokeWidth={1.4} />
    </div>
  );
};

export default ServiceVisual;
