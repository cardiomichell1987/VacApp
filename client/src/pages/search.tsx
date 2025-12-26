import { Navbar } from "@/components/layout/Navbar";
import { DealCard } from "@/components/shared/DealCard";
import { featuredDeals } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Search as SearchIcon, SlidersHorizontal } from "lucide-react";
import { useLocation } from "wouter";

export default function Search() {
  const [location] = useLocation();
  const searchType = location.includes("flight") ? "Flights" : "Vacations";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold">Filters</h2>
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium">Price Range</h3>
              <Slider defaultValue={[2000]} max={5000} step={100} />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>$0</span>
                <span>$5,000+</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">Duration</h3>
              {["1-3 Days", "4-7 Days", "8-14 Days", "14+ Days"].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <Checkbox id={item} />
                  <Label htmlFor={item}>{item}</Label>
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">Rating</h3>
              {[5, 4, 3].map((rating) => (
                <div key={rating} className="flex items-center space-x-2">
                  <Checkbox id={`rating-${rating}`} />
                  <Label htmlFor={`rating-${rating}`} className="flex items-center">
                    {rating}+ Stars
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-grow">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <h1 className="text-2xl font-bold font-serif">
                {searchType} Found: {featuredDeals.length} results
              </h1>
              <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                   <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                   <Input placeholder="Search within results..." className="pl-9" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {featuredDeals.map((deal) => (
                 <DealCard key={deal.id} deal={deal} />
               ))}
               {/* Duplicate data to fill grid for demo */}
               {featuredDeals.map((deal) => (
                 <DealCard key={`${deal.id}-dup`} deal={{...deal, id: `${deal.id}-dup`}} />
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
