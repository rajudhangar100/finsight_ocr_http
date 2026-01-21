import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  FileText, 
  MessageSquare, 
  Bell,
  ArrowRight,
  Sparkles
} from "lucide-react";

const FeaturesPreview = () => {
  const features = [
    {
      icon: BarChart3,
      title: "Financial Dashboard",
      description: "Real-time analytics with AI-powered insights to track sales, monitor inventory levels, and forecast trends.",
      color: "bg-secondary",
    },
    {
      icon: FileText,
      title: "Smart Invoice Processing",
      description: "OCR technology automatically reads bills and invoices, updating your database with zero manual effort.",
      color: "bg-accent",
    },
    {
      icon: MessageSquare,
      title: "AI Business Assistant",
      description: "Natural language interface to resolve common business queries and get instant recommendations.",
      color: "bg-chart-4",
    },
    {
      icon: Bell,
      title: "Real-time Notifications",
      description: "Instant alerts for new invoices, errors, and important business events requiring your attention.",
      color: "bg-chart-5",
    },
  ];

  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Powerful Features</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need to <span className="text-accent">Scale</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive tools designed to streamline your business operations and drive growth with intelligent automation.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-card" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-accent/20 transition-colors" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/features">
            <Button variant="default" size="lg" className="group">
              Explore All Features
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturesPreview;
