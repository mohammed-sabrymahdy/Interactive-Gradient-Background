import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner";
import { motion } from "motion/react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    preferredCar: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate form submission
    toast.success("Thank you! We'll contact you soon.");
    setFormData({ name: "", phone: "", email: "", preferredCar: "" });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="space-y-6 p-8 rounded-lg border border-border bg-card"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Full Name *</Label>
        <Input
          id="name"
          type="text"
          placeholder="John Doe"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="bg-input-background border-border"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="bg-input-background border-border"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="bg-input-background border-border"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="preferredCar">Preferred Car</Label>
        <Select
          value={formData.preferredCar}
          onValueChange={(value: string): void =>
            setFormData({ ...formData, preferredCar: value })
          }
        >
          <SelectTrigger className="bg-input-background border-border">
            <SelectValue placeholder="Select a car model" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Mercedes-Benz S-Class">
              Mercedes-Benz S-Class
            </SelectItem>
            <SelectItem value="BMW 7 Series">BMW 7 Series</SelectItem>
            <SelectItem value="Audi A8">Audi A8</SelectItem>
            <SelectItem value="Tesla Model S">Tesla Model S</SelectItem>
            <SelectItem value="Porsche Taycan">Porsche Taycan</SelectItem>
            <SelectItem value="Range Rover">Range Rover</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Submit Inquiry
      </Button>
    </motion.form>
  );
}
