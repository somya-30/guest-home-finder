import { useState } from "react";
import { useLocation } from "wouter";
import { Building, MapPin, Search, Filter, Star, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_PGS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const featuredPGs = MOCK_PGS.slice(0, 3);

  const [searchQuery, setSearchQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (genderFilter) params.set("gender", genderFilter);
    setLocation(`/search?${params.toString()}`);
  };

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden flex items-center justify-center min-h-[85vh]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero.jpg" 
            alt="Luxury PG Building" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="bg-background/50 backdrop-blur-md mb-6 py-2 px-4 text-sm border-secondary text-secondary-foreground font-medium rounded-full">
                ✨ Premium Co-living Spaces
              </Badge>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white dark:text-foreground drop-shadow-md">
                Find Your <br/>
                <span className="text-secondary">Perfect Home</span> <br/>
                Away From Home
              </h1>
              
              <p className="text-lg md:text-xl text-white/90 dark:text-muted-foreground mb-10 max-w-2xl font-light">
                Discover curated, fully-furnished paying guest accommodations and co-living spaces designed for modern professionals and students.
              </p>

              {/* Search Widget */}
              <div className="glass-panel p-3 rounded-2xl md:rounded-full flex flex-col md:flex-row gap-3 items-center max-w-4xl shadow-2xl">
                <div className="flex-1 flex items-center gap-3 px-4 w-full md:w-auto md:border-r border-border/50">
                  <MapPin className="text-muted-foreground" size={20} />
                  <Input 
                    placeholder="Search by city, locality or landmark" 
                    className="border-0 bg-transparent focus-visible:ring-0 text-base shadow-none px-0"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                
                <div className="hidden md:flex flex-1 items-center gap-3 px-4 w-full md:w-auto border-r border-border/50">
                  <Building className="text-muted-foreground" size={20} />
                  <select 
                    value={genderFilter}
                    onChange={(e) => setGenderFilter(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-0 bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Gender Preference</option>
                    <option value="Male">Boys Only</option>
                    <option value="Female">Girls Only</option>
                    <option value="Co-ed">Co-ed</option>
                  </select>
                </div>

                <Button 
                  size="lg" 
                  className="w-full md:w-auto rounded-xl md:rounded-full px-8 gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold text-base shadow-lg"
                  onClick={handleSearch}
                >
                  <Search size={18} />
                  Find PGs
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-secondary">Properties</span></h2>
              <p className="text-muted-foreground text-lg max-w-2xl">Handpicked spaces with top-notch amenities, verified owners, and excellent community reviews.</p>
            </div>
            
            <Link href="/search">
              <Button variant="outline" className="mt-6 md:mt-0 rounded-full gap-2 group">
                View All Listings 
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPGs.map((pg, idx) => (
              <motion.div 
                key={pg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                {/* Image Gallery Mockup */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={pg.images[0]} 
                    alt={pg.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-white/90 text-black hover:bg-white backdrop-blur-sm border-none shadow-sm">
                      {pg.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="shadow-sm">
                      {pg.gender}
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={16} className="text-secondary" />
                      <span className="text-sm font-medium">{pg.location}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold font-serif line-clamp-1 group-hover:text-secondary transition-colors" title={pg.title}>
                      {pg.title}
                    </h3>
                    <div className="flex items-center gap-1 bg-primary/5 text-primary px-2 py-1 rounded-md text-sm font-semibold">
                      <Star size={14} className="fill-secondary text-secondary" />
                      {pg.rating}
                    </div>
                  </div>

                  <div className="flex items-end justify-between mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                      <p className="text-2xl font-bold">₹{pg.price.toLocaleString('en-IN')}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                    </div>
                    
                    <Link href={`/pg/${pg.id}`}>
                      <Button className="rounded-xl px-6 bg-primary hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
                  </div>

                  {/* Amenities preview */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                    {pg.amenities.slice(0, 3).map(amenity => (
                      <span key={amenity} className="text-xs text-muted-foreground bg-secondary/10 px-2 py-1 rounded-md">
                        {amenity}
                      </span>
                    ))}
                    {pg.amenities.length > 3 && (
                      <span className="text-xs text-muted-foreground bg-secondary/10 px-2 py-1 rounded-md">
                        +{pg.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Value Prop Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Choose <span className="text-secondary">BookMyPG</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Verified Listings", desc: "Every property is physically verified by our team ensuring exactly what you see is what you get." },
              { title: "Zero Brokerage", desc: "Connect directly with owners. No hidden fees, no brokerage charges, complete transparency." },
              { title: "Premium Amenities", desc: "From high-speed WiFi to daily housekeeping, enjoy a hassle-free living experience." }
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold font-serif mb-4 text-secondary">{feature.title}</h3>
                <p className="text-primary-foreground/70 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}