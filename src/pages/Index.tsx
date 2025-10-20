import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { Home, Building2, Factory, ShoppingCart, CheckCircle2, Quote } from "lucide-react";
import heroImage from "@/assets/hero-electrician.jpg";

const Index = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Electrical Work",
      description: "Complete electrical installations, wiring, repairs, and upgrades for homes."
    },
    {
      icon: Building2,
      title: "Commercial Solutions",
      description: "Professional electrical services for offices, retail spaces, and businesses."
    },
    {
      icon: Factory,
      title: "Industrial Systems",
      description: "Large-scale electrical systems for factories, warehouses, and industrial facilities."
    },
    {
      icon: ShoppingCart,
      title: "Electrical Products & Parts",
      description: "High-quality switches, cables, sockets, panels, and electrical equipment."
    }
  ];

  const values = [
    "Safety First – Strict adherence to safety protocols",
    "Professional Excellence – Skilled, experienced electricians",
    "Customer Satisfaction – On-time project delivery",
    "Quality Products – Premium electrical components"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 min-h-[90vh] flex items-center">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Powering Your Home, Business, and Industry
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Electrical Products, Parts, and Services – Domestic, Commercial, Industrial
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                <a href="https://wa.me/2348132735670?text=Hello%20Ibentas%2C%20I%27d%20like%20to%20request%20a%20quote%20for%20electrical%20services." target="_blank" rel="noopener noreferrer">Request a Quote</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-foreground">
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
              Your Trusted Electrical Partner in Port Harcourt
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Based in Port Harcourt, Ibentas Integrated Services delivers top-notch electrical solutions and products. From residential to industrial projects, our team ensures safety, reliability, and excellence.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
              Our Electrical Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive electrical solutions tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">
              Why Choose Ibentas?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-lg">{value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
              What Our Clients Say
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-primary mb-4" />
                <p className="text-lg mb-6 leading-relaxed">
                  "Ibentas upgraded our factory's electrical system safely and efficiently. Their professionalism and attention to detail were outstanding. Highly recommended for industrial electrical work!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-heading font-semibold text-primary">CL</span>
                  </div>
                  <div>
                    <p className="font-semibold">Client Name</p>
                    <p className="text-sm text-muted-foreground">Industrial Client</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
            Need Expert Electrical Services?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today for a free consultation and quote
          </p>
          <Button asChild size="lg" variant="secondary">
            <a href="https://wa.me/2348132735670?text=Hello%20Ibentas%2C%20I%27d%20like%20to%20request%20a%20quote%20for%20electrical%20services." target="_blank" rel="noopener noreferrer">Get a Quote</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
