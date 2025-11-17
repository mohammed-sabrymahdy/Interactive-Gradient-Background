import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export function TestimonialCard({ id, name, role, content, rating }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: id * 0.1 }}
      className="relative p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-all duration-300"
    >
      <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />
      
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "fill-primary text-primary" : "text-muted"
            }`}
          />
        ))}
      </div>
      
      <p className="text-foreground mb-6 leading-relaxed">"{content}"</p>
      
      <div className="pt-4 border-t border-border/50">
        <p className="text-primary">{name}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </motion.div>
  );
}
