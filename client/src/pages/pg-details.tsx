import { useParams, Link } from "wouter";
import { MOCK_PGS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  MapPin,
  Star,
  CheckCircle2,
  Users,
  Calendar,
  Shield,
  Coffee,
  Wifi,
  Wind,
  Dumbbell,
  Tv,
  ArrowLeft
} from "lucide-react";
import { motion } from "framer-motion";

const amenityIcons: Record<string, React.ReactNode> = {
  "High-speed WiFi": <Wifi size={20} />,
  "WiFi": <Wifi size={20} />,
  "Air Conditioning": <Wind size={20} />,
  "AC": <Wind size={20} />,
  "Central AC": <Wind size={20} />,
  "Daily Housekeeping": <CheckCircle2 size={20} />,
  "Premium Meals": <Coffee size={20} />,
  "Meals Included": <Coffee size={20} />,
  "Gourmet Meals": <Coffee size={20} />,
  "In-house Gym": <Dumbbell size={20} />,
  "Smart TV": <Tv size={20} />,
  "Security 24/7": <Shield size={20} />,
};

export default function PGDetails() {
  const { id } = useParams<{ id: string }>();
  const pg = MOCK_PGS.find(p => p.id === id) || MOCK_PGS[0]; // Fallback to first if not found for mockup
  const { toast } = useToast();

  const handleBooking = () => {
    toast({
      title: "Booking Request Sent!",
      description: `Your request for ${pg.title} has been sent to the owner. You will be notified once approved.`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Gallery Header */}
      <div className="relative h-[50vh] md:h-[60vh] w-full bg-black">
        <Link href="/">
          <Button variant="outline" size="icon" className="absolute top-6 left-6 z-20 rounded-full bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-black">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full overflow-hidden gap-1">
          <img 
            src={pg.images[0]} 
            alt={pg.title} 
            className="w-full h-full object-cover"
          />
          <div className="hidden md:grid grid-rows-2 gap-1">
            <img 
              src={pg.images[1]} 
              alt={`${pg.title} room 2`} 
              className="w-full h-full object-cover"
            />
            <div className="relative w-full h-full">
              <img 
                src={pg.images[0]} 
                alt={`${pg.title} room 3`} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors">
                <span className="text-white font-medium text-lg border-b-2 border-secondary pb-1">View All Photos</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-between items-start mb-6"
            >
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/90 border-none">{pg.type}</Badge>
                  <Badge variant="outline">{pg.gender}</Badge>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2 text-foreground">{pg.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin size={18} />
                  <span>{pg.location}</span>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-bold text-lg mb-1 shadow-md">
                  <Star size={16} className="fill-secondary text-secondary" />
                  {pg.rating}
                </div>
                <span className="text-sm text-muted-foreground underline cursor-pointer">{pg.reviews} reviews</span>
              </div>
            </motion.div>

            <hr className="my-8 border-border" />

            {/* Description */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold font-serif mb-4">About this space</h2>
              <p className="text-muted-foreground leading-relaxed text-lg font-light">
                {pg.description}
              </p>
            </section>

            {/* Amenities */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold font-serif mb-6">Premium Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                {pg.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/5 text-primary">
                      {amenityIcons[amenity] || <CheckCircle2 size={20} />}
                    </div>
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Booking Card Sidebar */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-28"
            >
              <Card className="border-border shadow-xl rounded-2xl overflow-hidden glass-panel">
                <CardContent className="p-0">
                  <div className="bg-primary p-6 text-primary-foreground">
                    <p className="text-sm opacity-80 mb-1">Monthly Rent</p>
                    <p className="text-4xl font-bold font-serif">
                      ₹{pg.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4 mb-6">
                      <div className="grid grid-cols-2 gap-4 border border-border rounded-xl p-1 relative">
                        <div className="absolute inset-y-0 left-1/2 w-px bg-border"></div>
                        <div className="p-3">
                          <p className="text-xs font-bold uppercase text-muted-foreground mb-1 flex items-center gap-1"><Calendar size={12}/> Move-in</p>
                          <Input type="date" className="border-0 p-0 h-auto font-medium focus-visible:ring-0 shadow-none text-foreground" />
                        </div>
                        <div className="p-3">
                          <p className="text-xs font-bold uppercase text-muted-foreground mb-1 flex items-center gap-1"><Users size={12}/> Duration</p>
                          <select className="w-full bg-transparent border-0 p-0 font-medium focus:ring-0 outline-none text-foreground cursor-pointer">
                            <option>6 Months</option>
                            <option>11 Months</option>
                            <option>1 Year+</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Base Rent x 1 month</span>
                        <span>₹{pg.price.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Security Deposit (Refundable)</span>
                        <span>₹{(pg.price * 2).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Platform Fee</span>
                        <span>₹0 <span className="line-through text-xs ml-1 opacity-50">₹999</span></span>
                      </div>
                      <hr className="border-border my-2" />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total Payable Now</span>
                        <span>₹{(pg.price * 3).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <Button 
                      className="w-full text-lg py-6 rounded-xl bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold shadow-lg shadow-secondary/20"
                      onClick={handleBooking}
                      data-testid="button-book-now"
                    >
                      Request Booking
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-4">You won't be charged yet</p>
                  </div>
                </CardContent>
              </Card>

              {/* Owner Info */}
              <div className="mt-6 flex items-center gap-4 p-4 border border-border rounded-2xl bg-card">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                  {pg.owner.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold flex items-center gap-2">
                    {pg.owner.name}
                    {pg.owner.verified && <CheckCircle2 size={16} className="text-green-500 fill-green-100" />}
                  </h4>
                  <p className="text-xs text-muted-foreground">Joined {pg.owner.joinedDate}</p>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}