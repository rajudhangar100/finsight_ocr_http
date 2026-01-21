import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  BarChart3, 
  FileText, 
  MessageSquare, 
  Bell,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Shield,
  Zap,
  RefreshCw,
  Users,
  Database
} from "lucide-react";

const Features = () => {
  const mainFeatures = [
    {
      icon: BarChart3,
      title: "Financial Dashboard",
      description: "Get a complete overview of your business health with real-time analytics, customizable charts, and AI-powered insights that help you make informed decisions.",
      features: [
        "Real-time sales tracking",
        "Inventory level monitoring",
        "Cash flow forecasting",
        "Expense categorization",
      ],
      color: "bg-secondary",
    },
    {
      icon: FileText,
      title: "Smart Invoice Processing",
      description: "Our advanced OCR technology reads invoices and bills from your business partners, automatically updating your database and notifying you of any discrepancies.",
      features: [
        "PDF & image recognition",
        "Automatic data extraction",
        "Error detection alerts",
        "Approval workflow",
      ],
      color: "bg-accent",
    },
    {
      icon: MessageSquare,
      title: "AI Business Assistant",
      description: "Chat naturally with our AI to get answers to your business questions, troubleshoot issues, and receive personalized recommendations.",
      features: [
        "Natural language queries",
        "Contextual responses",
        "Business recommendations",
        "24/7 availability",
      ],
      color: "bg-chart-4",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Stay informed with intelligent alerts for new invoices, low inventory, payment reminders, and critical business events.",
      features: [
        "Real-time push notifications",
        "Email & SMS alerts",
        "Custom alert rules",
        "Priority filtering",
      ],
      color: "bg-chart-5",
    },
  ];

  const additionalFeatures = [
    { icon: Shield, title: "Enterprise Security", description: "Bank-level encryption and compliance" },
    { icon: Zap, title: "Lightning Fast", description: "Sub-50ms response times" },
    { icon: RefreshCw, title: "Auto Sync", description: "Real-time data synchronization" },
    { icon: Users, title: "Team Collaboration", description: "Multi-user access controls" },
    { icon: Database, title: "Unlimited Storage", description: "Store all your business data" },
    { icon: Sparkles, title: "AI Insights", description: "Machine learning predictions" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-muted">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Powerful Features</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6">
                Features Built for <span className="text-accent">Modern Business</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to manage inventory, process invoices, and gain financial insights — all powered by cutting-edge AI technology.
              </p>
            </div>
          </div>
        </section>

        {/* Main Features */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="space-y-24">
              {mainFeatures.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`grid lg:grid-cols-2 gap-16 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-6`}>
                      <feature.icon className="w-8 h-8 text-card" />
                    </div>
                    <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                      {feature.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8">
                      {feature.description}
                    </p>
                    <ul className="space-y-4 mb-8">
                      {feature.features.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                          <span className="text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/register">
                      <Button variant="default" size="lg" className="group">
                        Try {feature.title}
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="bg-gradient-to-br from-muted to-muted/50 rounded-3xl p-8 shadow-medium">
                      <div className="bg-card rounded-2xl shadow-soft p-6 aspect-[4/3] flex items-center justify-center">
                        <feature.icon className="w-32 h-32 text-muted-foreground/30" />
                      </div>
                    </div>
                    <div className={`absolute -z-10 w-72 h-72 ${feature.color}/20 rounded-full blur-3xl ${
                      index % 2 === 0 ? "-right-10 -bottom-10" : "-left-10 -bottom-10"
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Features Grid */}
        <section className="py-24 bg-muted">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">And Much More</h2>
              <p className="text-lg text-muted-foreground">Additional capabilities to power your business</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {additionalFeatures.map((feature) => (
                <div key={feature.title} className="bg-card rounded-xl p-6 shadow-soft border border-border/50 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                Experience All Features Free
              </h2>
              <p className="text-xl text-primary-foreground/70 mb-8">
                Start your 14-day trial today. No credit card required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button variant="hero" size="xl" className="group">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="heroOutline" size="xl">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Features;
