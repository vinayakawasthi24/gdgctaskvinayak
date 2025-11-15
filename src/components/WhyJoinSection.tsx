import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Users, Trophy, Rocket } from "lucide-react";

const benefits = [
  {
    icon: Lightbulb,
    title: "Learn & Grow",
    description: "Access workshops, bootcamps, and mentorship from industry experts. Enhance your technical skills and stay ahead in tech.",
  },
  {
    icon: Users,
    title: "Network & Connect",
    description: "Build lasting connections with fellow developers, designers, and tech enthusiasts. Collaborate on projects and share knowledge.",
  },
  {
    icon: Trophy,
    title: "Compete & Win",
    description: "Participate in hackathons, coding competitions, and challenges. Showcase your skills and win exciting prizes.",
  },
  {
    icon: Rocket,
    title: "Build & Ship",
    description: "Work on real-world projects and bring your ideas to life. Get guidance and resources to launch your innovations.",
  },
];

const WhyJoinSection = () => {
  return (
    <section id="why-join" className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Join GDGC?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Become part of a thriving community of innovators and tech enthusiasts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="bg-gradient-google w-14 h-14 rounded-xl flex items-center justify-center">
                  <benefit.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoinSection;
