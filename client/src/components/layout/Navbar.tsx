import { Link, useLocation } from "wouter";
import { Plane, Map, Wallet, UserCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Vacations", path: "/search?type=vacation", icon: Map },
    { label: "Flights", path: "/search?type=flight", icon: Plane },
    { label: "Earn Money", path: "/partner", icon: Wallet, className: "text-secondary hover:text-secondary/80 font-medium" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2">
            <Plane className="h-6 w-6 text-primary rotate-[-45deg]" />
            <span className="font-serif text-2xl font-bold tracking-tighter text-foreground">
              TravelLink
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                location === item.path ? "text-primary" : "text-muted-foreground",
                item.className
              )}>
                {item.label}
              </a>
            </Link>
          ))}
          <div className="pl-4 border-l ml-4 flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log In</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign Up</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navItems.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <a 
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-lg font-medium flex items-center gap-3",
                        item.className
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </a>
                  </Link>
                ))}
                <div className="h-px bg-border my-2" />
                <Link href="/login">
                  <Button variant="outline" className="w-full justify-start" onClick={() => setIsOpen(false)}>
                    Log In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="w-full justify-start" onClick={() => setIsOpen(false)}>
                    Sign Up
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
