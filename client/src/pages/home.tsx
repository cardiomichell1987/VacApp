import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { DealCard, DealProps } from "@/components/shared/DealCard";
import { featuredDeals } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import partnerImage from "@assets/generated_images/abstract_growth_chart_gold_blue.png";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <Hero />

      {/* Featured Destinations */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
              Trending Destinations
            </h2>
            <p className="text-muted-foreground max-w-xl text-lg">
              Handpicked luxury packages with exclusive partner rates.
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex">
            View All Deals
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
        
        <div className="mt-8 md:hidden">
          <Button variant="outline" className="w-full">
            View All Deals
          </Button>
        </div>
      </section>

      {/* Affiliate Promo Section */}
      <section className="bg-foreground text-white py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           {/* Abstract pattern or shape could go here */}
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary font-medium text-sm mb-6 border border-secondary/30">
                Partner Program
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                Turn Your Passion for Travel into <span className="text-secondary">Income</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
                Join our exclusive partner network. Create a profile, share unique links, and earn 
                competitive commissions on every flight or vacation package booked through you.
              </p>
              
              <div className="flex flex-col gap-4 mb-10">
                {[
                  "Earn up to 10% commission on vacation packages",
                  "Instant payouts to your preferred account",
                  "No booking fees for your direct clients",
                  "Real-time analytics dashboard"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-gray-200">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <Link href="/partner">
                  <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-12 px-8">
                    Start Earning Today
                  </Button>
                </Link>
                <Link href="/signup">
                   <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 h-12">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm p-4">
                 <img 
                  src={partnerImage} 
                  alt="Growth and Earnings" 
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Simplified) */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="font-serif text-2xl font-bold text-foreground mb-4">TravelLink</div>
          <p>© 2024 TravelLink. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
