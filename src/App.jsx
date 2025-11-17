import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./components/ui/button";
import { CarCard } from "./components/CarCard";
import { TestimonialCard } from "./components/TestimonialCard";
import { FeatureCard } from "./components/FeatureCard";
import { ContactForm } from "./components/ContactForm";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Toaster } from "./components/ui/sonner";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ShieldCheck,
  DollarSign,
  CreditCard,
  Wrench,
  ChevronDown,
} from "lucide-react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const featuredCars = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1742056024244-02a093dae0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzYzMzI5MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Porsche 911 Turbo S",
      year: 2024,
      price: "$189,900",
      mileage: "2,500 mi",
      fuelType: "Gasoline",
      transmission: "8-Speed PDK",
      condition: "Certified",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1646644431825-e5171c8cba53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGx1eHVyeSUyMHNlZGFufGVufDF8fHx8MTc2MzQwOTQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Mercedes-Benz S-Class",
      year: 2024,
      price: "$129,500",
      mileage: "1,200 mi",
      fuelType: "Hybrid",
      transmission: "9-Speed Automatic",
      condition: "New",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1758217209786-95458c5d30a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGx1eHVyeSUyMHN1dnxlbnwxfHx8fDE3NjM0MDk0NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Range Rover Sport",
      year: 2023,
      price: "$95,800",
      mileage: "8,400 mi",
      fuelType: "Diesel",
      transmission: "8-Speed Automatic",
      condition: "Certified",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1653047256226-5abbfa82f1d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzYzMzU3MDM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Ferrari F8 Tributo",
      year: 2024,
      price: "$289,000",
      mileage: "500 mi",
      fuelType: "Gasoline",
      transmission: "7-Speed DCT",
      condition: "New",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1649136378672-b965cb9935d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb252ZXJ0aWJsZSUyMGNhcnxlbnwxfHx8fDE3NjMzMzkzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "BMW M4 Convertible",
      year: 2024,
      price: "$82,900",
      mileage: "3,200 mi",
      fuelType: "Gasoline",
      transmission: "8-Speed Automatic",
      condition: "Certified",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1636613112803-bb0371c1d8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3VwZSUyMGNhcnxlbnwxfHx8fDE3NjMzNzA4NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Audi R8 V10",
      year: 2023,
      price: "$165,000",
      mileage: "6,800 mi",
      fuelType: "Gasoline",
      transmission: "7-Speed DCT",
      condition: "Certified",
    },
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1661683769097-24fe7716f26b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlbGVjdHJpYyUyMGNhcnxlbnwxfHx8fDE3NjM0MDk0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Tesla Model S Plaid",
      year: 2024,
      price: "$108,900",
      mileage: "1,800 mi",
      fuelType: "Electric",
      transmission: "Single-Speed",
      condition: "New",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1742056024244-02a093dae0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzYzMzI5MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Lamborghini Huracán",
      year: 2023,
      price: "$249,000",
      mileage: "4,500 mi",
      fuelType: "Gasoline",
      transmission: "7-Speed DCT",
      condition: "Certified",
    },
    {
      id: 9,
      image:
        "https://images.unsplash.com/photo-1636613112803-bb0371c1d8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3VwZSUyMGNhcnxlbnwxfHx8fDE3NjMzNzA4NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      model: "Bentley Continental GT",
      year: 2024,
      price: "$225,000",
      mileage: "800 mi",
      fuelType: "Gasoline",
      transmission: "8-Speed Automatic",
      condition: "New",
    },
  ];

  const features = [
    {
      id: 1,
      icon: ShieldCheck,
      title: "Certified Cars",
      description:
        "Every vehicle is thoroughly inspected and certified for quality assurance.",
    },
    {
      id: 2,
      icon: DollarSign,
      title: "Transparent Pricing",
      description:
        "No hidden fees. What you see is what you pay. Honest pricing guaranteed.",
    },
    {
      id: 3,
      icon: CreditCard,
      title: "Flexible Financing",
      description:
        "Custom financing solutions with competitive rates tailored to your needs.",
    },
    {
      id: 4,
      icon: Wrench,
      title: "Warranty & Service",
      description:
        "Comprehensive warranty packages and dedicated after-sale support.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Michael Chen",
      role: "Business Executive",
      content:
        "Exceptional service from start to finish. Found my dream Mercedes in perfect condition. The team went above and beyond!",
      rating: 5,
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Entrepreneur",
      content:
        "Professional, transparent, and trustworthy. The financing process was seamless. Highly recommend this dealership.",
      rating: 5,
    },
    {
      id: 3,
      name: "David Johnson",
      role: "Real Estate Developer",
      content:
        "Purchased my third luxury car here. Quality vehicles, honest pricing, and excellent customer care. Simply the best.",
      rating: 5,
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      role: "Marketing Director",
      content:
        "The team helped me find exactly what I wanted. No pressure, just genuine assistance. Love my new BMW!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-xl">L</span>
              </div>
              <span className="text-xl text-primary">LuxeDrive</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("inventory")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Inventory
              </button>
              <button
                onClick={() => scrollToSection("why-us")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("financing")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Financing
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <Button
                onClick={() => scrollToSection("contact")}
                className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Get Started
              </Button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-foreground"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 space-y-4"
            >
              <button
                onClick={() => scrollToSection("home")}
                className="block text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("inventory")}
                className="block text-foreground hover:text-primary transition-colors"
              >
                Inventory
              </button>
              <button
                onClick={() => scrollToSection("why-us")}
                className="block text-foreground hover:text-primary transition-colors"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="block text-foreground hover:text-primary transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("financing")}
                className="block text-foreground hover:text-primary transition-colors"
              >
                Financing
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block text-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </motion.nav>
          )}
        </div>
      </motion.header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1742056024244-02a093dae0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzYzMzI5MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Luxury car"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl mb-6">
                Find Your <span className="text-primary">Perfect Car</span>{" "}
                Today
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8">
                Premium Cars. Exceptional Prices. Trusted Dealership.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => scrollToSection("inventory")}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6"
                >
                  Browse Inventory
                </Button>
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6"
                >
                  Book a Test Drive
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-12 flex items-center gap-2 text-muted-foreground"
            >
              <ChevronDown className="w-6 h-6 animate-bounce text-primary" />
              <span>Scroll to explore</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section id="inventory" className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">
              Featured <span className="text-primary">Collection</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of premium vehicles.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} {...car} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              View All Inventory
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">
              Why Choose <span className="text-primary">LuxeDrive</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Excellence in every detail. Trust built on transparency.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <FeatureCard key={feature.id} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="testimonials" className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">
              Customer <span className="text-primary">Reviews</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Hear from our satisfied clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Financing Section */}
      <section id="financing" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl mb-6">
                  Flexible <span className="text-primary">Financing</span>{" "}
                  Options
                </h2>
                <p className="text-xl text-muted-foreground mb-6">
                  We partner with leading financial institutions to offer
                  competitive rates and flexible terms.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">
                      Pre-approval in minutes
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">
                      Competitive interest rates
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">
                      Flexible payment terms
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">
                      Trade-in options available
                    </span>
                  </li>
                </ul>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Check Eligibility
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="rounded-lg overflow-hidden border border-border">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1599912027667-755b68b4dd3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjMzOTk2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Luxury car interior"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-2 lg:order-1"
              >
                <div className="rounded-lg overflow-hidden border border-border">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1760092856749-31c8d5d28746?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwY2FyJTIwc2hvd3Jvb218ZW58MXx8fHwxNzYzMzg4NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="LuxeDrive showroom"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <h2 className="text-4xl md:text-5xl mb-6">
                  About <span className="text-primary">LuxeDrive</span>
                </h2>
                <p className="text-xl text-muted-foreground mb-6">
                  For over 20 years, we've been the premier destination for
                  luxury and exotic vehicles.
                </p>
                <p className="text-foreground mb-6">
                  Our mission is simple: provide exceptional vehicles,
                  transparent service, and create lasting relationships with our
                  clients.
                </p>
                <p className="text-foreground mb-8">
                  Every vehicle in our collection is carefully selected,
                  rigorously inspected, and comes with our commitment to
                  excellence.
                </p>
                <div className="flex flex-wrap gap-8">
                  <div>
                    <div className="text-4xl text-primary mb-2">20+</div>
                    <div className="text-muted-foreground">
                      Years Experience
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl text-primary mb-2">5,000+</div>
                    <div className="text-muted-foreground">Cars Sold</div>
                  </div>
                  <div>
                    <div className="text-4xl text-primary mb-2">98%</div>
                    <div className="text-muted-foreground">
                      Satisfaction Rate
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl mb-4">
                Get Your <span className="text-primary">Dream Car</span> Today
              </h2>
              <p className="text-xl text-muted-foreground">
                Fill out the form below and our team will contact you shortly.
              </p>
            </motion.div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-xl">L</span>
                </div>
                <span className="text-xl text-primary">LuxeDrive</span>
              </div>
              <p className="text-muted-foreground">
                Your trusted partner for luxury and exotic vehicles.
              </p>
            </div>

            <div>
              <h3 className="text-lg mb-4 text-foreground">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection("inventory")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Inventory
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("financing")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Financing
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("testimonials")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Reviews
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg mb-4 text-foreground">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>info@luxedrive.com</span>
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <span>123 Luxury Lane, Beverly Hills, CA 90210</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg mb-4 text-foreground">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <div className="mt-6">
                <h4 className="text-sm mb-2 text-foreground">Business Hours</h4>
                <p className="text-sm text-muted-foreground">
                  Mon - Fri: 9AM - 8PM
                </p>
                <p className="text-sm text-muted-foreground">
                  Sat - Sun: 10AM - 6PM
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>
              &copy; 2024 LuxeDrive. All rights reserved. Premium automotive
              excellence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
