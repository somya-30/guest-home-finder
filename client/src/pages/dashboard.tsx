import { useState } from "react";
import { MOCK_USER, MOCK_PGS } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Building, Heart, CheckCircle2, XCircle, Clock, Settings, Plus, LayoutDashboard, MapPin, Edit3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [role, setRole] = useState<'Tenant' | 'Owner' | 'Admin'>('Tenant');

  return (
    <div className="container mx-auto px-4 py-12 pb-24 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold font-serif mb-2 text-gradient">Welcome back, {MOCK_USER.name.split(' ')[0]}</h1>
          <p className="text-muted-foreground text-lg">Manage your {role.toLowerCase()} account and preferences here.</p>
        </div>
        <div className="bg-muted p-2 rounded-xl flex gap-2 w-fit shadow-inner">
          {(['Tenant', 'Owner', 'Admin'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${role === r ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {r} View
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={role}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {role === 'Tenant' && <TenantDashboard />}
          {role === 'Owner' && <OwnerDashboard />}
          {role === 'Admin' && <AdminDashboard />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ... TenantDashboard stays largely same ...

function OwnerDashboard() {
  const [properties, setProperties] = useState(MOCK_PGS.slice(0, 2));
  const [editingPg, setEditingPg] = useState<any>(null);
  const [isAddingPg, setIsAddingPg] = useState(false);
  const [newPg, setNewPg] = useState({ title: "", location: "", price: 0 });
  const { toast } = useToast();
  
  const handleSave = () => {
    setProperties(prev => prev.map(p => p.id === editingPg.id ? editingPg : p));
    setEditingPg(null);
    toast({
      title: "Property Updated",
      description: "Changes have been saved successfully.",
    });
  };

  const handleAddPg = () => {
    const id = properties.length + 1;
    const property = {
      ...MOCK_PGS[0],
      id,
      ...newPg,
      images: [MOCK_PGS[0].images[0]]
    };
    setProperties(prev => [...prev, property]);
    setIsAddingPg(false);
    setNewPg({ title: "", location: "", price: 0 });
    toast({
      title: "Property Added",
      description: "Your new PG listing has been created.",
    });
  };

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-none shadow-md bg-primary text-primary-foreground">
          <CardHeader className="pb-2"><CardTitle className="text-sm opacity-80 uppercase">Properties</CardTitle></CardHeader>
          <CardContent><div className="text-4xl font-bold font-serif">{properties.length}</div></CardContent>
        </Card>
        <Card className="rounded-2xl border-none shadow-md bg-card">
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground uppercase">Revenue</CardTitle></CardHeader>
          <CardContent><div className="text-4xl font-bold font-serif text-secondary">₹1.8L</div></CardContent>
        </Card>
        <Card className="rounded-2xl border-none shadow-md bg-card">
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground uppercase">Occupancy</CardTitle></CardHeader>
          <CardContent><div className="text-4xl font-bold font-serif">82%</div></CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold font-serif">My Properties</h2>
        <Button className="rounded-xl gap-2 bg-primary" onClick={() => setIsAddingPg(true)}>
          <Plus size={16} /> Add PG
        </Button>
      </div>

      <div className="grid gap-6">
        {properties.map(pg => (
          <Card key={pg.id} className="rounded-2xl shadow-sm border-border overflow-hidden">
            <div className="flex flex-col md:flex-row p-4 gap-6 items-center">
              <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                <img src={pg.images[0]} alt={pg.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold">{pg.title}</h3>
                    <p className="text-muted-foreground text-sm flex items-center gap-1"><MapPin size={14}/> {pg.location}</p>
                  </div>
                  <Badge className="bg-green-50 text-green-700 border-green-200">Active</Badge>
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <Button variant="secondary" size="sm" className="rounded-lg gap-2" onClick={() => setEditingPg(pg)}>
                    <Edit3 size={14}/> Edit Details
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add PG Dialog */}
      <Dialog open={isAddingPg} onOpenChange={setIsAddingPg}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Add New Property</DialogTitle>
            <DialogDescription>Enter the details for your new PG listing.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input placeholder="e.g. Sunset Luxury PG" value={newPg.title} onChange={e => setNewPg({...newPg, title: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input placeholder="e.g. Arera Colony, Bhopal" value={newPg.location} onChange={e => setNewPg({...newPg, location: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Monthly Price (₹)</Label>
              <Input type="number" placeholder="15000" onChange={e => setNewPg({...newPg, price: Number(e.target.value)})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddingPg(false)}>Cancel</Button>
            <Button onClick={handleAddPg} className="bg-primary">Create Listing</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingPg} onOpenChange={() => setEditingPg(null)}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Edit Property</DialogTitle>
            <DialogDescription>Update your PG listing details.</DialogDescription>
          </DialogHeader>
          {editingPg && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={editingPg.title} onChange={e => setEditingPg({...editingPg, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input value={editingPg.location} onChange={e => setEditingPg({...editingPg, location: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Monthly Price (₹)</Label>
                <Input type="number" value={editingPg.price} onChange={e => setEditingPg({...editingPg, price: Number(e.target.value)})} />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingPg(null)}>Cancel</Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AdminDashboard() {
  const [approvals, setApprovals] = useState([
    { id: 1, name: "New Horizon Hostel", owner: "Ramesh K.", time: "2 hours ago" },
    { id: 2, name: "Lakeside Suites", owner: "Suresh M.", time: "5 hours ago" }
  ]);
  const { toast } = useToast();

  const handleApprove = (id: number) => {
    setApprovals(prev => prev.filter(a => a.id !== id));
    toast({
      title: "Listing Approved",
      description: "The property is now live on the platform.",
    });
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Users", val: "1,248" },
          { label: "PGs", val: "342" },
          { label: "Pending", val: approvals.length, highlight: true },
          { label: "Revenue", val: "₹4.2M" }
        ].map((s, i) => (
          <Card key={i} className={`rounded-2xl border-none shadow-sm ${s.highlight ? 'bg-secondary text-secondary-foreground' : 'bg-card'}`}>
            <CardHeader className="pb-2"><CardTitle className="text-sm uppercase tracking-wider opacity-80">{s.label}</CardTitle></CardHeader>
            <CardContent><div className="text-3xl font-bold font-serif">{s.val}</div></CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-2xl border-border shadow-sm overflow-hidden">
        <CardHeader className="bg-primary/5 border-b border-border pb-4">
          <CardTitle className="font-serif">Pending Approvals</CardTitle>
          <CardDescription>Review new property listings.</CardDescription>
        </CardHeader>
        <div className="divide-y divide-border">
          {approvals.map(a => (
            <div key={a.id} className="p-6 flex flex-col md:flex-row justify-between items-center gap-4 hover:bg-muted/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><Building /></div>
                <div>
                  <h4 className="font-bold text-lg">{a.name}</h4>
                  <p className="text-sm text-muted-foreground">By {a.owner} • {a.time}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" className="text-rose-500 hover:bg-rose-50">Reject</Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-6" onClick={() => handleApprove(a.id)}>Approve</Button>
              </div>
            </div>
          ))}
          {approvals.length === 0 && <div className="p-12 text-center text-muted-foreground font-serif text-xl italic">All clear! No pending approvals.</div>}
        </div>
      </Card>
    </div>
  );
}

// ... TenantDashboard stays here (rest of file) ...
function TenantDashboard() {
  const savedPGs = MOCK_PGS.filter(pg => MOCK_USER.saved.includes(pg.id));
  
  return (
    <div className="space-y-8">
      <Tabs defaultValue="bookings" className="w-full">
        <TabsList className="bg-primary/5 p-1 h-auto rounded-xl">
          <TabsTrigger value="bookings" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md">
            <LayoutDashboard className="w-4 h-4 mr-2" />
            My Bookings
          </TabsTrigger>
          <TabsTrigger value="saved" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md">
            <Heart className="w-4 h-4 mr-2" />
            Saved PGs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="mt-6">
          <div className="grid gap-6">
            {MOCK_USER.bookings.map((booking, i) => {
              const pg = MOCK_PGS.find(p => p.id === booking.pgId);
              if(!pg) return null;
              
              return (
                <Card key={i} className="overflow-hidden border-border/50 shadow-md rounded-2xl">
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-64 h-48 md:h-auto shrink-0 relative">
                      <img src={pg.images[0]} alt={pg.title} className="w-full h-full object-cover" />
                      <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground border-none">
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold font-serif">{pg.title}</h3>
                          <span className="text-sm text-muted-foreground font-mono">#{booking.id}</span>
                        </div>
                        <p className="text-muted-foreground flex items-center gap-1 mb-4">
                          <MapPin size={14}/> {pg.location}
                        </p>
                      </div>
                      <div className="flex justify-end gap-3">
                        <Button variant="outline" className="rounded-xl">Details</Button>
                        <Button className="bg-primary rounded-xl px-8">Pay Rent</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="saved" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedPGs.map(pg => (
              <Card key={pg.id} className="overflow-hidden border-border rounded-2xl">
                <div className="aspect-video relative">
                  <img src={pg.images[0]} alt={pg.title} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold text-lg truncate mb-1">{pg.title}</h3>
                  <p className="text-muted-foreground text-sm flex items-center gap-1 mb-3"><MapPin size={14}/> {pg.location}</p>
                  <Button variant="secondary" className="w-full rounded-xl">View Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}