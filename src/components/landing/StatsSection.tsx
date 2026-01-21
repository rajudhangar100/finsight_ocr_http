const StatsSection = () => {
  const stats = [
    { value: "10K+", label: "Active Businesses" },
    { value: "$2.5B", label: "Transactions Processed" },
    { value: "99.9%", label: "Uptime Guaranteed" },
    { value: "50ms", label: "Average Response" },
  ];

  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-primary-foreground/70 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
