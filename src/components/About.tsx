import { Globe, Heart, Shield } from "lucide-react";

const About = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="about">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-sea-light rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-mint-light rounded-full blur-3xl opacity-40 translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-left opacity-0" style={{ animationDelay: "0.1s" }}>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Travel Made{" "}
              <span className="text-gradient-tropical">Simple</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Traveling shouldn't feel complicated. We make it simple by bringing together the best destinations, beautiful stays, and curated experiences—all in one place.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether you're planning a weekend getaway or a dream vacation, we help you explore the world with ease and confidence.
            </p>
          </div>

          {/* Right - Feature Cards */}
          <div className="grid gap-6">
            {[
              {
                icon: Globe,
                title: "Global Reach",
                description: "Access destinations across 100+ countries worldwide",
                delay: "0.2s",
              },
              {
                icon: Heart,
                title: "Curated With Care",
                description: "Every experience is handpicked by travel experts",
                delay: "0.35s",
              },
              {
                icon: Shield,
                title: "Travel With Confidence",
                description: "Verified partners and secure bookings guaranteed",
                delay: "0.5s",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="group flex gap-5 p-6 rounded-2xl bg-card shadow-travel-sm hover:shadow-travel-md transition-all duration-500 hover:-translate-y-1 animate-fade-in-right opacity-0"
                style={{ animationDelay: item.delay }}
              >
                <div className="shrink-0 w-14 h-14 rounded-xl bg-gradient-ocean flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
