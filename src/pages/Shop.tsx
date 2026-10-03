import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const Shop = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow flex items-center justify-center bg-secondary/30 py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary mb-6">
            Shop
          </h1>
          <div className="w-24 h-1 bg-[#D6A85C] mx-auto mb-8"></div>
          <h2 className="text-2xl md:text-3xl font-serif text-foreground/90 mb-4">
            Coming Soon!
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            We are curating the best products for your health and wellness
            journey. Check back soon for our carefully selected offerings.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
