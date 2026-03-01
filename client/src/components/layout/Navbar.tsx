import { Link, useLocation } from "wouter";
import { User, LogOut, Home, Search, Building, Heart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOCK_USER } from "@/lib/mock-data";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/search", label: "Browse PGs", icon: Search },
    { href: "/dashboard", label: "Dashboard", icon: Building },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 glass-panel bg-background/80">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300">
              <Building size={24} strokeWidth={2.5} />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight">BookMy<span className="text-secondary">PG</span></span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <Button 
                  variant={isActive ? "secondary" : "ghost"} 
                  className={`gap-2 rounded-full px-5 ${isActive ? 'font-medium' : 'text-muted-foreground hover:text-foreground'}`}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  <Icon size={18} />
                  {link.label}
                </Button>
              </Link>
            );
          })}
        </div>

        {/* User Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950">
            <Heart size={20} />
          </Button>
          
          <Link href="/login">
            <Button variant="outline" className="rounded-full px-6">Login</Button>
          </Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full border-2 border-transparent hover:border-secondary transition-all p-0 overflow-hidden">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {MOCK_USER.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{MOCK_USER.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {MOCK_USER.email}
                  </p>
                  <div className="mt-1 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary/20 text-secondary-foreground w-fit">
                    {MOCK_USER.role}
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <Link href="/dashboard">
                <DropdownMenuItem className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>My Profile</span>
                </DropdownMenuItem>
              </Link>
              <Link href="/dashboard">
                <DropdownMenuItem className="cursor-pointer">
                  <Heart className="mr-2 h-4 w-4" />
                  <span>Saved PGs</span>
                </DropdownMenuItem>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:bg-destructive/10 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <Button 
                    variant={isActive ? "secondary" : "ghost"} 
                    className="w-full justify-start gap-3"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon size={18} />
                    {link.label}
                  </Button>
                </Link>
              );
            })}
            <div className="h-px bg-border my-2" />
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-start gap-3">
                <User size={18} />
                Profile ({MOCK_USER.name})
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}