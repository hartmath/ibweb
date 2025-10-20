import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, Target, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Every project follows strict safety protocols and industry best practices to ensure the well-being of our clients and team."
    },
    {
      icon: Users,
      title: "Professionalism",
      description: "Our skilled electricians bring years of experience and expertise to every project, maintaining the highest standards of workmanship."
    },
    {
      icon: Target,
      title: "Customer Satisfaction",
      description: "We're committed to delivering projects on time and exceeding expectations with quality service and communication."
    },
    {
      icon: Award,
      title: "Quality Products",
      description: "We source and supply only high-grade electrical components and equipment from trusted manufacturers."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              About Ibentas Integrated Services
            </h1>
            <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ibentas Integrated Services is a leading electrical solutions provider in Port Harcourt, Nigeria. We specialize in electrical product sales, parts supply, and comprehensive electrical services for homes, offices, commercial spaces, and industrial facilities.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="max-w-4xl mx-auto mb-20">
            <Card className="border-primary/20">
              <CardContent className="p-8 md:p-12">
                <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6 text-center">
                  Our Mission
                </h2>
                <p className="text-lg text-center leading-relaxed">
                  To provide safe, efficient, and professional electrical solutions tailored to each client's needs. We strive to be the most trusted electrical services provider in Port Harcourt through excellence, reliability, and customer-focused service.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50">
                  <CardContent className="p-8">
                    <div className="bg-primary/10 rounded-lg p-3 w-fit mb-4 group-hover:bg-primary transition-colors">
                      <value.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* What We Do */}
          <div className="max-w-4xl mx-auto bg-secondary rounded-lg p-8 md:p-12">
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6 text-center">
              What We Do
            </h2>
            <div className="space-y-4 text-lg">
              <p className="leading-relaxed">
                From simple residential repairs to complex industrial installations, we handle projects of all scales with the same dedication to quality and safety. Our team of certified electricians stays current with the latest industry standards and technologies.
              </p>
              <p className="leading-relaxed">
                We also maintain a comprehensive inventory of electrical products and parts, ensuring quick turnaround times for repairs and installations. Whether you need switches, cables, sockets, panels, or specialized industrial equipment, we have you covered.
              </p>
              <p className="leading-relaxed">
                Our commitment extends beyond completing the job – we build lasting relationships with our clients through transparent communication, fair pricing, and reliable after-service support.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
