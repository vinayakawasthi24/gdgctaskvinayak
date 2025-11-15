import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Calendar, Users } from "lucide-react";
import aiMlEvent from "@/assets/ai-ml-event.jpg";
import webDevEvent from "@/assets/web-dev-event.jpg";
import blockchainEvent from "@/assets/blockchain-event.jpg";

const events = [
  {
    title: "AI/ML Workshop",
    date: "Dec 15, 2024",
    attendees: 150,
    image: aiMlEvent,
    description: "Deep dive into neural networks and machine learning fundamentals",
  },
  {
    title: "Web Dev Bootcamp",
    date: "Nov 22, 2024",
    attendees: 200,
    image: webDevEvent,
    description: "Full-stack development with modern frameworks and best practices",
  },
  {
    title: "Blockchain Summit",
    date: "Oct 10, 2024",
    attendees: 120,
    image: blockchainEvent,
    description: "Exploring decentralized technologies and smart contracts",
  },
];

const RecentEvents = () => {
  return (
    <section id="events" className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Recent Events
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take a look at our amazing past events and what we've accomplished together
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {events.map((event, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 hover:scale-105 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">
                          {event.title}
                        </h3>
                      </div>
                      <CardContent className="p-6 space-y-3">
                        <p className="text-muted-foreground">{event.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-primary font-medium">
                            <Users className="h-4 w-4" />
                            <span>{event.attendees}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default RecentEvents;
