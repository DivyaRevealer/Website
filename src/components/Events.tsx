import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music, BookOpen, Users, Mic, Heart, Sparkles } from "lucide-react";

const events = [
  {
    icon: Music,
    title: "Worship & Praise",
    description: "Experience powerful worship sessions with contemporary and traditional Christian music",
    category: "Worship",
    color: "hsl(14 90% 60%)",
  },
  {
    icon: BookOpen,
    title: "Bible Quiz",
    description: "Test your biblical knowledge and celebrate God's Word through interactive competitions",
    category: "Scripture",
    color: "hsl(270 70% 65%)",
  },
  {
    icon: Users,
    title: "Drama & Skits",
    description: "Present inspiring biblical stories and testimonies through creative performances",
    category: "Theatre",
    color: "hsl(340 85% 60%)",
  },
  {
    icon: Mic,
    title: "Testimony Sharing",
    description: "Share your faith journey and inspire others with powerful personal testimonies",
    category: "Witness",
    color: "hsl(50 95% 60%)",
  },
  {
    icon: Heart,
    title: "Prayer & Fellowship",
    description: "Connect with fellow believers in dedicated prayer sessions and fellowship activities",
    category: "Fellowship",
    color: "hsl(150 80% 50%)",
  },
  {
    icon: Sparkles,
    title: "Creative Arts",
    description: "Express your faith through painting, poetry, dance, and other creative worship forms",
    category: "Arts",
    color: "hsl(200 80% 60%)",
  },
];

const Events = () => {
  return (
    <section id="events" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Event Programs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in celebrating faith through diverse spiritual and creative activities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-2 border-2 bg-gradient-card overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: event.color }}
                  >
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <CardDescription className="text-sm font-medium" style={{ color: event.color }}>
                    {event.category}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Events;
