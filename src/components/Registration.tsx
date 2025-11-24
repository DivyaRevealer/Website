import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CreditCard } from "lucide-react";

const Registration = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
    college: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Registration Submitted",
      description: "Thank you! We'll contact you soon with further details.",
    });
    
    console.log("Registration data:", formData);
    
    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      event: "",
      college: "",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="registration" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Register Now
          </h2>
          <p className="text-lg text-muted-foreground">
            Join us for Indian Christian Youth Fest 2025
          </p>
        </div>

        <Card className="border-2 shadow-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Registration Form
            </CardTitle>
            <CardDescription>
              Fill in your details to register for the fest
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="college">Church/Institution *</Label>
                <Input
                  id="college"
                  placeholder="Your church or institution name"
                  value={formData.college}
                  onChange={(e) => handleChange("college", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="event">Select Event *</Label>
                <Select value={formData.event} onValueChange={(value) => handleChange("event", value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your event" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="worship">Worship & Praise</SelectItem>
                    <SelectItem value="bible-quiz">Bible Quiz</SelectItem>
                    <SelectItem value="drama">Drama & Skits</SelectItem>
                    <SelectItem value="testimony">Testimony Sharing</SelectItem>
                    <SelectItem value="prayer">Prayer & Fellowship</SelectItem>
                    <SelectItem value="creative-arts">Creative Arts</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-hero hover:opacity-90 transition-opacity text-lg py-6 font-bold"
              >
                Submit Registration
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                Registration is free. We'll contact you with event details.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Registration;
