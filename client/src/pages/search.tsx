import { useState, useMemo, useEffect } from "react";
import { MOCK_PGS } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  Search, 
  MapPin, 
  Star, 
  Filter,
  Users,
  ChevronRight,
  Wifi,
  Wind,
  Coffee
} from "lucide-react";
import { Link, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchPage() {
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const initialQ = searchParams.get("q") || "";
  const initialGender = searchParams.get("gender") || null;

  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [genderFilter, setGenderFilter] = useState<string | null>(initialGender);

  useEffect(() => {
    setSearchQuery(initialQ);
    setGenderFilter(initialGender);
  }, [initialQ, initialGender]);

  const filteredPGs = useMemo(() => {
    return MOCK_PGS.filter(pg => {
      const matchesSearch = pg.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           pg.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGender = genderFilter ? pg.gender === genderFilter : true;
      return matchesSearch && matchesGender;
    });
  }, [searchQuery, genderFilter]);

  return (
    <div className="min-h-screen bg-muted/30 pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Header & Search */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold font-serif mb-6">Browse <span className="text-secondary">Properties</span></h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input 
                placeholder="Search by city, locality or PG name..." 
                className="pl-12 h-14 rounded-2xl bg-background border-none shadow-sm text-lg focus-visible:ring-secondary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 lg:col-span-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              <Button 
                variant={genderFilter === null ? "secondary" : "outline"}
                className="rounded-full px-6"
                onClick={() => setGenderFilter(null)}
              >
                All
              </Button>
              <Button 
                variant={genderFilter === "Male" ? "secondary" : "outline"}
                className="rounded-full px-6"
                onClick={() => setGenderFilter("Male")}
              >
                Boys
              </Button>
              <Button 
                variant={genderFilter === "Female" ? "secondary" : "outline"}
                className="rounded-full px-6"
                onClick={() => setGenderFilter("Female")}
              >
                Girls
              </Button>
              <Button 
                variant={genderFilter === "Co-ed" ? "secondary" : "outline"}
                className="rounded-full px-6"
                onClick={() => setGenderFilter("Co-ed")}
              >
                Co-ed
              </Button>
              <Button variant="ghost" className="rounded-full px-4 text-muted-foreground">
                <Filter size={18} className="mr-2" /> More Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-muted-foreground mb-6 font-medium">
          Showing {filteredPGs.length} properties in Madhya Pradesh
        </p>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPGs.map((pg, idx) => (
              <motion.div
                key={pg.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Link href={`/pg/${pg.id}`}>
                  <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl cursor-pointer bg-background">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <img 
                        src={pg.images[0]} 
                        alt={pg.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge className="bg-white/90 text-black hover:bg-white border-none shadow-sm backdrop-blur-sm">
                          {pg.type}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge variant="secondary" className="shadow-sm">
                          {pg.gender}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold font-serif group-hover:text-secondary transition-colors truncate">
                          {pg.title}
                        </h3>
                        <div className="flex items-center gap-1 text-primary font-bold">
                          <Star size={14} className="fill-secondary text-secondary" />
                          {pg.rating}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                        <MapPin size={14} className="text-secondary" />
                        {pg.location}
                      </div>

                      <div className="flex gap-3 mb-6">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                          <Wifi size={12} /> WiFi
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                          <Wind size={12} /> AC
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                          <Coffee size={12} /> Food
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <div>
                          <p className="text-2xl font-bold">₹{pg.price.toLocaleString('en-IN')}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                        </div>
                        <Button variant="ghost" className="p-0 hover:bg-transparent text-secondary group-hover:translate-x-1 transition-transform">
                          <ChevronRight size={24} />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredPGs.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No Properties Found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search keywords.</p>
            <Button 
              variant="outline" 
              className="mt-6 rounded-full"
              onClick={() => {
                setSearchQuery("");
                setGenderFilter(null);
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}