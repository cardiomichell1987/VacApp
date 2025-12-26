import { motion } from "framer-motion";
import { Star, Clock, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface DealProps {
  id: string;
  title: string;
  location: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  duration: string;
  commission?: number; // For the affiliate view
}

export function DealCard({ deal, isAffiliateView = false }: { deal: DealProps, isAffiliateView?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col group">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={deal.image} 
            alt={deal.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="font-bold shadow-sm">
              <Star className="w-3 h-3 mr-1 fill-current" />
              {deal.rating}
            </Badge>
          </div>
          {isAffiliateView && deal.commission && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-green-500 hover:bg-green-600 font-bold text-white shadow-sm border-0">
                Earn ${deal.commission}
              </Badge>
            </div>
          )}
        </div>
        
        <CardContent className="p-5 flex-grow">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-serif text-xl font-bold line-clamp-2 leading-tight">
              {deal.title}
            </h3>
          </div>
          
          <div className="flex items-center text-muted-foreground mb-4 text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            {deal.location}
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {deal.duration}
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-5 pt-0 flex items-center justify-between border-t border-border/50 bg-muted/20 mt-auto">
          <div className="flex flex-col">
            {deal.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${deal.originalPrice}
              </span>
            )}
            <span className="text-2xl font-bold text-primary">
              ${deal.price}
              <span className="text-xs font-normal text-muted-foreground ml-1">/pp</span>
            </span>
          </div>
          <Button size="sm" className="gap-2">
            {isAffiliateView ? "Sell Now" : "View Deal"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
