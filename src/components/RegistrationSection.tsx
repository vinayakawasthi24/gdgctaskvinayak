import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const RegistrationSection = () => {
  return (
    <section id="register" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-primary font-semibold">Limited Spots Available</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Register for TechNova 2025
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Secure your spot at the biggest tech event of the year. Registration is free and open to all students!
          </p>
        </div>

        <Card className="max-w-4xl mx-auto border-border shadow-2xl animate-scale-in">
          <CardContent className="p-0">
            <div className="bg-gradient-google p-6 text-white text-center">
              <h3 className="text-2xl font-bold mb-2">Join 500+ Participants</h3>
              <p className="text-white/90">Fill out the form below to reserve your spot</p>
            </div>
            
            {/* Google Form Embed */}
            <div className="aspect-[4/3] md:aspect-video w-full">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSf-5YkYW0TDqjQJZX5d8W6U6K5e7c8a9-placeholder/viewform?embedded=true"
                className="w-full h-full border-0"
                title="TechNova 2025 Registration Form"
              >
                Loading…
              </iframe>
            </div>

            <div className="p-6 bg-muted/50 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Don't have access to the form? Email us at{" "}
                <a
                  href="mailto:gdgc@university.edu"
                  className="text-primary hover:underline font-medium"
                >
                  gdgc@university.edu
                </a>
              </p>
              <p className="text-xs text-muted-foreground">
                By registering, you agree to our terms and conditions
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default RegistrationSection;
