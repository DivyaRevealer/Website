import fellowshipImage from "@/assets/fellowship.jpg";
import dramaImage from "@/assets/drama.jpg";
import { Card } from "@/components/ui/card";

const ImageGallery = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Experience the Spirit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into the vibrant fellowship and creative worship at our youth fest
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="overflow-hidden group hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
            <div className="relative h-80 overflow-hidden">
              <img 
                src={fellowshipImage} 
                alt="Young Christians in prayer fellowship"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-2">Prayer & Fellowship</h3>
                  <p className="text-primary-foreground/90">United in faith, strengthened in spirit</p>
                </div>
              </div>
            </div>
          </Card>
          
          <Card className="overflow-hidden group hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
            <div className="relative h-80 overflow-hidden">
              <img 
                src={dramaImage} 
                alt="Biblical drama performance by youth"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-2">Creative Ministry</h3>
                  <p className="text-primary-foreground/90">Bringing God's Word to life through art</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
