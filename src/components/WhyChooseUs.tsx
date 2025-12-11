import { Compass, BadgeCheck, Zap, Headphones } from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "Tailored Recommendations",
    description: "Personalized suggestions based on your interests and travel style",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Partners",
    description: "Verified accommodations and experienced travel operators",
  },
  {
    icon: Zap,
    title: "Fast & Secure Bookings",
    description: "Simple, secure process that takes just minutes to complete",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance throughout your entire journey",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-sea-light via-transparent to-mint-light rounded-full blur-3xl opacity-30 animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider animate-fade-in opacity-0">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
            We Make Travel{" "}
            <span className="text-gradient-tropical">Smoother</span>
          </h2>
          <p className="text-muted-foreground text-lg animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
            More enjoyable experiences from start to finish
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group relative animate-fade-in opacity-0"
              style={{ animationDelay: `${0.2 + index * 0.15}s` }}
            >
              <div className="flex gap-5 p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card hover:shadow-travel-md hover:border-primary/20 transition-all duration-500">
                {/* Animated Icon Container */}
                <div className="shrink-0 relative">
                  <div className="w-14 h-14 rounded-xl bg-sea-light flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <reason.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  {/* Ping animation on hover */}
                  <div className="absolute inset-0 rounded-xl bg-primary/30 animate-ping opacity-0 group-hover:opacity-100" style={{ animationDuration: "1.5s" }} />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
