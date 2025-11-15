import { Card, CardContent } from "@/components/ui/card";
import { Brain, Code, Network } from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Master the latest in artificial intelligence, neural networks, and data science. Build intelligent applications that shape tomorrow.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Learn modern web technologies, responsive design, and full-stack development. Create stunning web applications from scratch.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: Network,
    title: "Blockchain Technology",
    description: "Dive into decentralized systems, smart contracts, and cryptocurrency. Build the future of secure, transparent applications.",
    color: "text-success",
    bgColor: "bg-success/10",
  },
];

const HighlightsSection = () => {
  return (
    <section id="highlights" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Event Highlights
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore cutting-edge technologies and expand your skillset
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              className="group border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-scale-in overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 space-y-4">
                <div className={`${highlight.bgColor} ${highlight.color} w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <highlight.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  {highlight.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {highlight.description}
                </p>
                <div className={`h-1 w-0 ${highlight.bgColor} group-hover:w-full transition-all duration-500 rounded-full`} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
