import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Home, Building2, Factory, ShoppingCart, Lightbulb, Wrench, Shield } from "lucide-react";
import servicesBg from "@/assets/services-bg.jpg";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Domestic & Residential Electrical Work",
      description: "Complete electrical solutions for your home, ensuring safety and comfort for your family.",
      features: [
        "New electrical installations and wiring",
        "Electrical repairs and troubleshooting",
        "Lighting installations and upgrades",
        "Circuit breaker panel upgrades",
        "Home safety inspections",
        "Emergency electrical services"
      ]
    },
    {
      icon: Building2,
      title: "Commercial Electrical Services",
      description: "Professional electrical services tailored for businesses and commercial properties.",
      features: [
        "Office electrical installations",
        "Retail space wiring and lighting",
        "Commercial building upgrades",
        "Power distribution systems",
        "Energy-efficient lighting solutions",
        "Electrical maintenance contracts"
      ]
    },
    {
      icon: Factory,
      title: "Industrial Electrical Solutions",
      description: "Heavy-duty electrical systems for factories, warehouses, and industrial facilities.",
      features: [
        "Industrial wiring and installations",
        "Three-phase power systems",
        "Motor and machinery connections",
        "Industrial panel installations",
        "Electrical system upgrades",
        "Preventive maintenance programs"
      ]
    },
    {
      icon: ShoppingCart,
      title: "Electrical Products & Parts Sales",
      description: "High-quality electrical components and equipment for all your needs.",
      features: [
        "Switches and sockets",
        "Electrical cables and wires",
        "Circuit breakers and panels",
        "Lighting fixtures and bulbs",
        "Industrial electrical equipment",
        "Safety and protective devices"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 mb-20">
        <div 
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: `url(${servicesBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Our Electrical Services
            </h1>
            <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive electrical solutions for domestic, commercial, and industrial needs. 
              Our expert team delivers safe, reliable, and professional services across Port Harcourt.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden border-border hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-2 bg-primary/5 p-8 flex flex-col justify-center">
                      <div className="bg-primary rounded-lg p-4 w-fit mb-6">
                        <service.icon className="h-10 w-10 text-primary-foreground" />
                      </div>
                      <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="md:col-span-3 p-8">
                      <h3 className="font-heading font-semibold text-xl mb-6">
                        What We Offer:
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start space-x-3">
                            <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                              <div className="h-2 w-2 rounded-full bg-primary"></div>
                            </div>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">
              Why Choose Our Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Expert Team</h3>
                <p className="text-muted-foreground">
                  Certified electricians with years of experience in all types of electrical work.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Safety First</h3>
                <p className="text-muted-foreground">
                  Strict adherence to safety standards and regulations on every project.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-4">
                  <Wrench className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Quality Work</h3>
                <p className="text-muted-foreground">
                  Premium materials and workmanship guaranteed on all installations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-12 text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact us today for a free consultation and quote. Our team is ready to help with all your electrical needs.
              </p>
              <Button asChild size="lg">
                <Link to="/contact">Request a Quote</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
