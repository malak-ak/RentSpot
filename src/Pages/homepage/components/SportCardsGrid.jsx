import React from "react";
import SportCard from "./SportCard";

const SPORTS = [
{
  id: "basketball",
  name: "Basketball",
  icon: "Circle",
  route: "/basketball-reservation",
  priceLabel: "From 0 DH/hr",
  accentColor: "#F59E0B",
  image: "https://images.unsplash.com/photo-1653712746236-1e921698ea05",
  imageAlt: "Indoor basketball court with hardwood floor, bright overhead lights, and orange basketball near the three-point line",
  description: "Reserve a full-size indoor basketball court for your team. Perfect for competitive games, training sessions, and recreational play with friends."
},
{
  id: "volleyball",
  name: "Volleyball",
  icon: "Volleyball",
  route: "/basketball-reservation",
  priceLabel: "From 0 DH/hr",
  accentColor: "#3B82F6",
  image: "https://images.unsplash.com/photo-1660291184610-2b9547f31765",
  imageAlt: "Outdoor beach volleyball court with white net, sandy surface, and blue sky in the background during daytime",
  description: "Enjoy professional volleyball courts with regulation nets and markings. Ideal for beach-style or indoor volleyball matches and tournaments."
},
{
  id: "padel",
  name: "Padel",
  icon: "Zap",
  route: "/basketball-reservation",
  priceLabel: "From 0 DH/hr",
  accentColor: "#10B981",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19b03ac8c-1766513141600.png",
  imageAlt: "Modern padel tennis court with glass walls, blue artificial turf, and professional lighting in an indoor sports facility",
  description: "Experience the fastest growing racket sport on our premium padel courts. Glass-walled courts with professional-grade surfaces for the ultimate game."
},
{
  id: "football",
  name: "Football",
  icon: "Trophy",
  route: "/basketball-reservation",
  priceLabel: "From 0 DH/hr",
  accentColor: "#EF4444",
  image: "https://images.unsplash.com/photo-1566167518935-71053f9b3af5",
  imageAlt: "Green football pitch with white field markings, goal posts, and stadium seating visible in the background under clear sky",
  description: "Book a full-size or 5-a-side football pitch for your squad. Floodlit facilities available for evening matches and weekend tournaments."
}];


const SportCardsGrid = () =>
<section className="px-4 md:px-6 lg:px-8 pb-16">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2
        className="text-2xl md:text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}>
        
          Choose Your Sport
        </h2>
        <p className="mt-2 text-slate-400 text-sm md:text-base">
          Select a sport to view available courts and start your booking
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {SPORTS?.map((sport, i) =>
      <SportCard key={sport?.id} sport={sport} index={i} />
      )}
      </div>
    </div>
  </section>;


export default SportCardsGrid;