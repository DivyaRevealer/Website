import Hero from "@/components/Hero";
import Events from "@/components/Events";
import ImageGallery from "@/components/ImageGallery";
import Registration from "@/components/Registration";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Events />
      <ImageGallery />
      <Registration />
      <Footer />
    </div>
  );
};

export default Index;
