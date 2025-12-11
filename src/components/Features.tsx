import { Waves, Mountain, Building2, TreePine, Crown } from "lucide-react";

const experiences = [
  {
    icon: Waves,
    title: "Beachside Retreats",
    description: "Crystal-clear waters and pristine sandy shores await you",
    gradient: "from-primary to-cyan-400",
  },
  {
    icon: Mountain,
    title: "Mountain Escapes",
    description: "Stunning views and fresh mountain air for your soul",
    gradient: "from-secondary to-emerald-400",
  },
  {
    icon: Building2,
    title: "Cultural City Tours",
    description: "Vibrant energy and rich heritage in every corner",
    gradient: "from-coral to-orange-400",
  },
  {
    icon: TreePine,
    title: "Eco-Friendly Stays",
    description: "Nature getaways close to the wild and wonderful",
    gradient: "from-secondary to-teal-400",
  },
  {
    icon: Crown,
    title: "Luxury Resorts",
    description: "The ultimate comfort and world-class amenities",
    gradient: "from-primary to-indigo-400",
  },
];

const Features = () => {
  return (
    <section className="py-24 lg:py-32 bg-gradient-sunset" id="experiences">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider animate-fade-in opacity-0">
            Featured Experiences
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
            Find Experiences That{" "}
            <span className="text-gradient-ocean">Inspire</span> You
          </h2>
          <p className="text-muted-foreground text-lg animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
            Discover adventures tailored to your travel style
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {experiences.map((experience, index) => (
            <div
              key={experience.title}
              className={`group relative p-8 rounded-3xl bg-card shadow-travel-sm hover:shadow-travel-lg transition-all duration-500 hover:-translate-y-2 animate-zoom-in opacity-0 overflow-hidden ${
                index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`relative inline-flex p-4 rounded-2xl bg-gradient-to-br ${experience.gradient} mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <experience.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="relative font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {experience.title}
              </h3>
              <p className="relative text-muted-foreground leading-relaxed">
                {experience.description}
              </p>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
