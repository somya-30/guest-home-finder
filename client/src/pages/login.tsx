import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building, User, Lock, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent, role: string) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Welcome back!",
        description: `Successfully logged in as ${role}.`,
      });
      setLocation("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden glass-panel">
          <CardHeader className="bg-primary text-primary-foreground p-8 text-center">
            <CardTitle className="text-3xl font-serif">Sign In</CardTitle>
            <CardDescription className="text-primary-foreground/70">
              Access your BookMyPG account
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Tabs defaultValue="tenant" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-muted/50 rounded-xl p-1">
                <TabsTrigger value="tenant" className="rounded-lg gap-2">
                  <User size={16} /> Tenant
                </TabsTrigger>
                <TabsTrigger value="owner" className="rounded-lg gap-2">
                  <Building size={16} /> Owner
                </TabsTrigger>
              </TabsList>

              <TabsContent value="tenant">
                <form onSubmit={(e) => handleLogin(e, "Tenant")} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="t-email">Email</Label>
                    <Input id="t-email" type="email" placeholder="tenant@example.com" required className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="t-pass">Password</Label>
                    <Input id="t-pass" type="password" required className="rounded-xl h-12" />
                  </div>
                  <Button disabled={isLoading} className="w-full h-12 rounded-xl bg-primary text-lg font-bold gap-2">
                    {isLoading ? "Signing in..." : "Login as Tenant"} <ArrowRight size={18} />
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="owner">
                <form onSubmit={(e) => handleLogin(e, "Owner")} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="o-email">Email</Label>
                    <Input id="o-email" type="email" placeholder="owner@example.com" required className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="o-pass">Password</Label>
                    <Input id="o-pass" type="password" required className="rounded-xl h-12" />
                  </div>
                  <Button disabled={isLoading} className="w-full h-12 rounded-xl bg-secondary text-secondary-foreground text-lg font-bold gap-2">
                    {isLoading ? "Signing in..." : "Login as Owner"} <ArrowRight size={18} />
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            
            <div className="mt-8 text-center text-sm text-muted-foreground">
              Don't have an account? <span className="text-primary font-bold cursor-pointer hover:underline">Register now</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}