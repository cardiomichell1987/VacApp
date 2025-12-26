import { motion } from "framer-motion";
import { Search, MapPin, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { format } from "date-fns";
import heroImage from "@assets/stock_images/luxury_tropical_vaca_0a0234b3.jpg";

export function Hero() {
  const [date, setDate] = useState<Date>();

  return (
    <div className="relative h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Tropical Paradise" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container px-4 mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
            Experience the World, <br/>
            <span className="text-secondary italic">Earn While You Travel</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium drop-shadow-md">
            Book luxury vacations or become a partner to earn commissions on every trip you sell.
          </p>
        </motion.div>

        {/* Search Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-4xl bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl"
        >
          <Tabs defaultValue="vacations" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 h-12">
              <TabsTrigger value="vacations" className="text-md">Vacations</TabsTrigger>
              <TabsTrigger value="flights" className="text-md">Flights</TabsTrigger>
            </TabsList>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-5 relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Where do you want to go?" 
                  className="pl-10 h-12 text-md"
                />
              </div>
              
              <div className="md:col-span-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={`w-full h-12 justify-start text-left font-normal ${!date && "text-muted-foreground"}`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="md:col-span-3">
                <Button className="w-full h-12 text-lg font-semibold shadow-lg">
                  Search
                </Button>
              </div>
            </div>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
