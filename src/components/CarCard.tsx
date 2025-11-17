import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Gauge, Zap, Calendar } from "lucide-react";

interface CarCardProps {
  id: number;
  image: string;
  model: string;
  year: number;
  price: string;
  mileage: string;
  fuelType: string;
  transmission: string;
  condition?: string;
}

export function CarCard({ 
  id, 
  image, 
  model, 
  year, 
  price, 
  mileage, 
  fuelType, 
  transmission,
  condition 
}: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: id * 0.1 }}
      className="group relative overflow-hidden rounded-lg border border-border bg-card hover:border-primary/50 transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={model}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {condition && (
          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
            {condition}
          </Badge>
        )}
      </div>
      
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl text-primary">{model}</h3>
          <p className="text-3xl text-foreground">{price}</p>
        </div>
        
        <div className="grid grid-cols-3 gap-3 py-4 border-t border-b border-border/50">
          <div className="flex flex-col items-center gap-1">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">{year}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Gauge className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">{mileage}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">{fuelType}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Transmission: <span className="text-foreground">{transmission}</span>
          </p>
        </div>
        
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          View Details
        </Button>
      </div>
    </motion.div>
  );
}
