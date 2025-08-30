import { Rocket, Users, Shield } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: Rocket,
      title: "Innovation First",
      description:
        "We leverage cutting-edge technology to deliver solutions that keep you ahead of the competition.",
      color: "text-primary bg-primary/10",
    },
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Our experienced professionals bring diverse expertise to every project we undertake.",
      color: "text-accent bg-accent/10",
    },
    {
      icon: Shield,
      title: "Reliable Support",
      description:
        "24/7 support and maintenance to ensure your business never misses a beat.",
      color: "text-secondary-foreground bg-secondary/30",
    },
  ];

  const stats = [
    { value: "500+", label: "Happy Clients", testId: "stat-clients" },
    { value: "1000+", label: "Projects Completed", testId: "stat-projects" },
    { value: "10+", label: "Years Experience", testId: "stat-experience" },
    { value: "4.9", label: "Client Rating", testId: "stat-rating" },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            About Our Mission
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We are dedicated to providing exceptional digital solutions that
            drive business growth and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Why Choose Us?
            </h3>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4"
                  data-testid={`feature-${index}`}
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${feature.color}`}
                  >
                    <feature.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Professional team collaborating in modern office setting"
              className="rounded-2xl shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={stat.testId}>
              <div
                className={`text-3xl md:text-4xl font-bold mb-2 ${
                  index % 2 === 0 ? "text-primary" : "text-accent"
                }`}
              >
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
