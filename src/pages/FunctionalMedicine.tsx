import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const FunctionalMedicine = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              Functional Medicine Health Coaching
            </h1>
            <p className="text-xl text-foreground/80 font-medium">
              1:1 Coaching Program
            </p>
          </div>

          <div className="bg-secondary/10 p-8 md:p-12 rounded-2xl mb-12">
            <p className="text-lg text-foreground/80 leading-relaxed mb-8">
              A comprehensive 1:1 health transformation program designed to
              uncover and address the root causes of your symptoms through a
              personalized functional medicine health coaching approach.
              Together, we'll create a customized roadmap to help restore
              balance, optimize health, and support your body's natural ability
              to heal.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Rather than masking symptoms, this program focuses on identifying
              the underlying imbalances contributing to your health concerns and
              creating a strategic, individualized plan that empowers you to
              take control of your health, feel your best, and thrive long-term.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Your program may include:
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Comprehensive health history and root-cause assessment",
                "Functional medicine health coaching nutrition and lifestyle protocols tailored to your unique needs",
                "Personalized supplement recommendations and ongoing protocol adjustments",
                "Functional lab testing with in-depth review and interpretation",
                "Advanced biohacking strategies to enhance energy, resilience, performance, and longevity",
                "Sleep optimization tools and protocols for restorative recovery",
                "Customized exercise and movement recommendations",
                "Nervous system regulation practices to reduce stress and support healing",
                "Ongoing coaching, accountability, and progress tracking",
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80 font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
              asChild
            >
              <a
                href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Check if we're the right fit
              </a>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FunctionalMedicine;
