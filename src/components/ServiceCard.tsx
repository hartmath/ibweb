import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServiceCard = ({ icon: Icon, title, description }: ServiceCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50">
      <CardContent className="p-6 space-y-4">
        <div className="bg-primary/10 rounded-lg p-3 w-fit group-hover:bg-primary transition-colors">
          <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
        </div>
        <h3 className="font-heading font-semibold text-xl">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
