import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We're on a mission to democratize financial intelligence for businesses of all sizes.",
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "Clear, honest communication with our customers and within our team.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make starts with how it benefits our customers.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Building bridges between businesses to create stronger ecosystems.",
    },
  ];

  const team = [
    { name: "Sarah Chen", role: "CEO & Co-founder", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80" },
    { name: "Michael Torres", role: "CTO & Co-founder", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80" },
    { name: "Emily Rodriguez", role: "Head of Product", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80" },
    { name: "David Kim", role: "Head of AI", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80" },
  ];

  const milestones = [
    { year: "2020", event: "Founded in San Francisco" },
    { year: "2021", event: "Launched AI-powered analytics" },
    { year: "2022", event: "Reached 5,000 customers" },
    { year: "2023", event: "Introduced OCR invoice processing" },
    { year: "2024", event: "Expanded to 50+ countries" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-muted">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6">
                Empowering Businesses with <span className="text-accent">Intelligence</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We believe every business deserves access to powerful financial tools. 
                That's why we built Finsight — to make intelligent business management accessible to everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    Finsight was born out of frustration. As small business owners ourselves, 
                    we knew the pain of juggling spreadsheets, chasing invoices, and trying to 
                    make sense of financial data.
                  </p>
                  <p>
                    We envisioned a world where AI could handle the heavy lifting — reading invoices, 
                    tracking inventory, and providing insights that actually help you grow your business.
                  </p>
                  <p>
                    Today, we're proud to serve over 10,000 businesses worldwide, helping them 
                    save time, reduce errors, and make smarter decisions.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-6">
                  <div className="flex items-center gap-3">
                    <Award className="w-8 h-8 text-accent" />
                    <div>
                      <div className="font-display font-bold text-2xl text-foreground">10K+</div>
                      <div className="text-sm text-muted-foreground">Happy Customers</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-8 h-8 text-secondary" />
                    <div>
                      <div className="font-display font-bold text-2xl text-foreground">50+</div>
                      <div className="text-sm text-muted-foreground">Countries</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Finsight team collaboration"
                  className="rounded-2xl shadow-medium"
                />
                <div className="absolute -bottom-6 -left-6 bg-accent rounded-2xl p-6 shadow-accent">
                  <div className="font-display font-bold text-3xl text-accent-foreground">5+</div>
                  <div className="text-sm text-accent-foreground/80">Years of Innovation</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-muted">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground">The principles that guide everything we do</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="bg-card rounded-2xl p-8 shadow-soft border border-border/50">
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground">The people behind the magic</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {team.map((member) => (
                <div key={member.name} className="text-center group">
                  <div className="relative mb-6 inline-block">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-40 h-40 rounded-2xl object-cover shadow-soft group-hover:shadow-medium transition-all"
                    />
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-accent/30 transition-colors" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 bg-primary">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-primary-foreground mb-4">Our Journey</h2>
              <p className="text-lg text-primary-foreground/70">Key milestones in our growth</p>
            </div>
            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-display font-bold text-accent-foreground">
                      {milestone.year.slice(2)}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-primary-foreground/20 mt-2" />
                    )}
                  </div>
                  <div className="pt-3">
                    <div className="text-sm text-accent font-medium mb-1">{milestone.year}</div>
                    <div className="text-lg text-primary-foreground">{milestone.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl font-bold text-foreground mb-6">
                Ready to Join Our Journey?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Experience the power of intelligent business management today.
              </p>
              <Link to="/register">
                <Button variant="hero" size="lg" className="group">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
