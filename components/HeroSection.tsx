import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <div data-hero className="absolute inset-0 z-20 flex items-end pb-[14vh] md:items-center md:pb-0">
      <div className="container-x">
        <h1 className="h-display text-[clamp(2.75rem,7.6vw,7.5rem)] max-w-[14ch]">
          <span className="block overflow-hidden"><span data-hero-line className="block">Business IT, installed</span></span>
          <span className="block overflow-hidden"><span data-hero-line className="block text-silver/90">and looked after.</span></span>
        </h1>
        <p data-hero-fade className="mt-8 max-w-xl text-lg md:text-xl text-silver/90 leading-relaxed">
          Networks, Microsoft 365, servers, cameras and backups for small and mid-sized businesses. One team to call for all of it.
        </p>
        <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-primary">Get a Quote <ArrowRight size={16} /></a>
          <a href="#services" className="btn btn-ghost">Explore Our Services</a>
        </div>
      </div>
    </div>
  );
}
