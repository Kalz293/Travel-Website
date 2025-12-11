import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const destinations = [{
  name: "Bali, Indonesia",
  tagline: "Island Paradise",
  price: "From $1,299",
  image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"
}, {
  name: "Maldives",
  tagline: "Ocean Bliss",
  price: "From $2,199",
  image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80"
}, {
  name: "Dubai, UAE",
  tagline: "Luxury & Adventure",
  price: "From $1,799",
  image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
}, {
  name: "Singapore",
  tagline: "Modern Marvel",
  price: "From $1,499",
  image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80"
}, {
  name: "Kerala, India",
  tagline: "Backwater Serenity",
  price: "From $899",
  image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80"
}, {
  name: "Thailand Islands",
  tagline: "Tropical Dreams",
  price: "From $1,099",
  image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80"
}];
const Destinations = () => {
  return <section className="py-24 lg:py-32 bg-muted/30" id="destinations">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-secondary font-medium text-sm uppercase tracking-wider animate-fade-in opacity-0">
              Popular Destinations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 animate-fade-in opacity-0" style={{
            animationDelay: "0.1s"
          }}>
              Traveler{" "}
              <span className="text-gradient-ocean">Favorites</span>
            </h2>
          </div>
          <Button variant="ghost" className="group self-start lg:self-auto animate-fade-in opacity-0" style={{
          animationDelay: "0.2s"
        }}>
            View All Destinations
            
          </Button>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination, index) => <div key={destination.name} className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer animate-zoom-in opacity-0" style={{
          animationDelay: `${0.1 + index * 0.1}s`
        }}>
              {/* Image */}
              <img src={destination.image} alt={destination.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent group-hover:from-foreground/95 transition-all duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-primary-foreground/80 text-sm mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <MapPin className="w-4 h-4" />
                  <span>{destination.tagline}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-primary-foreground mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {destination.name}
                </h3>
                <div className="flex items-center justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  <span className="text-primary-foreground/90 font-medium">
                    {destination.price}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <ArrowRight className="w-5 h-5 text-primary-foreground group-hover:-rotate-45 transition-transform duration-300" />
                  </div>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Destinations;