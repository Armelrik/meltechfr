/**
 * Fond indigo animé. Les halos colorés sont volontairement vifs :
 * c'est leur flou à travers les cartes « verre » qui crée l'effet glassmorphism.
 */
const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at 20% 0%, hsl(240 70% 22%) 0%, transparent 55%), radial-gradient(ellipse at 100% 60%, hsl(262 65% 20%) 0%, transparent 50%), linear-gradient(160deg, hsl(245 65% 10%) 0%, hsl(242 60% 13%) 45%, hsl(250 62% 9%) 100%)",
      }}
    />

    <div className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full blur-[110px] opacity-50 animate-float" style={{ background: "hsl(236 90% 60%)" }} />
    <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full blur-[110px] opacity-40 animate-float-delayed" style={{ background: "hsl(266 85% 60%)" }} />
    <div className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] rounded-full blur-[110px] opacity-30 animate-float-slow" style={{ background: "hsl(205 95% 58%)" }} />
    <div className="absolute top-2/3 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-25 animate-pulse-slow" style={{ background: "hsl(300 75% 60%)" }} />

    <div className="absolute inset-0 bg-grid-pattern opacity-[0.035]" />
    <div className="absolute inset-0 bg-noise opacity-[0.02]" />
  </div>
);

export default AnimatedBackground;
